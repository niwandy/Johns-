// Loading animation
window.addEventListener('load', () => {
    const loading = document.querySelector('.loading');
    if (loading) {
        setTimeout(() => {
            loading.classList.add('hidden');
        }, 1000);
    }

    // Add fade-in animations to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                }, index * 100);
            }
        });
    }, observerOptions);

    // Observe all major sections and cards
    document.querySelectorAll('section, .mission-card, .service, .event-card, .testimonial, .contact-item, .program-category, .value-card').forEach(el => {
        observer.observe(el);
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav ul');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Close menu when clicking on a link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
});

// Interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.mission-card, .service, .event-card, .testimonial, .contact-item, .program-category, .value-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Typing effect for hero text
    const heroText = document.querySelector('.hero-content h2');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }

        setTimeout(typeWriter, 500);
    }

    // Counter animation for stats
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent) || 0;
        let current = 0;
        const increment = target / 100;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 20);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }
    });

    // Form validation and submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            const name = contactForm.querySelector('#name').value;
            const email = contactForm.querySelector('#email').value;
            const message = contactForm.querySelector('#message').value;

            if (name && email && message) {
                // Show success message
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#10b981';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 3000);
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // Gallery lightbox effect (placeholder for future images)
    const galleryImages = document.querySelectorAll('.gallery img');
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                cursor: pointer;
            `;

            const imgClone = img.cloneNode();
            imgClone.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 10px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.5);
            `;

            lightbox.appendChild(imgClone);
            document.body.appendChild(lightbox);

            lightbox.addEventListener('click', () => {
                document.body.removeChild(lightbox);
            });
        });
    });

    // Add particle effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: rgba(255,255,255,${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s linear infinite;
                pointer-events: none;
            `;
            hero.appendChild(particle);
        }
    }
});

// Scroll to top functionality
window.addEventListener('scroll', () => {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Add floating animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ======================== YOUTUBE INTEGRATION ========================

// YouTube API Configuration
const YOUTUBE_API_KEY = 'AIzaSyD16Flo8Q4bEerUkcFFJF23miDS1WUVdc';
const YOUTUBE_CHANNEL_ID = 'UCudjnJA73atjNDKYn_b79Mg';

// YouTube Tab Functionality
document.addEventListener('DOMContentLoaded', () => {
    // YouTube tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.youtube-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Video item click handling
    const videoItems = document.querySelectorAll('.video-item');
    videoItems.forEach(item => {
        item.addEventListener('click', () => {
            const videoId = item.getAttribute('data-video-id');
            playVideo(videoId, item);
        });
    });

    // Initialize YouTube widgets
    initYouTubeWidgets();
});

// YouTube Video Player Functions
let currentVideo = null;

function playVideo(videoId, element) {
    const mainVideo = document.querySelector('.video-container iframe');
    const videoInfo = element.querySelector('.video-info h4').textContent;

    // Update main video
    if (mainVideo) {
        mainVideo.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        mainVideo.title = videoInfo;
    }

    // Scroll to main video
    const liveFeatured = document.querySelector('.live-featured');
    if (liveFeatured) {
        liveFeatured.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }

    // Update current video
    currentVideo = { id: videoId, element: element };

    // Add playing class to visual feedback
    element.classList.add('playing');
    setTimeout(() => element.classList.remove('playing'), 2000);
}

function loadPlaylist(playlistId) {
    const mainVideo = document.getElementById('mainVideo');
    mainVideo.src = `https://www.youtube.com/embed/videoseries?list=${playlistId}&autoplay=1`;
    mainVideo.title = 'YouTube Playlist';
    
    // Switch to live tab to show the playlist
    document.querySelector('[data-tab="live"]').click();
}

// YouTube Search Functionality
function searchYouTube() {
    const searchTerm = document.getElementById('youtubeSearch').value;
    const videoType = document.getElementById('videoType').value;
    const videoLength = document.getElementById('videoLength').value;
    
    if (!searchTerm.trim()) {
        alert('Please enter a search term');
        return;
    }
    
    const searchResults = document.getElementById('searchResults');
    searchResults.innerHTML = '<p>Searching...</p>';
    
    // Simulate search results (in real implementation, you'd use YouTube API)
    setTimeout(() => {
        const mockResults = [
            {
                title: "Sunday Worship - Finding Purpose in God's Plan",
                description: "Discover how God has a purpose for your life...",
                duration: "42:15",
                thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
                videoId: "dQw4w9WgXcQ"
            },
            {
                title: "Bible Study - The Love of God",
                description: "Understanding God's unconditional love for us...",
                duration: "35:20",
                thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
                videoId: "dQw4w9WgXcQ"
            },
            {
                title: "Youth Ministry - Building Strong Foundations",
                description: "How to build a strong spiritual foundation...",
                duration: "28:45",
                thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
                videoId: "dQw4w9WgXcQ"
            }
        ];
        
        displaySearchResults(mockResults);
    }, 1000);
}

function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    
    const resultsHTML = results.map(result => `
        <div class="search-result-item" onclick="playVideoFromSearch('${result.videoId}')">
            <div class="search-thumbnail">
                <img src="${result.thumbnail}" alt="${result.title}">
                <div class="play-overlay">
                    <div class="play-btn">▶</div>
                </div>
            </div>
            <div class="search-info">
                <h4>${result.title}</h4>
                <p>${result.description}</p>
                <span class="video-duration">${result.duration}</span>
            </div>
        </div>
    `).join('');
    
    searchResults.innerHTML = resultsHTML;
}

