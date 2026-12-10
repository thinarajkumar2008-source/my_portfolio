import { Contact } from '../models/Contact.js';
import { isDatabaseConnected } from '../config/database.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizePayload(body = {}) {
  return {
    name: typeof body.name === 'string' ? body.name.trim() : '',
    email: typeof body.email === 'string' ? body.email.trim().toLowerCase() : '',
    subject: typeof body.subject === 'string' ? body.subject.trim() : '',
    message: typeof body.message === 'string' ? body.message.trim() : '',
  };
}

function validateContactInput({ name, email, subject, message }) {
  const errors = {};
  if (!name || name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!subject || subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }
  if (!message || message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
}

function requireAdminKey(req, res) {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();
  if (!configuredKey) {
    res.status(503).json({
      success: false,
      message: 'ADMIN_API_KEY is not configured on the server.',
    });
    return false;
  }

  const providedKey = req.headers['x-admin-key'];
  if (!providedKey || providedKey !== configuredKey) {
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
 * Validates and persists a visitor contact message to MongoDB.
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
        message: 'Database is not connected. Configure MONGODB_URI in backend/.env.',
      });
    }

    const created = await Contact.create(data);

    return res.status(201).json({
      success: true,
      message: 'Your message has been received and stored successfully.',
      data: {
        id: created._id,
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
        message: 'Database is not connected.',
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
 * Updates a message status (unread | read | archived), protected by x-admin-key.
 */
export async function updateContactStatus(req, res, next) {
  try {
    if (!requireAdminKey(req, res)) return;

    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected.',
      });
    }

    const { status } = req.body || {};
    if (!['unread', 'read', 'archived'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: unread, read, archived.',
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
