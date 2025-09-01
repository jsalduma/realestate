const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'lenzo_homes.db');

// Ensure database directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('📁 Connected to SQLite database');
  }
});

const initializeDatabase = () => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT,
      role TEXT DEFAULT 'client',
      avatar TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Properties table
  db.run(`
    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      price DECIMAL(12,2) NOT NULL,
      property_type TEXT NOT NULL,
      listing_type TEXT NOT NULL,
      bedrooms INTEGER,
      bathrooms INTEGER,
      square_feet INTEGER,
      lot_size TEXT,
      year_built INTEGER,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      zip_code TEXT NOT NULL,
      latitude DECIMAL(10,8),
      longitude DECIMAL(11,8),
      features TEXT,
      images TEXT,
      status TEXT DEFAULT 'active',
      agent_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (agent_id) REFERENCES users (id)
    )
  `);

  // Contact inquiries table
  db.run(`
    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      property_type TEXT,
      property_id INTEGER,
      status TEXT DEFAULT 'new',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (property_id) REFERENCES properties (id)
    )
  `);

  // Property favorites table
  db.run(`
    CREATE TABLE IF NOT EXISTS property_favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      property_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (property_id) REFERENCES properties (id),
      UNIQUE(user_id, property_id)
    )
  `);

  // Property views table
  db.run(`
    CREATE TABLE IF NOT EXISTS property_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (property_id) REFERENCES properties (id)
    )
  `);

  // Newsletter subscriptions table
  db.run(`
    CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert sample data
  insertSampleData();
};

const insertSampleData = () => {
  // Check if we already have data
  db.get("SELECT COUNT(*) as count FROM properties", (err, row) => {
    if (err) {
      console.error('Error checking properties:', err);
      return;
    }

    if (row.count === 0) {
      console.log('🌱 Inserting sample data...');
      
      // Sample properties
      const sampleProperties = [
        {
          title: 'Modern Luxury Villa',
          description: 'This stunning modern luxury villa offers the perfect blend of contemporary design and comfortable living. Located in the prestigious Beverly Hills area, this property features high-end finishes, an open floor plan, and breathtaking views.',
          price: 2500000,
          property_type: 'Villa',
          listing_type: 'For Sale',
          bedrooms: 4,
          bathrooms: 3,
          square_feet: 3200,
          lot_size: '0.5 acres',
          year_built: 2020,
          address: '123 Luxury Lane',
          city: 'Beverly Hills',
          state: 'CA',
          zip_code: '90210',
          features: JSON.stringify(['Gourmet Kitchen', 'Swimming Pool', 'Home Theater', 'Wine Cellar', 'Smart Home Technology', 'Three-Car Garage']),
          images: JSON.stringify(['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800']),
          status: 'active'
        },
        {
          title: 'Downtown Penthouse',
          description: 'Luxurious penthouse in the heart of Manhattan with stunning city views and premium amenities.',
          price: 8900,
          property_type: 'Penthouse',
          listing_type: 'For Rent',
          bedrooms: 3,
          bathrooms: 2,
          square_feet: 2100,
          year_built: 2018,
          address: '456 City View Ave',
          city: 'Manhattan',
          state: 'NY',
          zip_code: '10001',
          features: JSON.stringify(['City Views', 'Rooftop Access', 'Concierge Service', 'Gym Access']),
          images: JSON.stringify(['https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800']),
          status: 'active'
        },
        {
          title: 'Suburban Family Home',
          description: 'Perfect family home in a quiet suburban neighborhood with excellent schools and parks nearby.',
          price: 750000,
          property_type: 'House',
          listing_type: 'For Sale',
          bedrooms: 5,
          bathrooms: 4,
          square_feet: 4500,
          lot_size: '0.3 acres',
          year_built: 2015,
          address: '789 Family Street',
          city: 'Austin',
          state: 'TX',
          zip_code: '78701',
          features: JSON.stringify(['Large Backyard', 'Two-Car Garage', 'Updated Kitchen', 'Master Suite']),
          images: JSON.stringify(['https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800']),
          status: 'active'
        }
      ];

      const insertProperty = db.prepare(`
        INSERT INTO properties (
          title, description, price, property_type, listing_type, bedrooms, bathrooms,
          square_feet, lot_size, year_built, address, city, state, zip_code,
          features, images, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      sampleProperties.forEach(property => {
        insertProperty.run([
          property.title, property.description, property.price, property.property_type,
          property.listing_type, property.bedrooms, property.bathrooms, property.square_feet,
          property.lot_size, property.year_built, property.address, property.city,
          property.state, property.zip_code, property.features, property.images, property.status
        ]);
      });

      insertProperty.finalize();
      console.log('✅ Sample data inserted successfully');
    }
  });
};

module.exports = { db, initializeDatabase };