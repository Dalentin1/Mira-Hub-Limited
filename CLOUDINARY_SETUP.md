# Cloudinary Unsigned Upload Setup

This project uses Cloudinary's unsigned upload feature for secure client-side uploads without exposing API secrets.

## Steps to Create Upload Preset

1. Go to [Cloudinary Dashboard](https://console.cloudinary.com)
2. Navigate to **Settings** → **Upload**
3. Scroll to **Upload presets**
4. Click **Add upload preset**
5. Fill in the form:
   - **Name**: `chizoba_unsigned`
   - **Mode**: Unsigned
   - **Folder**: `chizoba/uploads` (optional)
   - **Resource type**: All types or Auto detect
   - **File size limit**: Set as needed (e.g., 50MB)
6. Click **Save**

## Environment Variables

The upload preset is already configured in `.env.local`:

```env
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="chizoba_unsigned"
```

## Usage

The CldUploadWidget in `/src/app/admin/add/page.tsx` automatically uses the unsigned preset:

- Images: `resourceType: "image"`
- Videos: `resourceType: "video"`
- Documents: `resourceType: "raw"`

## Security

Unsigned uploads are secure because:

- The preset is configured in Cloudinary with specific restrictions
- No API secret is exposed on the client
- You can limit file types, sizes, and transformations per preset
- Requests are still subject to Cloudinary's rate limiting

## Testing

1. Go to `/admin/add`
2. Try uploading an image
3. The file should upload directly to Cloudinary without server-side signing
