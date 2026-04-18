# Database Migration Instructions

There's a DNS connectivity issue preventing automatic migration. Please manually apply the migration using one of these methods:

## Option 1: Using psql (PostgreSQL CLI)

```bash
psql "your_neon_connection_string" -f db/migrations/001_init.sql
```

## Option 2: Using Node.js script

```bash
node scripts/migrate.ts
```

## Option 3: Manual migration

1. Go to Neon console: <https://console.neon.tech>
2. Open SQL Editor
3. Copy and paste the contents of `db/migrations/001_init.sql`
4. Execute the SQL

The migration creates the `property` table with all necessary fields and indexes.

## Cloudinary Unsigned Upload Configuration

To use Cloudinary's unsigned upload method, update your Cloudinary configuration in the `add` page component:

1. Get your Upload Preset from Cloudinary Dashboard
2. Update the component to use `unsigned_upload` method
3. Remove server-side signing logic

Example:

```javascript
const cloudinary = new Cloudinary({
  cloud: {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  },
});

const uploadedUrl = await cloudinary.upload.unsigned(file, {
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
});
```
