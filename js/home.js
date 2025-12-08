// Home page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadServicesPreview();
    loadGalleryPreview();
    loadBlogPreview();
});

// Load ministries preview
function loadServicesPreview() {
    const ministries = [
        {
            id: 1,
            title: "Children Ministry",
            description: "Nurturing young hearts with God's love through Sunday school and special programs.",
            category: "children"
        },
        {
            id: 2,
            title: "Youth Ministry",
            description: "Empowering young people to discover their purpose and grow in their faith journey.",
            category: "youth"
        },
        {
            id: 3,
            title: "Outreach Ministry",
            description: "Reaching out to our community with compassion, support, and the message of hope.",
            category: "outreach"
        },
        {
            id: 4,
            title: "Prayer Ministry",
            description: "Dedicated to intercessory prayer and spiritual support for our congregation.",
            category: "prayer"
        },
        {
            id: 5,
            title: "Worship Ministry",
            description: "Leading worship through music, choir, and creative expressions of praise.",
            category: "worship"
        },
        {
            id: 6,
            title: "Fellowship Ministry",
            description: "Building community through fellowship events, small groups, and social activities.",
            category: "fellowship"
        }
    ];

    const container = document.getElementById('services-preview');
    if (!container) return;

    container.innerHTML = ministries.map(ministry => `
        <div class="col-lg-4 col-md-6 animate-on-scroll">
            <div class="card service-card h-100">
                <img src="img/service-${ministry.category}.jpg" class="card-img-top" alt="${ministry.title}" onerror="this.src='img/logo.png'">
                <div class="card-body">
                    <h5 class="card-title">${ministry.title}</h5>
                    <p class="card-text">${ministry.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="badge bg-secondary">${ministry.category.charAt(0).toUpperCase() + ministry.category.slice(1)}</span>
                        <a href="ministries.html" class="btn btn-primary btn-sm">
                            Learn More
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load events preview
function loadGalleryPreview() {
    const eventItems = [
        { id: 1, title: "Sunday Worship Service", category: "worship" },
        { id: 2, title: "Youth Fellowship", category: "youth" },
        { id: 3, title: "Community Outreach", category: "outreach" },
        { id: 4, title: "Prayer Meeting", category: "prayer" },
        { id: 5, title: "Children's Sunday School", category: "children" },
        { id: 6, title: "Bible Study Group", category: "bible" },
        { id: 7, title: "Christmas Celebration", category: "celebration" },
        { id: 8, title: "Easter Service", category: "worship" },
        { id: 9, title: "Wedding Ceremony", category: "wedding" },
        { id: 10, title: "Baptism Service", category: "baptism" },
        { id: 11, title: "Funeral Service", category: "memorial" },
        { id: 12, title: "Church Anniversary", category: "celebration" }
    ];

    const container = document.getElementById('gallery-preview');
    if (!container) return;

    container.innerHTML = eventItems.map((item, index) => {
        const imageNumber = index + 1;
        const imageName = imageNumber <= 8 ? `gallery-${imageNumber}.jpg` : `Gallery-${imageNumber}.jpg`;
        return `
        <div class="col-lg-3 col-md-4 col-sm-6 animate-on-scroll">
            <div class="gallery-item">
                <img src="img/${imageName}" alt="${item.title}" class="img-fluid" onerror="this.src='img/logo.png'">
                <div class="gallery-overlay">
                    <div class="text-center">
                        <h6>${item.title}</h6>
                        <small>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</small>
                    </div>
                </div>
            </div>
        </div>
    `;}).join('');
}

// Load sermons preview
function loadBlogPreview() {
    const sermons = [
        {
            id: 1,
            title: "Walking in Faith: Trusting God's Plan",
            content: "Exploring the biblical principles of faith and how to apply them in our daily lives through prayer and obedience.",
            author: "Pastor John Smith",
            date: "2025-01-15"
        },
        {
            id: 2,
            title: "The Power of Prayer in Our Lives",
            content: "Understanding the importance of prayer as our direct communication with God and its transformative power.",
            author: "Pastor John Smith",
            date: "2025-01-10"
        },
        {
            id: 3,
            title: "Love Your Neighbor: Living Christ's Commandments",
            content: "Examining Jesus' teachings on love, compassion, and service to others in our community and beyond.",
            author: "Pastor John Smith",
            date: "2025-01-05"
        }
    ];

    const container = document.getElementById('blog-preview');
    if (!container) return;

    container.innerHTML = sermons.map((sermon, index) => `
        <div class="col-lg-4 animate-on-scroll">
            <div class="card h-100 shadow-sm">
                <img src="img/blog-${index + 1}.jpg" class="card-img-top" alt="${sermon.title}" style="height: 200px; object-fit: cover;" onerror="this.src='img/logo.png'">
                <div class="card-body">
                    <h5 class="card-title">${sermon.title}</h5>
                    <p class="card-text">${sermon.content.substring(0, 150)}...</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">By ${sermon.author} • ${new Date(sermon.date).toLocaleDateString()}</small>
                        <a href="sermons.html#sermon-${sermon.id}" class="btn btn-primary btn-sm">Listen Now</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Ministry information display
function selectService(ministryId, ministryTitle) {
    // For now, just redirect to ministries page
    // Could be enhanced to show ministry details modal
    window.location.href = 'ministries.html';
}