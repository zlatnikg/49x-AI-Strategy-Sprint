# Open Graph Image Guide

## What is an OG Image?
An Open Graph (OG) image is the preview image that appears when you share your website link on social media platforms like iMessage, Facebook, Twitter, LinkedIn, etc.

## Current Status
Your website currently references `new-og-image.png` in the meta tags. This image needs to match your current website design.

## Image Specifications

### Required Size
- **Dimensions**: 1200 x 630 pixels (standard OG image size)
- **Format**: PNG or JPG
- **File size**: Keep under 1MB for faster loading

### Design Elements to Include

Based on your current website, the OG image should contain:

1. **Main Title** (Large, Bold)
   - "Your company's future depends on AI"
   - Use your display font (Brockmann) or a bold sans-serif

2. **Subtitle/Description** (Medium size)
   - "We help you build real business advantage from AI, so you don't fall behind in the new era. Quickly, risk-free, with measurable results."

3. **Branding**
   - Include the 49x logo (from `/public/49x_logo_black.png`)
   - Or text: "49x AI Strategy Sprint"

4. **Color Scheme**
   - Primary orange: `#FE5C02`
   - Background: Can use your hero background (`Header-background.webp`) or a clean gradient
   - Text: Black or white depending on background

5. **Visual Elements** (Optional but recommended)
   - You could include a subtle visual element from your hero section
   - Or use a clean, professional background

## How to Create the OG Image

### Option 1: Using Design Tools (Recommended)

**Using Canva:**
1. Go to [Canva.com](https://www.canva.com)
2. Create a custom size: 1200 x 630 pixels
3. Add your text, logo, and design elements
4. Export as PNG
5. Save as `new-og-image.png` in the `/public` folder

**Using Figma:**
1. Create a new frame: 1200 x 630 pixels
2. Design your OG image with the elements above
3. Export as PNG
4. Save as `new-og-image.png` in the `/public` folder

**Using Photoshop/Illustrator:**
1. Create a new document: 1200 x 630 pixels, 72 DPI
2. Design your OG image
3. Export as PNG (optimized for web)
4. Save as `new-og-image.png` in the `/public` folder

### Option 2: Using Online OG Image Generators

1. Visit [og-image.vercel.app](https://og-image.vercel.app/) or similar tools
2. Enter your title and description
3. Customize colors and layout
4. Download and save as `new-og-image.png` in the `/public` folder

### Option 3: Screenshot Your Hero Section

1. Take a screenshot of your hero section
2. Crop to 1200 x 630 pixels
3. Ensure text is readable and branding is visible
4. Save as `new-og-image.png` in the `/public` folder

## How to Add the Image to Your Project

1. **Place the image file** in the `/public` folder:
   ```
   /public/new-og-image.png
   ```

2. **The meta tags are already configured** in `index.html` to use this image:
   ```html
   <meta property="og:image" content="https://sprint.49x.ai/new-og-image.png?v=2" />
   ```

3. **After adding/updating the image:**
   - Deploy your changes
   - The `?v=2` parameter helps force cache refresh
   - If you update the image again, change to `?v=3`, etc.

## Testing Your OG Image

After deploying:

1. **Test with OG Image Validators:**
   - [OpenGraph.xyz](https://www.opengraph.xyz/)
   - [Social Share Preview](https://socialsharepreview.com/)
   - [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

2. **Test in iMessage:**
   - Share your link in iMessage
   - The preview should update within a few hours (or immediately if cache is cleared)

## Quick Design Template

Here's a simple layout suggestion:

```
┌─────────────────────────────────────────┐
│  [49x Logo]  49x AI Strategy Sprint    │
│                                         │
│  Your company's future                 │
│  depends on AI                         │
│                                         │
│  We help you build real business       │
│  advantage from AI, so you don't fall  │
│  behind in the new era.                │
│                                         │
│  sprint.49x.ai                         │
└─────────────────────────────────────────┘
```

**Layout Tips:**
- Keep text centered or left-aligned
- Use high contrast (dark text on light background or vice versa)
- Leave some padding/margins (don't put text at the very edges)
- Make the title large and bold
- Keep description readable but smaller

## Current Image Files

Your project has these OG image files:
- `/public/new-og-image.png` - Currently referenced in meta tags
- `/public/og-image-update.png` - Previous version

Make sure `new-og-image.png` matches your current website design!

