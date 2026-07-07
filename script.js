// NewsWave - Automatic News Updates
console.log('NewsWave Ready!');

// Configuration
const NEWS_API_KEY = '795c3f55642a4fe2889feb14978a91d6'; // Your NewsAPI key
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';
const NEWSDATA_API_KEY = 'pub_57738a7ff58d78f7b9e8d9c29c6b26b9bdce2'; // NewsData.io API key
const NEWSDATA_API_URL = 'https://newsdata.io/api/1/news';
const UPDATE_INTERVAL = 60000; // 1 minute in milliseconds

// Categories mapping
const CATEGORIES = {
    'general': 'Breaking News',
    'world': 'World',
    'technology': 'Technology',
    'sports': 'Sports',
    'business': 'Business',
    'entertainment': 'Entertainment',
    'health': 'Health'
};

// Fallback news data (used when API is not available) - Indian Focus
const fallbackNews = [
    {
        title: "India's Tech Sector Sees Record Growth in Digital Payments",
        description: "UPI transactions reach new milestone as India leads global fintech innovation with over 10 billion monthly transactions...",
        urlToImage: "https://picsum.photos/800/400?random=1",
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        source: { name: "Economic Times" },
        category: "technology"
    },
    {
        title: "Monsoon Update: IMD Predicts Normal Rainfall Across India",
        description: "Indian Meteorological Department announces favorable monsoon conditions expected to boost agricultural output across the country...",
        urlToImage: "https://picsum.photos/300/200?random=2",
        publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        source: { name: "Hindustan Times" },
        category: "general"
    },
    {
        title: "Sensex Reaches All-Time High, Nifty Crosses 20,000 Mark",
        description: "Indian stock markets show strong performance driven by positive economic indicators and foreign investment inflows...",
        urlToImage: "https://picsum.photos/300/200?random=3",
        publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        source: { name: "Business Standard" },
        category: "business"
    },
    {
        title: "Indian Cricket Team Prepares for World Cup Campaign",
        description: "Team India announces squad for upcoming World Cup as fans gear up for the tournament. Captain confident about strong performance...",
        urlToImage: "https://picsum.photos/300/200?random=4",
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        source: { name: "Cricbuzz" },
        category: "sports"
    },
    {
        title: "AIIMS Launches New Healthcare Initiative Across Rural India",
        description: "All India Institute of Medical Sciences expands telemedicine services to remote villages, improving healthcare access for millions...",
        urlToImage: "https://picsum.photos/300/200?random=5",
        publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
        source: { name: "Health Ministry" },
        category: "health"
    },
    {
        title: "Bollywood Box Office: New Releases Show Strong Opening",
        description: "Latest Bollywood releases receive positive audience response as cinema halls report increased footfall across major cities...",
        urlToImage: "https://picsum.photos/300/200?random=6",
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        source: { name: "Film Companion" },
        category: "entertainment"
    },
    {
        title: "Indian Startups Raise $2.5 Billion in Q3 Funding",
        description: "Indian startup ecosystem shows resilience with significant funding rounds across fintech, edtech, and healthcare sectors...",
        urlToImage: "https://via.placeholder.com/300x200/2196F3/ffffff?text=Startup+Funding",
        publishedAt: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(),
        source: { name: "TechCrunch India" },
        category: "technology"
    },
    {
        title: "Parliament Session: Key Bills Passed on Economic Reforms",
        description: "Indian Parliament approves several economic reform bills aimed at boosting manufacturing and foreign investment...",
        urlToImage: "https://via.placeholder.com/300x200/4CAF50/ffffff?text=Parliament+Session",
        publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
        source: { name: "The Hindu" },
        category: "general"
    },
    {
        title: "IPL 2024: Mumbai Indians Win Championship",
        description: "Mumbai Indians claim their sixth IPL title in a thrilling final match against Chennai Super Kings at Wankhede Stadium...",
        urlToImage: "https://via.placeholder.com/300x200/FF9800/ffffff?text=IPL+Championship",
        publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
        source: { name: "ESPN Cricinfo" },
        category: "sports"
    },
    {
        title: "RBI Announces New Banking Regulations",
        description: "Reserve Bank of India introduces new guidelines for digital banking and cryptocurrency regulations to strengthen financial sector...",
        urlToImage: "https://via.placeholder.com/300x200/9C27B0/ffffff?text=RBI+Banking",
        publishedAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
        source: { name: "Mint" },
        category: "business"
    },
    {
        title: "Ayurveda Research: Traditional Medicine Gets Modern Validation",
        description: "Recent studies validate effectiveness of traditional Ayurvedic treatments, prompting increased research funding...",
        urlToImage: "https://via.placeholder.com/300x200/00BCD4/ffffff?text=Ayurveda+Research",
        publishedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
        source: { name: "Indian Medical Journal" },
        category: "health"
    },
    {
        title: "Netflix India Announces 10 New Original Series",
        description: "Streaming giant Netflix reveals ambitious lineup of Indian original content including regional language productions...",
        urlToImage: "https://via.placeholder.com/300x200/E91E63/ffffff?text=Netflix+India",
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        source: { name: "Variety India" },
        category: "entertainment"
    }
];

