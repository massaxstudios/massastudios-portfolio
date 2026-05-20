# MassaStudios Portfolio Website

A professional, clean, and modern portfolio website for showcasing biomedical visualizations and art pieces.

## Features

✨ **Professional Design**
- Clean black and white aesthetic with color image focal points
- Rounded corners on all interactive elements
- Smooth animations and transitions
- Fully responsive design (mobile, tablet, desktop)

📱 **Interactive Gallery**
- Click any piece to view full details in a modal
- Pre-configured for 10 science pieces and 10 art pieces
- Smooth hover effects and visual feedback

🎯 **Multiple Sections**
- Home/Hero section with call-to-action
- Science Visualization gallery
- Other Art gallery
- About page with contact information
- Sticky navigation for easy access

## File Structure

```
├── index.html      # Main HTML file
├── styles.css      # All styling and responsiveness
├── script.js       # Interactive functionality
└── images/
    ├── science/    # Science visualization images (piece-1.jpg to piece-10.jpg)
    └── art/        # Art pieces (piece-1.jpg to piece-10.jpg)
```

## Setup Instructions

### 1. Create Image Folders
In your project directory, create the following structure:
```
images/
├── science/
│   ├── piece-1.jpg
│   ├── piece-2.jpg
│   └── ... (up to piece-10.jpg)
└── art/
    ├── piece-1.jpg
    ├── piece-2.jpg
    └── ... (up to piece-10.jpg)
```

### 2. Upload Your Images
- Add your biomedical visualization images to `images/science/`
- Add your art pieces to `images/art/`
- Name them as `piece-1.jpg`, `piece-2.jpg`, etc.

### 3. Customize Content
Edit the `portfolioData` object in `script.js`:
```javascript
const portfolioData = {
    science: [
        {
            title: "Your Piece Title",
            description: "Detailed description of your work",
            image: "images/science/piece-1.jpg"
        },
        // ... more pieces
    ],
    art: [
        // ... your art pieces
    ]
};
```

### 4. Update About Section
Edit the about section in `index.html`:
- Update your bio text
- Add your contact email
- Customize the stats section

## Hosting on Hostinger

### Option 1: File Manager (Easiest)
1. Login to your Hostinger account
2. Go to Files → File Manager
3. Navigate to `public_html`
4. Upload all files and folders:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `images/` folder (with science/ and art/ subfolders)
5. Your site is now live!

### Option 2: FTP
1. Use an FTP client (FileZilla, WinSCP, etc.)
2. Connect using your Hostinger FTP credentials
3. Upload files to the `public_html` directory
4. Your site is now live!

### Option 3: GitHub Integration
1. Push this project to a GitHub repository
2. Connect GitHub to Hostinger
3. Auto-deploy on every push

## Customization Options

### Colors
Edit the color values in `styles.css`:
- `background-color: #000;` - Black
- `color: #fff;` - White
- Modify to your preferred palette

### Fonts
The website uses system fonts for best performance. To change:
- Edit `font-family` in `styles.css`

### Gallery Grid
Adjust the number of columns in `styles.css`:
```css
.gallery {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}
```
Change `280px` to make items larger or smaller.

### Animation Speed
All transitions are set to `0.3s`. Adjust in `styles.css` for faster/slower animations.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Tips

1. **Optimize Images**: Compress your images before uploading
   - Use tools like TinyPNG or ImageOptim
   - Recommended: 300-400KB per image

2. **Lazy Loading**: Images load as you scroll
   - Built-in for better performance

3. **Mobile Optimization**: Already fully responsive
   - No additional work needed

## Support & Help

If you encounter issues:
1. Check that all files are in the correct locations
2. Verify image file names match exactly
3. Clear browser cache (Ctrl+Shift+Del or Cmd+Shift+Delete)
4. Check Hostinger error logs for server issues

## License

© 2025 MassaStudios. All rights reserved.

---

**Ready to showcase your work?** Add your images and deploy to Hostinger! 🎨