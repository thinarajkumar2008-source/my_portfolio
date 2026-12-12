import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Contact } from '../models/Contact.js';
import { isDatabaseConnected } from '../config/database.js';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * POST /api/admin/login
 */
export async function loginAdmin(req, res) {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configuredHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const jwtSecret = process.env.JWT_SECRET?.trim();

  if (!configuredEmail || !configuredHash || !jwtSecret) {
    return res.status(503).json({
      success: false,
      message:
        'Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, and JWT_SECRET in backend/.env.',
    });
  }

  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password =
    typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.',
    });
  }

  const emailMatches = email === configuredEmail;
  const passwordMatches = emailMatches
    ? await bcrypt.compare(password, configuredHash)
    : false;

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({
      success: false,
      message: 'Invalid administrator credentials.',
    });
  }

  const token = jwt.sign(
    { role: 'admin', email: configuredEmail },
    jwtSecret,
    { expiresIn: '8h' }
  );

  return res.status(200).json({
    success: true,
    token,
    admin: { email: configuredEmail },
  });
}

/**
 * GET /api/admin/messages
 */
export async function listMessages(req, res, next) {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database connection is not active.',
      });
    }

    const filter = {};
    const statusParam = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    if (statusParam && ['New', 'Read', 'Replied'].includes(statusParam)) {
      filter.status = statusParam;
    }

    const searchParam = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (searchParam) {
      const regex = new RegExp(escapeRegex(searchParam), 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const sortDir = req.query.sort === 'oldest' ? 1 : -1;

    const [messages, countsAgg] = await Promise.all([
      Contact.find(filter).sort({ createdAt: sortDir }).lean(),
      Contact.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);

    const counts = { total: 0, New: 0, Read: 0, Replied: 0 };
    for (const item of countsAgg) {
      if (item._id in counts) {
        counts[item._id] = item.count;
      }
      counts.total += item.count;
    }

    return res.status(200).json({
      success: true,
      counts,
      data: messages,
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * PATCH /api/admin/messages/:id
 */
export async function updateMessageStatus(req, res, next) {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database connection is not active.',
      });
    }

    const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
    if (!['New', 'Read', 'Replied'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: New, Read, Replied.',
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

/**
 * DELETE /api/admin/messages/:id
 */
export async function deleteMessage(req, res, next) {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database connection is not active.',
      });
    }

    const deleted = await Contact.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Message deleted permanently.',
    });
  } catch (error) {
    return next(error);
  }
}