// Modern placeholder generator
function generateNewsWavePlaceholder(width, height, text, category = 'general') {
    const categoryColors = {
        'general': '#0078d4',
        'world': '#2d7d9a',
        'technology': '#7b68ee',
        'sports': '#ff6b35',
        'business': '#2e8b57',
        'entertainment': '#ff1493',
        'health': '#32cd32'
    };
    
    const color = categoryColors[category] || '#0078d4';
    const encodedText = encodeURIComponent(text);
    
    return `https://via.placeholder.com/${width}x${height}/${color.substring(1)}/ffffff?text=${encodedText}`;
}

function handleImageError(img, category = 'general', fallbackText = 'NewsWave') {
    const width = img.width || 300;
    const height = img.height || 200;
    
    // Create a canvas-based fallback as backup
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#0078d4');
    gradient.addColorStop(1, '#005a9e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // NewsWave logo text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('NewsWave', width / 2, height / 2 - 10);
    
    // Category text
    ctx.font = '16px Arial';
    ctx.fillText(fallbackText, width / 2, height / 2 + 15);
    
    // Set the canvas as image source
    img.src = canvas.toDataURL();
}

// Utility functions
function formatTimeAgo(dateString) {
    const now = new Date();
    const publishedDate = new Date(dateString);
    const diffInMinutes = Math.floor((now - publishedDate) / (1000 * 60));
    
    if (diffInMinutes < 60) {
        return diffInMinutes === 1 ? '1 minute ago' : `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
        const hours = Math.floor(diffInMinutes / 60);
        return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
    } else {
        const days = Math.floor(diffInMinutes / 1440);
        return days === 1 ? '1 day ago' : `${days} days ago`;
    }
}

function getCategoryClass(category) {
    const categoryMap = {
        'general': '',
        'world': 'world',
        'technology': 'tech',
        'sports': 'sports',
        'business': 'business',
        'entertainment': 'entertainment',
        'health': 'health'
    };
    return categoryMap[category] || '';
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// News fetching functions
async function fetchNewsFromNewsData(category = '', country = 'in', pageSize = 30) {
    try {
        let url = `${NEWSDATA_API_URL}?apikey=${NEWSDATA_API_KEY}&country=${country}&size=${pageSize}`;
        
        if (category && category !== 'general') {
            url += `&category=${category}`;
        }
        
        console.log('🔍 Fetching from NewsData.io:', url);
        
        const response = await fetch(url);
        console.log('📡 NewsData.io response status:', response.status, response.statusText);
        
        if (response.ok) {
            const data = await response.json();
            console.log('📊 NewsData.io response data:', {
                status: data.status,
                totalResults: data.totalResults,
                articlesCount: data.results?.length || 0
            });
            
            if (data.results && data.results.length > 0) {
                // Convert NewsData.io format to match NewsAPI format
                const convertedArticles = data.results.map(article => ({
                    title: article.title,
                    description: article.description || article.content,
                    urlToImage: article.image_url,
                    publishedAt: article.pubDate,
                    source: { name: article.source_id || 'NewsData.io' },
                    category: article.category?.[0] || 'general',
                    url: article.link
                }));
                
                console.log('✅ NewsData.io converted articles:', convertedArticles.length);
                return convertedArticles;
            } else {
                console.log('⚠️ NewsData.io: No articles in response');
            }
        } else {
            console.error('❌ NewsData.io API error:', response.status, response.statusText);
            const errorText = await response.text();
            console.error('Error details:', errorText);
        }
        
        return [];
    } catch (error) {
        console.error('💥 Exception in NewsData.io fetch:', error);
        return [];
    }
}

async function fetchNews() {
    try {
        console.log('🚀 Starting news fetch...');
        showLoadingIndicator();
        
        // Try to fetch from NewsData.io first (primary API)
        console.log('🔄 Attempting NewsData.io fetch...');
        const newsDataArticles = await fetchNewsFromNewsData();
        
        if (newsDataArticles.length > 0) {
            console.log('✅ News fetched from NewsData.io:', newsDataArticles.length, 'articles');
            updateNewsDisplay(newsDataArticles);
            hideLoadingIndicator();
            return;
        }
        
        // Try NewsAPI as backup
        console.log('🔄 NewsData.io failed, trying NewsAPI...');
        const newsApiUrl = `${NEWS_API_URL}?country=in&pageSize=30&apiKey=${NEWS_API_KEY}`;
        console.log('📡 NewsAPI URL:', newsApiUrl);
        
        const response = await fetch(newsApiUrl);
        console.log('📡 NewsAPI response status:', response.status, response.statusText);
        
        if (response.ok) {
            const data = await response.json();
            console.log('📊 NewsAPI response data:', {
                status: data.status,
                totalResults: data.totalResults,
                articlesCount: data.articles?.length || 0
            });
            
            if (data.articles && data.articles.length > 0) {
                console.log('✅ News fetched from NewsAPI:', data.articles.length, 'articles');
                updateNewsDisplay(data.articles);
                hideLoadingIndicator();
                return;
            } else {
                console.log('⚠️ NewsAPI: No articles in response');
            }
        } else {
            console.error('❌ NewsAPI error:', response.status, response.statusText);
            const errorText = await response.text();
            console.error('NewsAPI error details:', errorText);
        }
        
        // Fall back to sample data
        console.log('🔄 Both APIs failed, using fallback news data');
        updateNewsDisplay(fallbackNews);
        hideLoadingIndicator();
        
    } catch (error) {
        console.error('💥 Exception in fetchNews:', error);
        updateNewsDisplay(fallbackNews);
        hideLoadingIndicator();
    }
}

function updateNewsDisplay(articles) {
    if (!articles || articles.length === 0) return;
    
    // Update hero article
    updateHeroArticle(articles[0]);
    
    // Update trending news
    updateTrendingNews(articles.slice(1, 4));
    
    // Update news grid - ensure we show at least 10 articles in grid
    const gridArticles = articles.slice(1);
    const articlesToShow = Math.max(10, Math.min(gridArticles.length, 12));
    updateNewsGrid(gridArticles.slice(0, articlesToShow));
    
    // Update last updated time
    updateLastUpdatedTime();
}

function updateHeroArticle(article) {
    const heroArticle = document.querySelector('.hero-article');
    if (!heroArticle) return;
    
    heroArticle.style.cursor = 'pointer';
    heroArticle.addEventListener('click', () => {
        showArticleModal(article);
    });
    
    const img = heroArticle.querySelector('img');
    const category = heroArticle.querySelector('.category');
    const title = heroArticle.querySelector('h1');
    const description = heroArticle.querySelector('p');
    const author = heroArticle.querySelector('.author');
    const time = heroArticle.querySelector('.time');
    
    if (img) {
        img.src = article.urlToImage || generateNewsWavePlaceholder(800, 400, 'Breaking News', article.category);
        img.onerror = function() {
            handleImageError(this, article.category || 'general', 'Breaking News');
        };
    }
    if (category) {
        category.textContent = CATEGORIES[article.category] || 'Breaking News';
        category.className = `category ${getCategoryClass(article.category)}`;
    }
    if (title) title.textContent = truncateText(article.title, 100);
    if (description) description.textContent = truncateText(article.description || 'No description available', 200);
    if (author) author.textContent = `By ${article.source?.name || 'NewsWave Reporter'}`;
    if (time) time.textContent = formatTimeAgo(article.publishedAt);
}

function updateTrendingNews(articles) {
    const trendingItems = document.querySelectorAll('.trending-item');
    
    articles.forEach((article, index) => {
        if (index < trendingItems.length) {
            const item = trendingItems[index];
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                showArticleModal(article);
            });
            
            const img = item.querySelector('img');
            const title = item.querySelector('h4');
            const time = item.querySelector('.time');
            
            if (img) {
                img.src = article.urlToImage || generateNewsWavePlaceholder(100, 60, `Trending ${index + 1}`, article.category);
                img.onerror = function() {
                    handleImageError(this, article.category || 'general', `Trending ${index + 1}`);
                };
            }
            if (title) title.textContent = truncateText(article.title, 60);
            if (time) time.textContent = formatTimeAgo(article.publishedAt);
        }
    });
}

function updateNewsGrid(articles) {
    const gridContainer = document.querySelector('.grid-container');
    if (!gridContainer) return;
    
    gridContainer.innerHTML = '';
    
    articles.forEach((article, index) => {
        const newsCard = createNewsCard(article, index);
        gridContainer.appendChild(newsCard);
    });
}

function createNewsCard(article, index) {
    const card = document.createElement('div');
    card.className = 'news-card clickable'; // Added class for pointer cursor
    
    const category = article.category || 'general';
    const categoryClass = getCategoryClass(category);
    const categoryName = CATEGORIES[category] || 'News';
    
    card.innerHTML = `
        <img src="${article.urlToImage || generateNewsWavePlaceholder(300, 200, categoryName, category)}" alt="${categoryName}">
        <div class="card-content">
            <span class="category ${categoryClass}">${categoryName}</span>
            <h3>${truncateText(article.title, 80)}</h3>
            <p>${truncateText(article.description || 'No description available', 120)}</p>
            <div class="card-meta">
                <span class="author">${article.source?.name || 'NewsWave Reporter'}</span>
                <span class="time">${formatTimeAgo(article.publishedAt)}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => {
        showArticleModal(article);
    });
    
    // Add error handling to the image after creation
    const img = card.querySelector('img');
    if (img) {
        img.onerror = function() {
            handleImageError(this, category, categoryName);
        };
    }
    
    return card;
}

function showLoadingIndicator() {
    const existingIndicator = document.querySelector('.loading-indicator');
    if (existingIndicator) return;
    
    const indicator = document.createElement('div');
    indicator.className = 'loading-indicator';
    indicator.innerHTML = `
        <div class="loading-spinner"></div>
        <span>Updating news...</span>
    `;
    
    document.body.appendChild(indicator);
}

function hideLoadingIndicator() {
    const indicator = document.querySelector('.loading-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function updateLastUpdatedTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    let updateIndicator = document.querySelector('.last-updated');
    if (!updateIndicator) {
        updateIndicator = document.createElement('div');
        updateIndicator.className = 'last-updated';
        document.querySelector('.main-content').prepend(updateIndicator);
    }
    
    updateIndicator.innerHTML = `
        <i class="fas fa-clock"></i>
        <span>Last updated: ${timeString}</span>
    `;
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    const searchIcon = document.querySelector('.search-box i');
    
    if (searchInput && searchIcon) {
        searchIcon.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

async function performSearch() {
    const searchInput = document.querySelector('.search-box input');
    const query = searchInput.value.trim();
    
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    
    try {
        showLoadingIndicator();
        
        const response = await fetch(`https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&pageSize=10&apiKey=${NEWS_API_KEY}`);
        
        if (response.ok) {
            const data = await response.json();
            if (data.articles && data.articles.length > 0) {
                updateNewsDisplay(data.articles);
                hideLoadingIndicator();
                return;
            }
        }
        
        // Filter fallback news for search
        const filteredNews = fallbackNews.filter(article => 
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.description.toLowerCase().includes(query.toLowerCase())
        );
        
        if (filteredNews.length > 0) {
            updateNewsDisplay(filteredNews);
        } else {
            alert('No news found for your search term');
        }
        
        hideLoadingIndicator();
        
    } catch (error) {
        console.error('Search error:', error);
        hideLoadingIndicator();
        alert('Search failed. Please try again.');
    }
}

// Category filtering functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Get category from link text or href
            const category = link.textContent.toLowerCase().trim();
            
            console.log('Navigation clicked:', category);
            
            // Fetch news for the selected category immediately
            fetchNewsByCategory(category);
        });
    });
}

