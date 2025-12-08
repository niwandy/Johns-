// Blog page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadBlogPosts();
    initializeDescription();
});

// Initialize description with 2-line truncation
function initializeDescription() {
    const descriptionText = document.getElementById('description-text');
    const descriptionGradient = document.getElementById('description-gradient');

    if (descriptionText && descriptionGradient) {
        // Ensure initial state shows 2 lines with gradient
        descriptionText.style.display = '-webkit-box';
        descriptionText.style.webkitLineClamp = '2';
        descriptionText.style.webkitBoxOrient = 'vertical';
        descriptionText.style.overflow = 'hidden';
        descriptionGradient.style.display = 'block';
    }
}

// Load sermons
function loadBlogPosts() {
    const sermons = [
        {
            id: 1,
            title: "Walking in Faith: Trusting God's Plan",
            excerpt: "Exploring the biblical principles of faith and how to apply them in our daily lives through prayer and obedience. Learn how Abraham's journey teaches us about complete trust in God's promises.",
            fullContent: `
                <p class="lead">
                    Exploring the biblical principles of faith and how to apply them in our daily lives through prayer and obedience.
                    Learn how Abraham's journey teaches us about complete trust in God's promises.
                </p>

                <h2>The Call of Abraham</h2>
                <p>
                    In Genesis 12, we read about God's call to Abraham: "Go from your country, your people and your father's household
                    to the land I will show you." This was not just a geographical move, but a call to complete faith and trust
                    in God's plan, even when the destination was unknown.
                </p>

                <p>
                    Abraham's journey teaches us several key principles of faith:
                </p>
                <ul>
                    <li><strong>Obedience to God's voice</strong> - Recognizing and responding to divine direction</li>
                    <li><strong>Trust in God's timing</strong> - Understanding that God's plans unfold in His perfect time</li>
                    <li><strong>Faith over sight</strong> - Believing God's promises even when circumstances seem uncertain</li>
                    <li><strong>Spiritual pilgrimage</strong> - Our life is a journey toward God's purposes</li>
                    <li><strong>Blessing others</strong> - Being a channel of God's blessing to the world</li>
                </ul>

                <h2>Faith in Action</h2>

                <h3>Leaving the Familiar</h3>
                <p>
                    Abraham had to leave behind everything familiar - his home, family, and culture. Sometimes God calls us
                    to step out of our comfort zones to experience His greater purposes. This requires courage and complete trust.
                </p>

                <h3>Building Altars of Worship</h3>
                <p>
                    Throughout his journey, Abraham built altars to worship God. These physical acts represented spiritual
                    commitments and reminders of God's faithfulness. In our lives, we need regular practices of worship
                    and remembrance.
                </p>

                <h3>The Promise of Blessing</h3>
                <p>
                    God promised Abraham that through him, all nations would be blessed. This shows us that God's plans
                    are not just for our benefit, but for the blessing of others. Our faith journey impacts the world around us.
                </p>

                <h2>Applying Faith Today</h2>
                <p>
                    Just as Abraham walked by faith, we are called to the same journey. In our modern world, walking by faith means:
                </p>
                <ul>
                    <li>Seeking God's direction through prayer and Scripture</li>
                    <li>Stepping out in obedience, even when the path is unclear</li>
                    <li>Trusting God's character when circumstances are challenging</li>
                    <li>Building spiritual memorials of God's faithfulness</li>
                    <li>Being channels of blessing to our communities</li>
                </ul>

                <h2>The Ultimate Faith Journey</h2>
                <p>
                    Abraham's faith journey points us to the ultimate act of faith - God's plan of salvation through Jesus Christ.
                    Just as Abraham trusted God's promises, we can trust Christ's finished work on the cross for our salvation.
                </p>

                <p>
                    As we walk in faith today, may we remember Abraham's example and trust God's perfect plan for our lives,
                    knowing that He who began a good work in us will carry it to completion.
                </p>
            `,
            author: "Pastor John Smith",
            date: "2025-01-15",
            tags: ["faith", "trust", "abraham", "obedience"],
            image: "blog-1.jpg"
        },
        {
            id: 2,
            title: "The Power of Prayer in Our Lives",
            excerpt: "Understanding the importance of prayer as our direct communication with God and its transformative power. Discover how prayer changes us and shapes our relationship with our Heavenly Father.",
            fullContent: `
                <p class="lead">
                    Understanding the importance of prayer as our direct communication with God and its transformative power.
                    Discover how prayer changes us and shapes our relationship with our Heavenly Father.
                </p>

                <h2>Prayer: Our Direct Line to God</h2>
                <p>
                    Prayer is not just a religious duty or spiritual discipline - it is our direct communication with the
                    Creator of the universe. Through prayer, we enter into intimate fellowship with God Himself, sharing
                    our hearts, receiving His guidance, and experiencing His presence.
                </p>

                <h2>Different Types of Prayer</h2>
                <ul>
                    <li><strong>Adoration</strong> - Praising God for who He is</li>
                    <li><strong>Confession</strong> - Acknowledging our sins and receiving forgiveness</li>
                    <li><strong>Thanksgiving</strong> - Expressing gratitude for God's blessings</li>
                    <li><strong>Supplication</strong> - Making requests for our needs and others</li>
                    <li><strong>Intercession</strong> - Praying on behalf of others</li>
                </ul>

                <h2>The Transformative Power of Prayer</h2>

                <h3>Prayer Changes Us</h3>
                <p>
                    As we spend time in prayer, God transforms our hearts and minds. Prayer aligns our will with God's will,
                    develops our character, and deepens our relationship with Him. The more we pray, the more we become like Christ.
                </p>

                <h3>Prayer Changes Our Perspective</h3>
                <p>
                    Prayer lifts our eyes from our circumstances to God's sovereignty. When we pray, we remember that God
                    is in control, that He loves us, and that He has a good plan for our lives. This changes how we view
                    our challenges and opportunities.
                </p>

                <h3>Prayer Changes Our Relationships</h3>
                <p>
                    Corporate prayer builds unity among believers. As we pray together, we share burdens, celebrate victories,
                    and grow in love for one another. Prayer ministry becomes a powerful force for community building.
                </p>

                <h2>Developing a Prayer Life</h2>
                <p>
                    Like any relationship, our prayer life requires intentional cultivation. Here are practical steps:
                </p>
                <ul>
                    <li><strong>Set aside time</strong> - Designate specific times for prayer</li>
                    <li><strong>Find a quiet place</strong> - Create a conducive environment</li>
                    <li><strong>Use Scripture</strong> - Let God's Word guide your prayers</li>
                    <li><strong>Be persistent</strong> - Pray regularly, not just in crisis</li>
                    <li><strong>Keep a record</strong> - Journal your prayers and answers</li>
                </ul>

                <h2>The Lord's Prayer: Our Model</h2>
                <p>
                    Jesus gave us the perfect model for prayer in what we call the Lord's Prayer. It teaches us to approach
                    God with reverence, to seek His kingdom first, to ask for daily provision, to seek forgiveness, and to
                    pray for protection from temptation.
                </p>

                <p>
                    As we commit to a life of prayer, we discover that prayer is not just something we do - it becomes who we are.
                    Through prayer, we experience the reality of God's presence and power in our lives.
                </p>
            `,
            author: "Pastor John Smith",
            date: "2025-01-10",
            tags: ["prayer", "communication", "relationship", "spiritual-growth"],
            image: "blog-2.jpg"
        },
        {
            id: 3,
            title: "Love Your Neighbor: Living Christ's Commandments",
            excerpt: "Examining Jesus' teachings on love, compassion, and service to others in our community and beyond. Discover practical ways to live out the greatest commandments in daily life.",
            fullContent: `
                <p class="lead">
                    Examining Jesus' teachings on love, compassion, and service to others in our community and beyond.
                    Discover practical ways to live out the greatest commandments in daily life.
                </p>

                <h2>The Greatest Commandments</h2>
                <p>
                    When asked about the greatest commandment, Jesus replied: "Love the Lord your God with all your heart
                    and with all your soul and with all your mind. This is the first and greatest commandment. And the second
                    is like it: Love your neighbor as yourself." (Matthew 22:37-39)
                </p>

                <p>
                    These two commandments form the foundation of Christian living. Loving God completely and loving our
                    neighbors sacrificially defines what it means to follow Christ.
                </p>

                <h2>Who is My Neighbor?</h2>
                <p>
                    In the parable of the Good Samaritan, Jesus expands our understanding of "neighbor" beyond family and
                    friends. Our neighbor includes anyone in need, regardless of background, beliefs, or social status.
                    This challenges us to see others through God's eyes.
                </p>

                <h2>Practical Ways to Love Our Neighbors</h2>
                <ul>
                    <li><strong>Show compassion</strong> - Notice and respond to others' needs</li>
                    <li><strong>Practice hospitality</strong> - Welcome strangers and make people feel valued</li>
                    <li><strong>Serve others</strong> - Use your gifts and resources to help those in need</li>
                    <li><strong>Forgive freely</strong> - Extend grace as God has extended it to us</li>
                    <li><strong>Speak kindly</strong> - Use words that build up rather than tear down</li>
                    <li><strong>Share generously</strong> - Give of your time, talents, and treasures</li>
                </ul>

                <h2>Love in Action: Biblical Examples</h2>

                <h3>The Good Samaritan</h3>
                <p>
                    Jesus' parable demonstrates that loving our neighbor means crossing social boundaries and showing
                    mercy to those society might reject. True love is practical and sacrificial.
                </p>

                <h3>The Widow's Offering</h3>
                <p>
                    The poor widow who gave her last two coins teaches us that love is measured by sacrifice, not by amount.
                    God values the heart behind our giving more than the gift itself.
                </p>

                <h3>Dorcas (Tabitha)</h3>
                <p>
                    This woman was known for her good works and acts of charity. Her love for others was expressed through
                    practical service, making clothes for the needy and caring for widows.
                </p>

                <h2>Love in Our Modern Context</h2>
                <p>
                    Living out Christ's commandments today means:
                </p>
                <ul>
                    <li>Reaching out to the marginalized and forgotten in our society</li>
                    <li>Building bridges across racial, cultural, and economic divides</li>
                    <li>Caring for creation and being good stewards of God's earth</li>
                    <li>Standing up for justice and righteousness in our communities</li>
                    <li>Supporting families and individuals in crisis</li>
                </ul>

                <h2>The Source of True Love</h2>
                <p>
                    We cannot love others perfectly in our own strength. True, sacrificial love comes from experiencing
                    God's love for us through Christ. As we abide in His love, we are empowered to love others with the
                    same selfless love that Christ demonstrated on the cross.
                </p>

                <p>
                    May we commit to loving God completely and loving our neighbors sacrificially, becoming living
                    examples of Christ's love in our broken world.
                </p>
            `,
            author: "Pastor John Smith",
            date: "2025-01-05",
            tags: ["love", "compassion", "service", "christian-living"],
            image: "blog-3.jpg"
        }
    ];

    const container = document.getElementById('blog-posts');
    if (!container) return;

    container.innerHTML = sermons.map(sermon => `
        <div class="col-lg-4 col-md-6 animate-on-scroll">
            <div class="card h-100 shadow-sm">
                <img src="img/${sermon.image}" class="card-img-top" alt="${sermon.title}" style="height: 200px; object-fit: cover;" onerror="this.src='img/logo.png'">
                <div class="card-body">
                    <h5 class="card-title">${sermon.title}</h5>
                    <p class="card-text">${sermon.excerpt.substring(0, 150)}...</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">
                            By ${sermon.author} • ${new Date(sermon.date).toLocaleDateString()}
                        </small>
                        <button class="btn btn-primary btn-sm" onclick="showBlogDetail(${sermon.id})">Listen Now</button>
                    </div>
                    ${sermon.tags ? `
                        <div class="mt-2">
                            ${sermon.tags.map(tag => `<span class="badge bg-light text-dark me-1">${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');

    // Store sermons data globally for detail view
    window.blogPostsData = sermons;
}

// Show blog detail
function showBlogDetail(postId) {
    const post = window.blogPostsData.find(p => p.id === postId);
    if (!post) {
        console.log('Blog post not found for ID:', postId);
        return;
    }

    // Hide blog posts and show detail section
    document.getElementById('blog-posts').style.display = 'none';
    document.getElementById('blog-detail-section').style.display = 'block';

    // Scroll to top of detail section
    document.getElementById('blog-detail-section').scrollIntoView({ behavior: 'smooth' });

    // Generate detail content
    const detailContent = document.getElementById('blog-detail-content');
    detailContent.innerHTML = `
        <!-- Blog Hero -->
        <section class="py-5 bg-light mb-5">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-8">
                        <h1 class="display-4 fw-bold mb-3">${post.title}</h1>
                        <div class="d-flex align-items-center mb-3">
                            <img src="img/Avatar2.jpg" alt="${post.author}" class="rounded-circle me-3" style="width: 50px; height: 50px; object-fit: cover;">
                            <div>
                                <strong>${post.author}</strong>
                                <br>
                                <small class="text-muted">${new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} • 5 min read</small>
                            </div>
                        </div>
                        <div class="mb-3">
                            ${post.tags.map(tag => `<span class="badge bg-primary me-2">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <div class="col-lg-4">
                        <img src="img/${post.image}" alt="${post.title}" class="img-fluid rounded shadow">
                    </div>
                </div>
            </div>
        </section>

        <!-- Blog Content -->
        <div class="container">
            <div class="row">
                <div class="col-lg-8">
                    <article class="blog-content">
                        ${post.fullContent}
                    </article>

                    <!-- Social Share -->
                    <div class="mt-5 pt-4 border-top">
                        <h5>Share this article:</h5>
                        <div class="d-flex gap-2 flex-wrap">
                            <button class="btn btn-outline-primary btn-sm" onclick="shareOnFacebook('${post.title}', window.location.href)">
                                <i class="fab fa-facebook-f me-2"></i>Facebook
                            </button>
                            <button class="btn btn-outline-info btn-sm" onclick="shareOnTwitter('${post.title}', window.location.href)">
                                <i class="fab fa-twitter me-2"></i>X (Twitter)
                            </button>
                            <button class="btn btn-outline-success btn-sm" onclick="shareOnWhatsApp('${post.title}', window.location.href)">
                                <i class="fab fa-whatsapp me-2"></i>WhatsApp
                            </button>
                            <button class="btn btn-outline-danger btn-sm" onclick="shareOnInstagram('${post.title}', window.location.href)">
                                <i class="fab fa-instagram me-2"></i>Instagram
                            </button>
                            <button class="btn btn-outline-dark btn-sm" onclick="shareOnTikTok('${post.title}', window.location.href)">
                                <i class="fab fa-tiktok me-2"></i>TikTok
                            </button>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <!-- Author Bio -->
                    <div class="card mb-4">
                        <div class="card-body text-center">
                            <img src="img/Avatar2.jpg" alt="${post.author}" class="rounded-circle mb-3" style="width: 80px; height: 80px; object-fit: cover;">
                            <h5>${post.author}</h5>
                            <p class="text-muted small">Senior Pastor of St Johns Chapel Mengo</p>
                            <p class="small">With years of experience in ministry and biblical teaching, Pastor John is dedicated to sharing God's Word and shepherding our congregation in faith and service.</p>
                        </div>
                    </div>

                    <!-- Related Posts -->
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0">Related Articles</h5>
                        </div>
                        <div class="card-body">
                            ${window.blogPostsData.filter(p => p.id !== postId).slice(0, 3).map(relatedPost => `
                                <div class="mb-3">
                                    <button class="btn btn-link p-0 text-decoration-none w-100 text-start" onclick="showBlogDetail(${relatedPost.id})">
                                        <h6 class="mb-1">${relatedPost.title}</h6>
                                        <small class="text-muted">${relatedPost.excerpt.substring(0, 80)}...</small>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Hide blog detail and show blog posts
function hideBlogDetail() {
    document.getElementById('blog-detail-section').style.display = 'none';
    document.getElementById('blog-posts').style.display = '';

    // Scroll back to blog posts
    document.getElementById('blog-posts').scrollIntoView({ behavior: 'smooth' });
}

// Newsletter form handling
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;

            // Show success message (since we can't actually send emails from static site)
            showAlert('Thank you for subscribing! We\'ll keep you updated with our latest articles.', 'success');
            this.reset();
        });
    }
});

// Social sharing functions
function shareOnFacebook(title, url) {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

function shareOnTwitter(title, url) {
    const text = encodeURIComponent(`${title} - ${url}`);
    const shareUrl = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

function shareOnWhatsApp(title, url) {
    const text = encodeURIComponent(`${title} - ${url}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function shareOnInstagram(title, url) {
    // Instagram doesn't support direct sharing via URL, so we'll copy to clipboard
    const text = `${title} - ${url}`;
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Link copied to clipboard! You can now paste it in Instagram.', 'success');
    }).catch(() => {
        showAlert('Please copy this link manually: ' + text, 'info');
    });
}

function shareOnTikTok(title, url) {
    // TikTok doesn't support direct sharing via URL, so we'll copy to clipboard
    const text = `${title} - ${url}`;
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Link copied to clipboard! You can now paste it in TikTok.', 'success');
    }).catch(() => {
        showAlert('Please copy this link manually: ' + text, 'info');
    });
}

// Toggle description expand/collapse (YouTube style)
function toggleDescription() {
    const descriptionText = document.getElementById('description-text');
    const descriptionGradient = document.getElementById('description-gradient');
    const toggleButton = document.getElementById('description-toggle');

    if (descriptionText.style.display === '-webkit-box') {
        // Show full description
        descriptionText.style.display = 'block';
        descriptionText.style.webkitLineClamp = 'none';
        descriptionGradient.style.display = 'none';
        toggleButton.textContent = 'Show less';
    } else {
        // Show truncated description (2 lines)
        descriptionText.style.display = '-webkit-box';
        descriptionText.style.webkitLineClamp = '2';
        descriptionGradient.style.display = 'block';
        toggleButton.textContent = 'Show more';
    }
}

// Share current sermon function
function shareSermon() {
    const sermonTitle = "Walking in Faith - Pastor John Smith";
    const sermonUrl = window.location.href;
    const shareText = `Check out this inspiring sermon: "${sermonTitle}" - ${sermonUrl}`;

    // Try Web Share API first (mobile browsers)
    if (navigator.share) {
        navigator.share({
            title: sermonTitle,
            text: shareText,
            url: sermonUrl
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                showAlert('Sermon link copied to clipboard!', 'success');
            }).catch(() => {
                showAlert('Please copy this link manually: ' + shareText, 'info');
            });
        } else {
            showAlert('Please copy this link manually: ' + shareText, 'info');
        }
    }
}

// Show video menu (three dots menu) - Simple YouTube-style dropdown
function showVideoMenu() {
    // Remove existing menu if any (always create new one on click)
    const existingMenu = document.querySelector('.video-menu-dropdown');
    if (existingMenu) {
        existingMenu.remove();
    }

    const menuButton = event.target.closest('button');
    const menu = document.createElement('div');
    menu.className = 'video-menu-dropdown position-absolute bg-white border rounded shadow-sm';
    const isMobile = window.innerWidth < 768;
    let leftPosition, topPosition;

    if (isMobile) {
        // On mobile, position below the button for better usability
        leftPosition = Math.max(8, menuButton.offsetLeft - 80); // Center or left-align with some margin
        topPosition = menuButton.offsetTop + menuButton.offsetHeight + 8;
    } else {
        // On desktop, position next to the button
        leftPosition = menuButton.offsetLeft + menuButton.offsetWidth + 8;
        topPosition = menuButton.offsetTop;
    }

    menu.style.cssText = `
        z-index: 1000;
        min-width: 180px;
        max-width: ${isMobile ? 'calc(100vw - 16px)' : '200px'};
        top: ${topPosition}px;
        left: ${leftPosition}px;
        border: 1px solid #e5e5e5;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        ${isMobile ? 'position: fixed;' : ''}
    `;

    menu.innerHTML = `
        <div class="py-1">
            <button class="btn btn-link text-decoration-none d-block w-100 text-start px-3 py-2 text-dark border-0 bg-transparent" onclick="saveVideo()" onmouseover="this.style.backgroundColor='#f8f9fa'" onmouseout="this.style.backgroundColor='transparent'">
                <i class="fas fa-bookmark me-3"></i>Save
            </button>
            <button class="btn btn-link text-decoration-none d-block w-100 text-start px-3 py-2 text-dark border-0 bg-transparent" onclick="downloadVideo()" onmouseover="this.style.backgroundColor='#f8f9fa'" onmouseout="this.style.backgroundColor='transparent'">
                <i class="fas fa-download me-3"></i>Download
            </button>
        </div>
    `;

    // Close menu when clicking outside
    const closeMenu = (e) => {
        if (!menu.contains(e.target) && e.target !== menuButton) {
            menu.remove();
            document.removeEventListener('click', closeMenu);
        }
    };

    // Close menu on escape key
    const closeOnEscape = (e) => {
        if (e.key === 'Escape') {
            menu.remove();
            document.removeEventListener('keydown', closeOnEscape);
            document.removeEventListener('click', closeMenu);
        }
    };

    document.addEventListener('click', closeMenu);
    document.addEventListener('keydown', closeOnEscape);
    menuButton.parentNode.appendChild(menu);
}

// Additional video menu functions
function saveVideo() {
    showAlert('Sermon saved to your watch later list!', 'success');
    document.querySelector('.video-menu-dropdown')?.remove();
}

function downloadVideo() {
    // For demonstration, we'll show a message since actual download would require server-side implementation
    showAlert('Download feature coming soon! For now, you can share the sermon link.', 'info');
    document.querySelector('.video-menu-dropdown')?.remove();
}

// Utility function to show alerts
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}