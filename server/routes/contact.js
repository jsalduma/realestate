const express = require('express');
const { body, validationResult } = require('express-validator');
const { db } = require('../database/init');
const nodemailer = require('nodemailer');

const router = express.Router();

// Configure nodemailer (you'll need to set up your email service)
const transporter = nodemailer.createTransporter({
  // Configure with your email service
  service: 'gmail', // or your preferred service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// POST /api/contact - Submit contact form
router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('message').notEmpty().withMessage('Message is required'),
  body('phone').optional().isMobilePhone(),
  body('propertyType').optional().isString(),
  body('propertyId').optional().isInt()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, phone, subject, message, propertyType, propertyId } = req.body;

  // Save to database
  const query = `
    INSERT INTO contact_inquiries (name, email, phone, subject, message, property_type, property_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [name, email, phone, subject, message, propertyType, propertyId], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    // Send email notification (optional)
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'info@lenzohomes.com', // Your business email
      subject: `New Contact Inquiry: ${subject}`,
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Property Interest:</strong> ${propertyType || 'Not specified'}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><small>Inquiry ID: ${this.lastID}</small></p>
      `
    };

    // Send auto-reply to customer
    const autoReply = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting LENZO Homes',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e3a8a;">Thank you for contacting LENZO Homes!</h2>
          <p>Dear ${name},</p>
          <p>We have received your inquiry and will get back to you within 24 hours.</p>
          <p><strong>Your inquiry details:</strong></p>
          <ul>
            <li><strong>Subject:</strong> ${subject}</li>
            <li><strong>Property Interest:</strong> ${propertyType || 'Not specified'}</li>
          </ul>
          <p>In the meantime, feel free to browse our latest properties on our website.</p>
          <p>Best regards,<br>The LENZO Homes Team</p>
          <hr>
          <p style="font-size: 12px; color: #666;">
            LENZO Homes - Redefining Urban Living<br>
            123 Real Estate Ave, City, State 12345<br>
            Phone: +1 (555) 123-4567 | Email: info@lenzohomes.com
          </p>
        </div>
      `
    };

    // Send emails (handle errors gracefully)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      transporter.sendMail(mailOptions, (err) => {
        if (err) console.error('Error sending notification email:', err);
      });

      transporter.sendMail(autoReply, (err) => {
        if (err) console.error('Error sending auto-reply:', err);
      });
    }

    res.status(201).json({
      message: 'Contact inquiry submitted successfully',
      inquiryId: this.lastID
    });
  });
});

// GET /api/contact - Get all contact inquiries (admin only)
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page - 1) * limit;
  const status = req.query.status || 'all';

  let whereClause = '';
  let queryParams = [];

  if (status !== 'all') {
    whereClause = 'WHERE status = ?';
    queryParams.push(status);
  }

  // Get total count
  const countQuery = `SELECT COUNT(*) as total FROM contact_inquiries ${whereClause}`;
  
  db.get(countQuery, queryParams, (err, countResult) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    const total = countResult.total;
    const totalPages = Math.ceil(total / limit);

    // Get inquiries
    const query = `
      SELECT ci.*, p.title as property_title
      FROM contact_inquiries ci
      LEFT JOIN properties p ON ci.property_id = p.id
      ${whereClause}
      ORDER BY ci.created_at DESC
      LIMIT ? OFFSET ?
    `;

    db.all(query, [...queryParams, limit, offset], (err, rows) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      res.json({
        inquiries: rows,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      });
    });
  });
});

// PUT /api/contact/:id/status - Update inquiry status
router.put('/:id/status', [
  body('status').isIn(['new', 'in_progress', 'resolved', 'closed']).withMessage('Invalid status')
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const inquiryId = req.params.id;
  const { status } = req.body;

  const query = 'UPDATE contact_inquiries SET status = ? WHERE id = ?';

  db.run(query, [status, inquiryId], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }

    res.json({ message: 'Inquiry status updated successfully' });
  });
});

// POST /api/contact/newsletter - Subscribe to newsletter
router.post('/newsletter', [
  body('email').isEmail().withMessage('Valid email is required')
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email } = req.body;

  const query = 'INSERT OR IGNORE INTO newsletter_subscriptions (email) VALUES (?)';

  db.run(query, [email], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    res.status(201).json({ message: 'Successfully subscribed to newsletter' });
  });
});

module.exports = router;