async function fetchNewsByCategory(category) {
    try {
        showLoadingIndicator();
        console.log('Fetching news for category:', category);
        
        let apiUrl;
        
        if (category === 'home') {
            // For home, fetch top headlines
            apiUrl = `${NEWS_API_URL}?country=in&pageSize=30&apiKey=${NEWS_API_KEY}`;
        } else if (category === 'india') {
            // For India, fetch general news from India
            apiUrl = `${NEWS_API_URL}?country=in&category=general&pageSize=30&apiKey=${NEWS_API_KEY}`;
        } else if (category === 'world') {
            // For World, fetch international news
            apiUrl = `https://newsapi.org/v2/top-headlines?category=general&pageSize=30&apiKey=${NEWS_API_KEY}`;
        } else {
            // For other categories, use the category parameter
            const apiCategory = getCategoryMapping(category);
            apiUrl = `${NEWS_API_URL}?country=in&category=${apiCategory}&pageSize=30&apiKey=${NEWS_API_KEY}`;
        }
        
        // Try NewsData.io first (primary API)
        let newsDataCategory = '';
        if (category !== 'home' && category !== 'india' && category !== 'world') {
            newsDataCategory = getCategoryMapping(category);
        }
        
        const newsDataArticles = await fetchNewsFromNewsData(newsDataCategory, 'in', 30);
        let apiArticles = [];
        
        if (newsDataArticles.length > 0) {
            apiArticles = newsDataArticles;
            console.log(`${category} news fetched from NewsData.io:`, apiArticles.length, 'articles');
        }
        
        // If NewsData.io doesn't have enough articles, try NewsAPI as backup
        if (apiArticles.length < 15) {
            console.log(`NewsData.io returned ${apiArticles.length} articles, trying NewsAPI for ${category}...`);
            
            const response = await fetch(apiUrl);
            
            if (response.ok) {
                const data = await response.json();
                if (data.articles && data.articles.length > 0) {
                    console.log(`NewsAPI returned ${data.articles.length} articles for ${category}`);
                    
                    // Combine and deduplicate
                    const existingTitles = new Set(apiArticles.map(article => article.title.toLowerCase()));
                    const uniqueNewsAPIArticles = data.articles.filter(article => 
                        !existingTitles.has(article.title.toLowerCase())
                    );
                    
                    apiArticles = apiArticles.concat(uniqueNewsAPIArticles);
                    console.log(`Combined total: ${apiArticles.length} articles`);
                }
            }
        }
        
        // Ensure we have at least 10 articles by adding fallback data if needed
        let finalArticles = [...apiArticles];
        
        if (finalArticles.length < 10) {
            const fallbackArticles = filterFallbackByCategory(category);
            
            // Filter out duplicates (articles with same title)
            const existingTitles = new Set(finalArticles.map(article => article.title.toLowerCase()));
            const uniqueFallbackArticles = fallbackArticles.filter(article => 
                !existingTitles.has(article.title.toLowerCase())
            );
            
            // Add fallback articles to reach minimum of 10
            const needed = 10 - finalArticles.length;
            finalArticles = finalArticles.concat(uniqueFallbackArticles.slice(0, needed));
            
            console.log(`Added ${Math.min(needed, uniqueFallbackArticles.length)} fallback articles. Final count: ${finalArticles.length}`);
        }
        
        updateNewsDisplay(finalArticles);
        hideLoadingIndicator();
        
    } catch (error) {
        console.error(`Error fetching ${category} news:`, error);
        const filteredNews = filterFallbackByCategory(category);
        updateNewsDisplay(filteredNews);
        hideLoadingIndicator();
    }
}

