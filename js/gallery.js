// Gallery page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadGalleryGrid();
});

// Load events grid
function loadGalleryGrid() {
    const eventItems = [
        { id: 1, title: "Sunday Worship Service", category: "worship" },
        { id: 2, title: "Christmas Celebration", category: "celebration" },
        { id: 3, title: "Easter Service", category: "worship" },
        { id: 4, title: "Youth Fellowship", category: "youth" },
        { id: 5, title: "Prayer Meeting", category: "prayer" },
        { id: 6, title: "Bible Study Group", category: "bible" },
        { id: 7, title: "Community Outreach", category: "outreach" },
        { id: 8, title: "Wedding Ceremony", category: "wedding" },
        { id: 9, title: "Baptism Service", category: "baptism" },
        { id: 10, title: "Funeral Service", category: "memorial" },
        { id: 11, title: "Church Anniversary", category: "celebration" },
        { id: 12, title: "Children's Sunday School", category: "children" },
        { id: 13, title: "Women's Ministry Event", category: "fellowship" },
        { id: 14, title: "Men's Breakfast", category: "fellowship" },
        { id: 15, title: "Harvest Thanksgiving", category: "celebration" }
    ];

    const container = document.getElementById('gallery-grid');
    if (!container) return;

    container.innerHTML = eventItems.map((item, index) => {
        const imageName = item.id <= 8 ? 'gallery' : 'Gallery';
        return `
        <div class="col-lg-3 col-md-4 col-sm-6 animate-on-scroll">
            <div class="gallery-item position-relative">
                <img src="img/${imageName}-${item.id}.jpg" alt="${item.title}" class="img-fluid rounded shadow-sm" onclick="openLightbox('img/${imageName}-${item.id}.jpg', '${item.title}')">
                <div class="gallery-overlay">
                    <div class="text-center">
                        <h6>${item.title}</h6>
                        <small>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</small>
                    </div>
                </div>
            </div>
        </div>
    `}).join('');

    // Update events count
    const galleryCount = document.getElementById('gallery-count');
    if (galleryCount) {
        galleryCount.textContent = eventItems.length;
    }
}

// Get category based on index (for variety)
function getCategoryForIndex(index) {
    const categories = ['worship', 'celebration', 'youth', 'prayer', 'bible', 'outreach', 'wedding', 'baptism', 'memorial', 'children', 'fellowship'];
    return categories[index % categories.length];
}

// Open lightbox
function openLightbox(src, alt) {
    // Remove existing lightbox
    const existingLightbox = document.querySelector('.lightbox-overlay');
    if (existingLightbox) {
        existingLightbox.remove();
    }

    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox-close">&times;</button>
        </div>
    `;

    document.body.appendChild(lightbox);

    // Close lightbox on click
    lightbox.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('lightbox-close')) {
            this.remove();
        }
    });

    // Add lightbox styles if not already present
    if (!document.querySelector('#lightbox-styles')) {
        const styles = document.createElement('style');
        styles.id = 'lightbox-styles';
        styles.textContent = `
            .lightbox-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                cursor: pointer;
            }
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            .lightbox-content img {
                max-width: 100%;
                max-height: 100%;
                border-radius: 10px;
            }
            .lightbox-close {
                position: absolute;
                top: -15px;
                right: -15px;
                background: var(--primary-color);
                color: white;
                border: none;
                border-radius: 50%;
                width: 30px;
                height: 30px;
                font-size: 20px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Service selection for booking form
function selectService(serviceId, serviceTitle) {
    const serviceSelect = document.getElementById('id_event_type');
    const bookingModal = document.getElementById('bookingModal');

    if (serviceSelect && bookingModal) {
        serviceSelect.value = serviceId;

        // Show booking modal
        const modal = new bootstrap.Modal(bookingModal);
        modal.show();
    }
}