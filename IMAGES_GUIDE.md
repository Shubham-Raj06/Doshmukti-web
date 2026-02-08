# Product Images Guide

## 📸 Adding Your Product Photos

Since image generation quota is exhausted, you'll need to add your own product photos. Here's how:

### Folder Structure

```
public/
├── images/
│   ├── products/          # Individual product photos
│   ├── categories/        # Category background images
│   └── hero/             # Hero section images
```

### Image Requirements

**Product Photos** (`public/images/products/`)
- **Format:** JPG or PNG
- **Size:** 800x800px (square, 1:1 ratio)
- **Background:** White or transparent
- **Lighting:** Soft, natural lighting
- **Style:** Clean, minimal, professional

**Recommended product images:**
1. `shani-protection-bracelet.jpg` - Black/blue gemstone bracelet
2. `mangal-dosh-kit.jpg` - Red/orange remedy kit
3. `nazar-bracelet.jpg` - Blue evil eye bracelet
4. `rudraksha-mala.jpg` - Brown rudraksha beads
5. `career-yantra.jpg` - Golden yantra with gemstones
6. `health-bracelet.jpg` - Green/emerald bracelet

**Category Images** (`public/images/categories/`)
- **Format:** JPG
- **Size:** 1200x800px (landscape)
- **Style:** Lifestyle shots or close-ups

Recommended:
1. `shani-dosh.jpg` - Purple/blue themed
2. `mangal-shanti.jpg` - Red/orange themed
3. `nazar-protection.jpg` - Blue themed

**Hero Image** (`public/images/hero/`)
- **Format:** PNG (with transparency) or JPG
- **Size:** 1000x1000px
- **Style:** Floating product shot with soft shadow

Recommended:
1. `hero-bracelet.png` - Main featured bracelet

### Where to Get Images

**Free Stock Photos:**
- Unsplash.com - Search: "gemstone bracelet", "spiritual jewelry", "rudraksha"
- Pexels.com - Search: "crystal bracelet", "meditation beads"
- Pixabay.com - Search: "healing stones", "spiritual items"

**AI Image Generation (when quota resets):**
- Use the generate_image tool after 3 hours
- Or use external tools: Midjourney, DALL-E, Stable Diffusion

**Your Own Photos:**
- Use a smartphone with good camera
- White background or marble surface
- Natural daylight near window
- Multiple angles

### Quick Start

1. Download 6 product images from Unsplash
2. Rename them to match the product names
3. Place in `public/images/products/`
4. The components will automatically use them!

The code is already set up to use these images - just add the files and refresh the page.
