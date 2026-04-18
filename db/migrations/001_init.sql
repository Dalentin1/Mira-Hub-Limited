-- Create Property table
CREATE TABLE IF NOT EXISTS property (
  id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  location VARCHAR(255) NOT NULL,
  features TEXT[] DEFAULT ARRAY[]::TEXT[],
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  videos TEXT[] DEFAULT ARRAY[]::TEXT[],
  documents TEXT[] DEFAULT ARRAY[]::TEXT[],
  type VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL,
  property_type VARCHAR(50),
  area VARCHAR(100),
  bedrooms INTEGER,
  bathrooms INTEGER,
  guests INTEGER,
  amenities TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Interior Gallery table
CREATE TABLE IF NOT EXISTS interior_gallery (
  id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  images TEXT[] NOT NULL,
  image_count INTEGER NOT NULL DEFAULT 1,
  featured_image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Contact Submissions table
CREATE TABLE IF NOT EXISTS contact_submission (
  id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Ticketing Submissions table
CREATE TABLE IF NOT EXISTS ticketing_submission (
  id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  ticket_type VARCHAR(100) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on type and status for faster queries
CREATE INDEX IF NOT EXISTS idx_property_type_status ON property(type, status);
CREATE INDEX IF NOT EXISTS idx_property_created_at ON property(created_at DESC);

-- Create index on gallery created_at for sorting
CREATE INDEX IF NOT EXISTS idx_gallery_created_at ON interior_gallery(created_at DESC);

-- Create indexes for submissions
CREATE INDEX IF NOT EXISTS idx_contact_submission_created_at ON contact_submission(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submission_email ON contact_submission(email);
CREATE INDEX IF NOT EXISTS idx_ticketing_submission_created_at ON ticketing_submission(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ticketing_submission_email ON ticketing_submission(email);

-- Optional: Create a trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_property_updated_at ON property;
CREATE TRIGGER update_property_updated_at BEFORE UPDATE ON property
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_gallery_updated_at ON interior_gallery;
CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON interior_gallery
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