function playVideoFromSearch(videoId) {
    const mainVideo = document.getElementById('mainVideo');
    mainVideo.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    mainVideo.title = 'Selected Video';
    
    // Switch to featured video tab
    document.querySelector('[data-tab="live"]').click();
}

// YouTube Channel Widget Initialization
function initYouTubeWidgets() {
    // Update YouTube channel ID
    const subscribeWidget = document.querySelector('.g-ytsubscribe');
    if (subscribeWidget) {
        subscribeWidget.setAttribute('data-channel', 'UCudjnJA73atjNDKYn_b79Mg');
    }
    
    // Load YouTube subscribe widget if available
    if (typeof gapi !== 'undefined' && gapi.ytsubscribe) {
        // Subscribe widget will be automatically rendered
    }
    
    // Check for live stream status
    checkLiveStreamStatus();
}

async function checkLiveStreamStatus() {
    try {
        // Check for live streams using YouTube API
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${YOUTUBE_CHANNEL_ID}&type=video&eventType=live&key=${YOUTUBE_API_KEY}`);
        const data = await response.json();

        const liveStatus = document.querySelector('.live-status');
        const videoContainer = document.querySelector('.video-container iframe');
        const lastLiveDetails = document.querySelector('.last-live-details');

        if (data.items && data.items.length > 0) {
            // Live stream is active
            const liveVideoId = data.items[0].id.videoId;
            const liveTitle = data.items[0].snippet.title;
            const liveDate = new Date(data.items[0].snippet.publishedAt).toLocaleDateString();

            if (liveStatus) {
                liveStatus.innerHTML = '🔴 <strong>Live Now</strong> - Join us for worship!';
                liveStatus.style.color = '#dc2626';
            }

            if (videoContainer) {
                videoContainer.src = `https://www.youtube.com/embed/${liveVideoId}?autoplay=0&rel=0`;
                videoContainer.title = liveTitle;
            }

            if (lastLiveDetails) {
                lastLiveDetails.style.display = 'none';
            }
        } else {
            // No live stream - show last live details
            if (liveStatus) {
                liveStatus.innerHTML = '⚪ <strong>Offline</strong> - Next service soon!';
                liveStatus.style.color = '#6b7280';
            }

            // Get last live stream details
            await loadLastLiveDetails();

            if (videoContainer) {
                videoContainer.src = '';
            }
        }

        // Load recent livestream videos
        await loadRecentLivestreams();
    } catch (error) {
        console.error('Error checking live stream status:', error);
        // Fallback to offline status
        const liveStatus = document.querySelector('.live-status');
        if (liveStatus) {
            liveStatus.innerHTML = '⚪ <strong>Offline</strong> - Check back later!';
            liveStatus.style.color = '#6b7280';
        }
    }
}

async function loadLastLiveDetails() {
    try {
        // Get recent videos to find the last live stream
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${YOUTUBE_CHANNEL_ID}&order=date&type=video&maxResults=10&key=${YOUTUBE_API_KEY}`);
        const data = await response.json();

        if (data.items && data.items.length > 0) {
            // Find the most recent video (assuming recent ones might be live streams)
            const lastVideo = data.items[0];
            const lastTitle = lastVideo.snippet.title;
            const lastDate = new Date(lastVideo.snippet.publishedAt).toLocaleDateString();

            const lastLiveDetails = document.querySelector('.last-live-details');
            const lastLiveTitle = document.querySelector('.last-live-title');
            const lastLiveDate = document.querySelector('.last-live-date');

            if (lastLiveTitle) lastLiveTitle.textContent = lastTitle;
            if (lastLiveDate) lastLiveDate.textContent = `Date: ${lastDate}`;
            if (lastLiveDetails) lastLiveDetails.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading last live details:', error);
    }
}

async function loadRecentLivestreams() {
    try {
        // Get recent videos from the channel
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${YOUTUBE_CHANNEL_ID}&order=date&type=video&maxResults=6&key=${YOUTUBE_API_KEY}`);
        const data = await response.json();

        const recentVideosContainer = document.getElementById('recentVideos');

        if (data.items && data.items.length > 0 && recentVideosContainer) {
            const videosHTML = data.items.map(item => {
                const videoId = item.id.videoId;
                const title = item.snippet.title;
                const thumbnail = item.snippet.thumbnails.medium.url;
                const publishedAt = new Date(item.snippet.publishedAt).toLocaleDateString();

                return `
                    <div class="recent-video-item" onclick="playVideo('${videoId}', this)">
                        <img src="${thumbnail}" alt="${title}" loading="lazy">
                        <div class="video-info">
                            <h4>${title}</h4>
                            <p>${publishedAt}</p>
                        </div>
                    </div>
                `;
            }).join('');

            recentVideosContainer.innerHTML = videosHTML;
        } else {
            recentVideosContainer.innerHTML = '<p>No recent videos available.</p>';
        }
    } catch (error) {
        console.error('Error loading recent livestreams:', error);
        const recentVideosContainer = document.getElementById('recentVideos');
        if (recentVideosContainer) {
            recentVideosContainer.innerHTML = '<p>Error loading videos.</p>';
        }
    }
}

// YouTube Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Search form submission
    const searchForm = document.querySelector('.search-box');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            searchYouTube();
        });
    }
    
    // Update live stream status every 30 seconds
    setInterval(checkLiveStreamStatus, 30000);
});

// YouTube API Ready Event
function onYouTubeIframeAPIReady() {
    // YouTube API is ready
    console.log('YouTube API Ready');
}

// Global functions for HTML onclick events
window.loadPlaylist = loadPlaylist;
window.searchYouTube = searchYouTube;
window.playVideoFromSearch = playVideoFromSearch;
window.playVideo = playVideo;