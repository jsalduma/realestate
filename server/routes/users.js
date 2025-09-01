const express = require('express');
const { body, validationResult } = require('express-validator');
const { db } = require('../database/init');
const { authenticateToken } = require('./auth');

const router = express.Router();

// GET /api/users/favorites - Get user's favorite properties
router.get('/favorites', authenticateToken, (req, res) => {
  const userId = req.user.userId;

  const query = `
    SELECT p.*, pf.created_at as favorited_at
    FROM property_favorites pf
    JOIN properties p ON pf.property_id = p.id
    WHERE pf.user_id = ? AND p.status = 'active'
    ORDER BY pf.created_at DESC
  `;

  db.all(query, [userId], (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    const favorites = rows.map(property => ({
      ...property,
      features: property.features ? JSON.parse(property.features) : [],
      images: property.images ? JSON.parse(property.images) : []
    }));

    res.json(favorites);
  });
});

// POST /api/users/favorites/:propertyId - Add property to favorites
router.post('/favorites/:propertyId', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const propertyId = req.params.propertyId;

  // Check if property exists
  db.get('SELECT id FROM properties WHERE id = ? AND status = "active"', [propertyId], (err, property) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Add to favorites
    const query = 'INSERT OR IGNORE INTO property_favorites (user_id, property_id) VALUES (?, ?)';

    db.run(query, [userId, propertyId], function(err) {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      if (this.changes === 0) {
        return res.status(400).json({ message: 'Property already in favorites' });
      }

      res.status(201).json({ message: 'Property added to favorites' });
    });
  });
});

// DELETE /api/users/favorites/:propertyId - Remove property from favorites
router.delete('/favorites/:propertyId', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const propertyId = req.params.propertyId;

  const query = 'DELETE FROM property_favorites WHERE user_id = ? AND property_id = ?';

  db.run(query, [userId, propertyId], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: 'Property not found in favorites' });
    }

    res.json({ message: 'Property removed from favorites' });
  });
});

// GET /api/users/inquiries - Get user's contact inquiries
router.get('/inquiries', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const userEmail = req.user.email;

  const query = `
    SELECT ci.*, p.title as property_title, p.images as property_images
    FROM contact_inquiries ci
    LEFT JOIN properties p ON ci.property_id = p.id
    WHERE ci.email = ?
    ORDER BY ci.created_at DESC
  `;

  db.all(query, [userEmail], (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    const inquiries = rows.map(inquiry => ({
      ...inquiry,
      property_images: inquiry.property_images ? JSON.parse(inquiry.property_images) : []
    }));

    res.json(inquiries);
  });
});

// GET /api/users/dashboard - Get user dashboard data
router.get('/dashboard', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const userEmail = req.user.email;

  // Get counts for dashboard
  const queries = {
    favorites: 'SELECT COUNT(*) as count FROM property_favorites WHERE user_id = ?',
    inquiries: 'SELECT COUNT(*) as count FROM contact_inquiries WHERE email = ?',
    recentViews: `
      SELECT p.*, pv.created_at as viewed_at
      FROM property_views pv
      JOIN properties p ON pv.property_id = p.id
      WHERE pv.ip_address = ? AND p.status = 'active'
      ORDER BY pv.created_at DESC
      LIMIT 5
    `
  };

  const results = {};

  // Get favorites count
  db.get(queries.favorites, [userId], (err, favResult) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    results.favoritesCount = favResult.count;

    // Get inquiries count
    db.get(queries.inquiries, [userEmail], (err, inquiryResult) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      results.inquiriesCount = inquiryResult.count;

      // Get recent views (using IP as approximation)
      db.all(queries.recentViews, [req.ip], (err, viewRows) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ message: 'Database error' });
        }

        results.recentViews = viewRows.map(property => ({
          ...property,
          features: property.features ? JSON.parse(property.features) : [],
          images: property.images ? JSON.parse(property.images) : []
        }));

        res.json(results);
      });
    });
  });
});

module.exports = router;