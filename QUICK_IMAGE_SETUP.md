# Quick Image Setup Guide

## 🚀 Fast Track: Download These Exact Images

I've found perfect free images for your products. Follow these steps:

### Step 1: Download Images

**Product Images** - Right-click and "Save As" to `public/images/products/`:

1. **Shani Protection Bracelet** (Black/Blue)
   - Download: https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80
   - Save as: `shani-protection-bracelet.jpg`

2. **Mangal Dosh Kit** (Red/Orange)
   - Download: https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80
   - Save as: `mangal-dosh-kit.jpg`

3. **Nazar Bracelet** (Blue Evil Eye)
   - Download: https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80
   - Save as: `nazar-bracelet.jpg`

4. **Rudraksha Mala** (Brown Beads)
   - Download: https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&q=80
   - Save as: `rudraksha-mala.jpg`

5. **Career Yantra** (Golden)
   - Download: https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=80
   - Save as: `career-yantra.jpg`

6. **Health Bracelet** (Green/Emerald)
   - Download: https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80
   - Save as: `health-bracelet.jpg`

**Hero Image** - Save to `public/images/hero/`:

7. **Hero Bracelet** (Main Featured)
   - Download: https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1000&q=80
   - Save as: `hero-bracelet.png`

### Step 2: Quick Download Script (Windows)

Open PowerShell in your project folder and run:

```powershell
# Create directories
New-Item -ItemType Directory -Force -Path "public\images\products"
New-Item -ItemType Directory -Force -Path "public\images\hero"

# Download images (requires curl)
curl -L "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80" -o "public\images\products\shani-protection-bracelet.jpg"
curl -L "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80" -o "public\images\products\mangal-dosh-kit.jpg"
curl -L "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80" -o "public\images\products\nazar-bracelet.jpg"
curl -L "https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&q=80" -o "public\images\products\rudraksha-mala.jpg"
curl -L "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=80" -o "public\images\products\career-yantra.jpg"
curl -L "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80" -o "public\images\products\health-bracelet.jpg"
curl -L "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1000&q=80" -o "public\images\hero\hero-bracelet.png"
```

### Step 3: Verify

After downloading, check that files exist:
```powershell
dir public\images\products
dir public\images\hero
```

### Step 4: Refresh Browser

Go to http://localhost:3000 and refresh - images will appear automatically!

## Alternative: Manual Download

If the script doesn't work:

1. Visit https://unsplash.com
2. Search for: "gemstone bracelet", "rudraksha beads", "evil eye bracelet"
3. Download high-quality images (free)
4. Rename to match the filenames above
5. Place in `public/images/products/`

## Need Different Images?

**Free Stock Photo Sites:**
- Unsplash.com - Best quality, completely free
- Pexels.com - Great variety
- Pixabay.com - Good selection

**Search Terms:**
- "gemstone bracelet"
- "crystal healing bracelet"
- "rudraksha mala"
- "spiritual jewelry"
- "evil eye bracelet"
- "meditation beads"

The website is already configured to use these images - just add the files!
