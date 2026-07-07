# 📰 Daily Current Affairs Website

A 100% free, automatically updating current affairs website designed for UPSC, SSC, and Banking exam aspirants. Features clean UI, automatic daily updates, and intelligent content categorization.

## ✨ Features

- ✅ **100% Free** - No hosting or API costs
- ✅ **Auto-Updates** - Content refreshes automatically every hour
- ✅ **Smart Categorization** - News organized into 6 categories
- ✅ **Mobile Responsive** - Works perfectly on all devices
- ✅ **Fast Loading** - Intelligent caching reduces API calls
- ✅ **No Copyright Issues** - Headlines and summaries only

## 📂 Project Structure

```
msn-news-clone/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── config.js       # Configuration & API keys
│   └── app.js          # Main application logic
└── README.md           # This file
```

## 🚀 Quick Start

### Step 1: Get Your Free API Key

1. Visit [NewsAPI.org](https://newsapi.org/register)
2. Sign up for a free account (No credit card required)
3. Copy your API key
4. Free tier includes: **100 requests/day** (sufficient for auto-updates)

### Step 2: Configure API Key

Open `js/config.js` and replace `YOUR_NEWSAPI_KEY_HERE` with your actual API key:

```javascript
const CONFIG = {
    API_KEY: 'paste-your-api-key-here',
    // ... rest of config
};
```

### Step 3: Test Locally

Simply open `index.html` in your browser. That's it!

## 🌐 Free Deployment Options

### Option 1: GitHub Pages (Recommended)

**Setup Time:** 5 minutes | **Free Forever**

1. **Create GitHub Account** (if you don't have one)
   - Go to [github.com](https://github.com) and sign up

2. **Create New Repository**
   ```bash
   # Navigate to your project folder
   cd msn-news-clone
   
   # Initialize git
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit: Current Affairs Website"
   
   # Create repository on GitHub (replace USERNAME with your GitHub username)
   git remote add origin https://github.com/USERNAME/current-affairs-daily.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **main** branch
   - Click **Save**
   - Your site will be live at: `https://USERNAME.github.io/current-affairs-daily/`

### Option 2: Netlify

1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop your project folder
3. Your site is live instantly!

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com) and sign up
2. Import your GitHub repository
3. Deploy automatically

## 📱 Categories

| Category | Description |
|----------|------------|
| 🌐 All | All news articles |
| 🇮🇳 National | India-specific news |
| 🌍 International | World news |
| 💰 Economy | Business, finance, economy |
| 🔬 Science & Tech | Technology, ISRO, research |
| 📋 Govt Schemes | Government programs, yojanas |

## 🐛 Troubleshooting

### "Please configure your NewsAPI key"
- Replace `YOUR_NEWSAPI_KEY_HERE` in `js/config.js` with your actual API key

### "Failed to fetch news"
- Check internet connection
- Verify API key is correct
- Check if you've exceeded 100 requests/day limit

### No news showing
- Clear browser cache (Ctrl+F5)
- Check browser console (F12) for errors

## 📝 License

100% free to use, modify, and distribute. Attribution to NewsAPI.org required.

---

**Built with ❤️ for competitive exam aspirants**