function getCategoryMapping(category) {
    const categoryMap = {
        'home': 'general',
        'india': 'general',
        'world': 'general',
        'politics': 'general',
        'technology': 'technology',
        'sports': 'sports',
        'business': 'business',
        'entertainment': 'entertainment',
        'health': 'health'
    };
    return categoryMap[category] || 'general';
}

function filterFallbackByCategory(category) {
    if (category === 'home' || category === 'india') {
        return fallbackNews;
    }
    
    const categoryMapping = {
        'world': ['general'],
        'politics': ['general'],
        'technology': ['technology'],
        'sports': ['sports'],
        'business': ['business'],
        'entertainment': ['entertainment'],
        'health': ['health']
    };
    
    const targetCategories = categoryMapping[category] || ['general'];
    
    const filtered = fallbackNews.filter(article => 
        targetCategories.includes(article.category)
    );
    
    // If no articles found for specific category, return a subset of general news
    if (filtered.length === 0) {
        return fallbackNews.slice(0, 3);
    }
    
    return filtered;
}

// Modal functionality
function showArticleModal(article) {
    const modal = document.getElementById('articleModal');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalSource = document.getElementById('modalSource');
    const modalTime = document.getElementById('modalTime');
    const modalUrl = document.getElementById('modalUrl');
    
    // Set modal content
    modalImage.src = article.urlToImage || generateNewsWavePlaceholder(600, 300, 'Full Article', article.category);
    modalImage.onerror = function() {
        handleImageError(this, article.category || 'general', 'Full Article');
    };
    
    modalCategory.textContent = CATEGORIES[article.category] || 'News';
    modalCategory.className = `category ${getCategoryClass(article.category)}`;
    modalTitle.textContent = article.title;
    modalDescription.textContent = article.description || 'No description available';
    modalSource.textContent = `Source: ${article.source?.name || 'NewsWave Reporter'}`;
    modalTime.textContent = formatTimeAgo(article.publishedAt);
    modalUrl.href = article.url;
    modalUrl.target = '_blank';
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function hideArticleModal() {
    const modal = document.getElementById('articleModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function initializeModal() {
    const modal = document.getElementById('articleModal');
    const closeBtn = document.querySelector('.close-modal');
    
    // Close modal when clicking the close button
    closeBtn.addEventListener('click', hideArticleModal);
    
    // Close modal when clicking outside the modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideArticleModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideArticleModal();
        }
    });
}

// Initialize the application
function initializeApp() {
    console.log('Initializing NewsWave...');
    
    // Initial news load
    fetchNews();
    
    // Initialize search
    initializeSearch();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize modal
    initializeModal();
    
    // Set up automatic updates
    setInterval(fetchNews, UPDATE_INTERVAL);
    
    // Set the Home tab as active by default
    const homeTab = document.querySelector('.nav-menu a[href="#home"], .nav-menu a:first-child');
    if (homeTab) {
        homeTab.classList.add('active');
    }
    
    console.log(`NewsWave initialized. News will update every ${UPDATE_INTERVAL / 60000} minutes.`);
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
