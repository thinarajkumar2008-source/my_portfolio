import crypto from 'node:crypto';
import { Contact } from '../models/Contact.js';
import { isDatabaseConnected } from '../config/database.js';
import { sendContactNotification } from '../services/emailService.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(value) {
  return typeof value === 'string'
    ? value.replace(/[<>]/g, '').replace(/\0/g, '').trim()
    : '';
}

function sanitizePayload(body = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { name: '', email: '', subject: 'General Inquiry', message: '' };
  }
  const cleanSubject = cleanText(body.subject);
  return {
    name: cleanText(body.name),
    email: cleanText(body.email).toLowerCase(),
    subject: cleanSubject || 'General Inquiry',
    message: cleanText(body.message),
  };
}

function validateContactInput({ name, email, subject, message }) {
  const errors = {};
  if (!name || name.length < 2) {
    errors.name = 'Full Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Full Name cannot exceed 100 characters.';
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  } else if (email.length > 254) {
    errors.email = 'Email address cannot exceed 254 characters.';
  }

  if (subject && subject.length > 160) {
    errors.subject = 'Subject cannot exceed 160 characters.';
  }

  if (!message || message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 5000) {
    errors.message = 'Message cannot exceed 5000 characters.';
  }

  return errors;
}

function keysMatch(provided, expected) {
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function requireAdminKey(req, res) {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();
  if (!configuredKey) {
    res.status(503).json({
      success: false,
      message: 'Admin access is not configured on the server.',
    });
    return false;
  }

  const providedKey = typeof req.headers['x-admin-key'] === 'string'
    ? req.headers['x-admin-key']
    : '';

  if (!providedKey || !keysMatch(providedKey, configuredKey)) {
    res.status(401).json({
      success: false,
      message: 'Unauthorized. Valid x-admin-key header is required.',
    });
    return false;
  }

  return true;
}

/**
 * POST /api/contact
 * Validates, sanitizes, and persists a visitor contact message to MongoDB (thina_portfolio.contacts).
 */
export async function createContactMessage(req, res, next) {
  try {
    const data = sanitizePayload(req.body);
    const errors = validateContactInput(data);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Service temporarily unavailable. Database connection is not active.',
      });
    }

    const created = await Contact.create(data);

    // Send optional email notification non-blockingly so DB persistence never fails on SMTP issues
    sendContactNotification({
      name: created.name,
      email: created.email,
      subject: created.subject,
      message: created.message,
      createdAt: created.createdAt,
    }).catch((err) => {
      console.warn('[MAIL] Notification delivery skipped/failed:', err.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received and stored successfully.',
      data: {
        id: created._id,
        status: created.status,
        submissionDate: created.submissionDate,
        createdAt: created.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/contact
 * Returns stored contact messages (protected by x-admin-key).
 */
export async function getContactMessages(req, res, next) {
  try {
    if (!requireAdminKey(req, res)) return;

    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Service temporarily unavailable. Database connection is not active.',
      });
    }

    const messages = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * PATCH /api/contact/:id
 * Updates a message status (New | Read | Archived), protected by x-admin-key.
 */
export async function updateContactStatus(req, res, next) {
  try {
    if (!requireAdminKey(req, res)) return;

    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Service temporarily unavailable. Database connection is not active.',
      });
    }

    const { status } = req.body || {};
    if (!['New', 'Read', 'Archived'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: New, Read, Archived.',
      });
    }

    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
}
