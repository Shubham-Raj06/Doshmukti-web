# Image Configuration for Next.js

To allow Next.js to load images from external sources or optimize local images, you may need to configure `next.config.js`.

## Current Setup

The components are configured to load images from:
- `/images/products/` - Product photos
- `/images/categories/` - Category backgrounds  
- `/images/hero/` - Hero section images

## Adding Images

1. **Place your images** in the `public` folder:
   ```
   public/
   ├── images/
   │   ├── products/
   │   │   ├── shani-protection-bracelet.jpg
   │   │   ├── mangal-dosh-kit.jpg
   │   │   ├── nazar-bracelet.jpg
   │   │   ├── rudraksha-mala.jpg
   │   │   ├── career-yantra.jpg
   │   │   └── health-bracelet.jpg
   │   ├── categories/
   │   │   ├── shani-dosh.jpg
   │   │   ├── mangal-shanti.jpg
   │   │   └── nazar-protection.jpg
   │   └── hero/
   │       └── hero-bracelet.png
   ```

2. **Images will automatically work** - Next.js serves files from `public/` at the root path

3. **Fallback behavior**: If an image doesn't exist, components will show emoji placeholders

## Quick Test

To test if images are working:
1. Add any image to `public/images/products/shani-protection-bracelet.jpg`
2. Refresh the page
3. The first product card should show your image instead of the emoji

## Free Image Sources

- **Unsplash**: https://unsplash.com/s/photos/gemstone-bracelet
- **Pexels**: https://www.pexels.com/search/spiritual-jewelry/
- **Pixabay**: https://pixabay.com/images/search/healing-stones/

Download and rename to match the filenames above!
