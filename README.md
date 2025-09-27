# SpeechLite - AI-Powered Writing Assistant

A modern single-page application that helps you transform your ideas into polished speeches, essays, and reports with AI-powered writing assistance and Glasp integration.

## 🚀 Features

- **Smart Writing**: AI-powered content generation and editing
- **Glasp Integration**: Import highlights from Glasp for research
- **Multiple Formats**: Speeches, essays, reports, and more
- **Modern UI**: Clean, responsive design with smooth navigation
- **Single Page App**: Fast, seamless navigation between features

## 🏗️ Project Structure

```
SpeechLite/
├── index.html          # Main SPA entry point
├── app.js             # SPA navigation and routing logic
├── work.html          # Workspace page content
├── glasp-scraper.html # Glasp highlights scraper
├── test-glasp-api.html # API testing page
├── styles.css         # Global styles
├── package.json       # Dependencies
└── README.md          # This file
```

## 🚀 Getting Started

### Method 1: Local Server (Recommended)
```bash
# Navigate to project directory
cd SpeechLite

# Start local server
python -m http.server 8000

# Open in browser
http://localhost:8000
```

### Method 2: Direct File Opening
1. Open `index.html` in your browser
2. All features will work locally

### Method 3: Live Server (VS Code)
1. Install "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"

## 📱 Pages

- **Home** (`/`): Landing page with feature overview
- **Workspace** (`/#workspace`): Main writing interface
- **Glasp Scraper** (`/#scraper`): Import highlights from Glasp
- **API Test** (`/#test`): Test Glasp API connectivity

## 🔧 How It Works

### Single Page Application (SPA)
- All pages are loaded dynamically using JavaScript
- Smooth navigation without page reloads
- Browser history support with hash routing
- Mobile-responsive navigation

### Content Loading
- Pages are fetched and injected into the DOM
- Content is cached after first load
- Scripts are re-initialized when needed

### Glasp Integration
1. Use the Glasp Scraper to extract highlights
2. Highlights are saved to localStorage
3. Load highlights in the Workspace
4. Use highlights for AI content generation

## 🛠️ Development

### Adding New Pages
1. Create HTML file with page content
2. Add page div to `index.html`
3. Add navigation link with `data-page` attribute
4. Add loading function to `app.js`

### Styling
- Global styles in `styles.css`
- Page-specific styles can be added inline or in separate CSS files
- Responsive design with mobile-first approach

### JavaScript
- Main app logic in `app.js`
- Page-specific scripts loaded dynamically
- Event delegation for better performance

## 📦 Dependencies

- No external dependencies required
- Uses vanilla JavaScript and CSS
- Compatible with all modern browsers

## 🔗 Glasp Integration

### API Token Setup
1. Get your Glasp API token
2. Update `GLASP_API_TOKEN` in `work.html`
3. Test connectivity using the API Test page

### Scraping Highlights
1. Go to Glasp Scraper page
2. Follow instructions to extract highlights
3. Highlights are saved to localStorage
4. Load highlights in Workspace

## 🎯 Usage

1. **Start Writing**: Click "Start Writing" to open the workspace
2. **Import Glasp**: Use the scraper to import your highlights
3. **Generate Content**: Use AI features with your highlights
4. **Export**: Save your work locally

## 🚀 Deployment

### Static Hosting
- Upload all files to any static hosting service
- No server-side code required
- Works with GitHub Pages, Netlify, Vercel, etc.

### Local Development
- Use any local server (Python, Node.js, etc.)
- Hot reload with Live Server extension
- Debug with browser developer tools

## 📱 Mobile Support

- Responsive design works on all devices
- Touch-friendly navigation
- Mobile-optimized workspace
- Swipe gestures supported

## 🔒 Security

- All data stored locally in browser
- No external API calls without user consent
- CORS-safe implementation
- No sensitive data transmitted

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - feel free to use and modify as needed.

## 🆘 Support

- Check the API Test page for debugging
- Use browser console for error logs
- Test with different browsers
- Verify Glasp API token is correct

---

**SpeechLite** - Transform your ideas into polished content with AI assistance! 🚀