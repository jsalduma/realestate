const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { db } = require('../database/init');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/properties');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'property-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// GET /api/properties - Get all properties with filtering and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('city').optional().isString(),
  query('state').optional().isString(),
  query('property_type').optional().isString(),
  query('listing_type').optional().isString(),
  query('min_price').optional().isFloat({ min: 0 }),
  query('max_price').optional().isFloat({ min: 0 }),
  query('bedrooms').optional().isInt({ min: 0 }),
  query('bathrooms').optional().isInt({ min: 0 }),
  query('sort').optional().isIn(['price_asc', 'price_desc', 'date_desc', 'date_asc'])
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const offset = (page - 1) * limit;

  // Build WHERE clause
  let whereConditions = ['status = ?'];
  let queryParams = ['active'];

  if (req.query.city) {
    whereConditions.push('LOWER(city) LIKE ?');
    queryParams.push(`%${req.query.city.toLowerCase()}%`);
  }

  if (req.query.state) {
    whereConditions.push('LOWER(state) LIKE ?');
    queryParams.push(`%${req.query.state.toLowerCase()}%`);
  }

  if (req.query.property_type) {
    whereConditions.push('property_type = ?');
    queryParams.push(req.query.property_type);
  }

  if (req.query.listing_type) {
    whereConditions.push('listing_type = ?');
    queryParams.push(req.query.listing_type);
  }

  if (req.query.min_price) {
    whereConditions.push('price >= ?');
    queryParams.push(req.query.min_price);
  }

  if (req.query.max_price) {
    whereConditions.push('price <= ?');
    queryParams.push(req.query.max_price);
  }

  if (req.query.bedrooms) {
    whereConditions.push('bedrooms >= ?');
    queryParams.push(req.query.bedrooms);
  }

  if (req.query.bathrooms) {
    whereConditions.push('bathrooms >= ?');
    queryParams.push(req.query.bathrooms);
  }

  // Build ORDER BY clause
  let orderBy = 'created_at DESC';
  switch (req.query.sort) {
    case 'price_asc':
      orderBy = 'price ASC';
      break;
    case 'price_desc':
      orderBy = 'price DESC';
      break;
    case 'date_asc':
      orderBy = 'created_at ASC';
      break;
    case 'date_desc':
      orderBy = 'created_at DESC';
      break;
  }

  const whereClause = whereConditions.join(' AND ');

  // Get total count
  const countQuery = `SELECT COUNT(*) as total FROM properties WHERE ${whereClause}`;
  
  db.get(countQuery, queryParams, (err, countResult) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    const total = countResult.total;
    const totalPages = Math.ceil(total / limit);

    // Get properties
    const query = `
      SELECT * FROM properties 
      WHERE ${whereClause}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `;

    db.all(query, [...queryParams, limit, offset], (err, rows) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      // Parse JSON fields
      const properties = rows.map(property => ({
        ...property,
        features: property.features ? JSON.parse(property.features) : [],
        images: property.images ? JSON.parse(property.images) : []
      }));

      res.json({
        properties,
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

// GET /api/properties/:id - Get single property
router.get('/:id', (req, res) => {
  const propertyId = req.params.id;

  // Record property view
  const viewQuery = `
    INSERT INTO property_views (property_id, ip_address, user_agent)
    VALUES (?, ?, ?)
  `;
  
  db.run(viewQuery, [propertyId, req.ip, req.get('User-Agent')], (err) => {
    if (err) console.error('Error recording view:', err);
  });

  // Get property details
  const query = `
    SELECT p.*, u.first_name, u.last_name, u.email, u.phone, u.avatar
    FROM properties p
    LEFT JOIN users u ON p.agent_id = u.id
    WHERE p.id = ? AND p.status = 'active'
  `;

  db.get(query, [propertyId], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (!row) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Parse JSON fields
    const property = {
      ...row,
      features: row.features ? JSON.parse(row.features) : [],
      images: row.images ? JSON.parse(row.images) : [],
      agent: row.first_name ? {
        name: `${row.first_name} ${row.last_name}`,
        email: row.email,
        phone: row.phone,
        avatar: row.avatar
      } : null
    };

    // Remove agent fields from main object
    delete property.first_name;
    delete property.last_name;
    delete property.email;
    delete property.phone;
    delete property.avatar;

    res.json(property);
  });
});

// POST /api/properties - Create new property (admin/agent only)
router.post('/', upload.array('images', 10), [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('property_type').notEmpty().withMessage('Property type is required'),
  body('listing_type').isIn(['For Sale', 'For Rent']).withMessage('Invalid listing type'),
  body('bedrooms').optional().isInt({ min: 0 }),
  body('bathrooms').optional().isInt({ min: 0 }),
  body('square_feet').optional().isInt({ min: 0 }),
  body('year_built').optional().isInt({ min: 1800, max: new Date().getFullYear() }),
  body('address').notEmpty().withMessage('Address is required'),
  body('city').notEmpty().withMessage('City is required'),
  body('state').notEmpty().withMessage('State is required'),
  body('zip_code').notEmpty().withMessage('ZIP code is required')
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const {
    title, description, price, property_type, listing_type, bedrooms, bathrooms,
    square_feet, lot_size, year_built, address, city, state, zip_code, features
  } = req.body;

  // Process uploaded images
  const images = req.files ? req.files.map(file => `/uploads/properties/${file.filename}`) : [];

  const query = `
    INSERT INTO properties (
      title, description, price, property_type, listing_type, bedrooms, bathrooms,
      square_feet, lot_size, year_built, address, city, state, zip_code,
      features, images, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const featuresJson = features ? JSON.stringify(Array.isArray(features) ? features : [features]) : '[]';
  const imagesJson = JSON.stringify(images);

  db.run(query, [
    title, description, price, property_type, listing_type, bedrooms, bathrooms,
    square_feet, lot_size, year_built, address, city, state, zip_code,
    featuresJson, imagesJson, 'active'
  ], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    res.status(201).json({
      message: 'Property created successfully',
      propertyId: this.lastID
    });
  });
});

// PUT /api/properties/:id - Update property
router.put('/:id', upload.array('images', 10), [
  body('title').optional().notEmpty(),
  body('description').optional().notEmpty(),
  body('price').optional().isFloat({ min: 0 }),
  body('property_type').optional().notEmpty(),
  body('listing_type').optional().isIn(['For Sale', 'For Rent']),
  body('bedrooms').optional().isInt({ min: 0 }),
  body('bathrooms').optional().isInt({ min: 0 }),
  body('square_feet').optional().isInt({ min: 0 }),
  body('year_built').optional().isInt({ min: 1800, max: new Date().getFullYear() })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const propertyId = req.params.id;
  const updates = req.body;

  // Process uploaded images if any
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map(file => `/uploads/properties/${file.filename}`);
    updates.images = JSON.stringify(newImages);
  }

  // Process features if provided
  if (updates.features) {
    updates.features = JSON.stringify(Array.isArray(updates.features) ? updates.features : [updates.features]);
  }

  // Build dynamic update query
  const updateFields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
  const updateValues = Object.values(updates);

  const query = `UPDATE properties SET ${updateFields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;

  db.run(query, [...updateValues, propertyId], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({ message: 'Property updated successfully' });
  });
});

// DELETE /api/properties/:id - Delete property
router.delete('/:id', (req, res) => {
  const propertyId = req.params.id;

  const query = 'UPDATE properties SET status = "deleted" WHERE id = ?';

  db.run(query, [propertyId], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({ message: 'Property deleted successfully' });
  });
});

// GET /api/properties/:id/similar - Get similar properties
router.get('/:id/similar', (req, res) => {
  const propertyId = req.params.id;

  // First get the current property details
  db.get('SELECT * FROM properties WHERE id = ?', [propertyId], (err, property) => {
    if (err || !property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Find similar properties based on type, city, and price range
    const priceRange = property.price * 0.3; // 30% price range
    const minPrice = property.price - priceRange;
    const maxPrice = property.price + priceRange;

    const query = `
      SELECT * FROM properties 
      WHERE id != ? 
        AND status = 'active'
        AND (property_type = ? OR city = ?)
        AND price BETWEEN ? AND ?
      ORDER BY 
        CASE WHEN property_type = ? THEN 1 ELSE 2 END,
        CASE WHEN city = ? THEN 1 ELSE 2 END,
        ABS(price - ?) ASC
      LIMIT 4
    `;

    db.all(query, [
      propertyId, property.property_type, property.city, 
      minPrice, maxPrice, property.property_type, 
      property.city, property.price
    ], (err, rows) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      const similarProperties = rows.map(prop => ({
        ...prop,
        features: prop.features ? JSON.parse(prop.features) : [],
        images: prop.images ? JSON.parse(prop.images) : []
      }));

      res.json(similarProperties);
    });
  });
});

module.exports = router;