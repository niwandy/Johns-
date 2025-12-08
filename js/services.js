// Services and Ministries page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on
    if (document.getElementById('services-list')) {
        loadServicesList();
    }
    if (document.getElementById('ministry-cards')) {
        loadMinistryCards();
    }

    // Handle ministry inquiry form
    const inquiryForm = document.getElementById('ministry-inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', handleInquirySubmit);
    }
});

// Load services list
function loadServicesList() {
    const services = [
        {
            id: 1,
            title: "Birthday Parties",
            description: "Make your child's birthday unforgettable with our magical party packages. We handle everything from themed decorations to engaging activities.",
            category: "birthday",
            fullDescription: "We understand that every child is unique, which is why we offer customizable birthday party packages that cater to different age groups, interests, and budgets. Our experienced team ensures that every detail is perfect, so you can focus on celebrating with your child.",
            features: [
                "Themed Decorations", "Interactive Games", "Music & Entertainment", "Food & Cake",
                "Photography", "Staff Support"
            ],
            duration: "2-4 hours",
            ageRange: "2-16 years",
            groupSize: "5-50 children",
            themes: ["Princess Party", "Superhero Adventure", "Space Explorer"]
        },
        {
            id: 2,
            title: "STEM Activities",
            description: "Educational and fun STEM activities that spark curiosity in young minds. Hands-on experiments and problem-solving challenges.",
            category: "stem",
            fullDescription: "STEM (Science, Technology, Engineering, and Mathematics) education is crucial for developing critical thinking, problem-solving, and innovation skills in young children. Our STEM activities make learning engaging and fun while building a strong foundation for future success.",
            features: [
                "Science Experiments", "Engineering Challenges", "Math Games", "Simple Robotics",
                "Microscopy & Observation", "Problem Solving"
            ],
            duration: "1-3 hours",
            ageRange: "3-12 years",
            groupSize: "8-20 children",
            themes: ["Space Exploration", "Ocean Discovery", "Green Energy"]
        },
        {
            id: 3,
            title: "Cultural Programs",
            description: "Celebrate Ugandan culture with traditional music, dance, and storytelling. Learn about heritage while having fun.",
            category: "cultural",
            fullDescription: "Our cultural programs celebrate Uganda's rich heritage through engaging activities that educate and entertain. Children learn about traditional music, dance, storytelling, and cultural values while developing an appreciation for diversity.",
            features: [
                "Traditional Music", "Cultural Dance", "Storytelling Sessions", "Craft Activities",
                "Language Learning", "Cultural Games"
            ],
            duration: "1-2 hours",
            ageRange: "4-14 years",
            groupSize: "10-30 children",
            themes: ["Music & Dance", "Folktales", "Traditional Crafts"]
        },
        {
            id: 4,
            title: "School Events",
            description: "Engaging activities for school field days, sports days, and celebrations. Perfect for school communities and families.",
            category: "school",
            fullDescription: "We provide comprehensive event management for schools, from field days and sports events to cultural celebrations and educational activities. Our programs are designed to foster teamwork, physical activity, and school spirit.",
            features: [
                "Sports Activities", "Team Building Games", "Cultural Celebrations", "Educational Games",
                "Prize Distributions", "Photography Services"
            ],
            duration: "2-6 hours",
            ageRange: "5-16 years",
            groupSize: "20-200 children",
            themes: ["Sports Day", "Cultural Festival", "Science Fair"]
        },
        {
            id: 5,
            title: "Corporate Child Care",
            description: "Professional childcare services during corporate events and conferences. Safe, engaging activities for employee children.",
            category: "corporate",
            fullDescription: "During corporate events, conferences, and team-building activities, we provide professional childcare services that keep children engaged and safe. Our trained staff ensures a positive experience for both children and parents.",
            features: [
                "Supervised Activities", "Age-Appropriate Games", "Arts & Crafts", "Quiet Reading Areas",
                "Snack Services", "Medical Emergency Response"
            ],
            duration: "2-8 hours",
            ageRange: "2-12 years",
            groupSize: "5-50 children",
            themes: ["Creative Play", "Educational Activities", "Team Games"]
        },
        {
            id: 6,
            title: "Inclusive Playdates",
            description: "Welcoming playdates designed for children of all abilities and backgrounds. Inclusive activities that everyone can enjoy.",
            category: "inclusive",
            fullDescription: "Our inclusive playdates create welcoming environments where children of all abilities, backgrounds, and learning styles can play together. We focus on activities that promote understanding, empathy, and friendship.",
            features: [
                "Adaptive Activities", "Sensory Play", "Cooperative Games", "Peer Buddy System",
                "Individualized Support", "Inclusive Materials"
            ],
            duration: "1-3 hours",
            ageRange: "3-12 years",
            groupSize: "6-15 children",
            themes: ["Sensory Play", "Cooperative Games", "Creative Expression"]
        }
    ];

    const container = document.getElementById('services-list');
    if (!container) return;

    container.innerHTML = programs.map(program => `
        <div class="col-lg-4 col-md-6 animate-on-scroll">
            <div class="card service-card h-100 shadow-sm">
                <img src="img/service-${program.category}.jpg" class="card-img-top" alt="${program.title}" style="height: 200px; object-fit: cover;" onerror="this.src='img/logo.png'">
                <div class="card-body">
                    <h5 class="card-title">${program.title}</h5>
                    <p class="card-text">${program.description}</p>
                    <div class="d-flex justify-content-start align-items-center mb-3">
                        <span class="badge bg-secondary">${program.category.charAt(0).toUpperCase() + program.category.slice(1)}</span>
                    </div>
                    <div class="d-grid gap-2">
                        <button class="btn btn-outline-primary" onclick="showServiceDetail(${program.id})">Learn More</button>
                        <a href="contact.html" class="btn btn-primary">Contact Us</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Store programs data globally for detail view
    window.servicesData = programs;
}

// Service selection for booking form
function selectService(serviceType) {
    const serviceSelect = document.getElementById('service_type');
    const bookingModal = document.getElementById('bookingModal');

    if (serviceSelect && bookingModal) {
        // Map service types to form values
        const serviceMapping = {
            'baptism': 'baptism',
            'dedication': 'baby-dedication',
            'wedding': 'wedding',
            'funeral': 'funeral'
        };

        serviceSelect.value = serviceMapping[serviceType] || serviceType;

        // Show booking modal
        const modal = new bootstrap.Modal(bookingModal);
        modal.show();
    }
}

// Show program detail
function showServiceDetail(programId) {
    const service = window.servicesData.find(s => s.id === programId);
    if (!service) {
        console.log('Program not found for ID:', programId);
        return;
    }

    // Hide services list and show detail section
    document.getElementById('services-list').style.display = 'none';
    document.getElementById('service-detail-section').style.display = 'block';

    // Scroll to top of detail section
    document.getElementById('service-detail-section').scrollIntoView({ behavior: 'smooth' });

    // Generate detail content with modern layout structure
    const detailContent = document.getElementById('service-detail-content');
    detailContent.innerHTML = `
        <!-- Navigation Bar -->
        <div class="service-nav-bar mb-5">
            <div class="container-fluid">
                <div class="row align-items-center">
                    <div class="col text-center">
                        <h4 class="mb-0 fw-bold">${service.title}</h4>
                    </div>
                    <div class="col-auto">
                        <!-- Book Now button removed from nav bar -->
                    </div>
                </div>
            </div>
        </div>

        <!-- Hero Section -->
        <div class="service-hero mb-5" style="background: linear-gradient(135deg, ${getServiceColor(service.category)}15, ${getServiceColor(service.category, true)}15);">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6">
                        <div class="hero-content">
                            <div class="service-badge mb-3">
                                <span class="badge fs-6 px-3 py-2" style="background-color: ${getServiceColor(service.category)}; color: white;">
                                    ${service.category.charAt(0).toUpperCase() + service.category.slice(1)} Service
                                </span>
                            </div>
                            <h1 class="display-5 fw-bold mb-3">${service.title}</h1>
                            <p class="lead mb-4">${service.description}</p>
                            <div class="service-stats">
                                <div class="row g-3">
                                    <div class="col-auto">
                                        <div class="stat-item">
                                            <i class="fas fa-clock text-muted me-2"></i>
                                            <span>${service.duration}</span>
                                        </div>
                                    </div>
                                    <div class="col-auto">
                                        <div class="stat-item">
                                            <i class="fas fa-users text-muted me-2"></i>
                                            <span>${service.attendance || service.groupSize || 'All welcome'}</span>
                                        </div>
                                    </div>
                                    <div class="col-auto">
                                        <div class="stat-item">
                                            <i class="fas fa-map-marker-alt text-muted me-2"></i>
                                            <span>Mengo, Kampala</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="hero-visual text-center">
                            <div class="service-icon-hero">
                                <i class="fas ${getServiceIcon(service.category)} fa-6x" style="color: ${getServiceColor(service.category)};"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="container">
            <!-- Description Section -->
            <div class="row mb-5">
                <div class="col-12">
                    <div class="content-section">
                        <h2 class="section-title">About This Service</h2>
                        <p class="service-description">${service.fullDescription}</p>
                    </div>
                </div>
            </div>

            <!-- Features Section -->
            <div class="row mb-5">
                <div class="col-12">
                    <div class="content-section">
                        <h2 class="section-title">What We Offer</h2>
                        <div class="features-grid">
                            ${service.features.map((feature, index) => `
                                <div class="feature-card">
                                    <div class="feature-icon">
                                        <i class="fas ${getFeatureIcon(index)}" style="color: ${getServiceColor(service.category)};"></i>
                                    </div>
                                    <h6 class="feature-title">${feature}</h6>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            ${service.themes ? `
            <!-- Themes Section -->
            <div class="row mb-5">
                <div class="col-12">
                    <div class="content-section">
                        <h2 class="section-title">Popular Themes</h2>
                        <div class="themes-grid">
                            ${service.themes.map(theme => `
                                <div class="theme-card">
                                    <div class="theme-icon">
                                        <i class="fas fa-star" style="color: ${getServiceColor(service.category)};"></i>
                                    </div>
                                    <h6 class="theme-title">${theme}</h6>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
            ` : ''}

            <!-- CTA Section -->
            <div class="row">
                <div class="col-12">
                    <div class="cta-section">
                        <h2 class="cta-title">Join Us in Worship</h2>
                        <p class="cta-description">Contact us to learn more about participating in this sacred service or to arrange a special ceremony.</p>
                        <div class="cta-buttons">
                            <a href="contact.html" class="btn btn-primary btn-lg me-3">
                                <i class="fas fa-envelope me-2"></i>Contact Us
                            </a>
                            <a href="about.html" class="btn btn-outline-primary btn-lg">
                                <i class="fas fa-info-circle me-2"></i>Learn About Our Church
                            </a>
                            <button class="btn btn-outline-secondary btn-lg ms-3" onclick="hideServiceDetail()">
                                <i class="fas fa-arrow-left me-2"></i>Back to Programs
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Hide service detail and show services list
function hideServiceDetail() {
    document.getElementById('service-detail-section').style.display = 'none';
    document.getElementById('services-list').style.display = '';

    // Scroll back to services list
    document.getElementById('services-list').scrollIntoView({ behavior: 'smooth' });
}

// Get color for program category
function getServiceColor(category, secondary = false) {
    const colors = {
        worship: secondary ? '#ffe66d' : '#ff6b9d',
        wedding: secondary ? '#f8bbd9' : '#e91e63',
        baptism: secondary ? '#CDDC39' : '#FF9800',
        funeral: secondary ? '#ffe66d' : '#9C27B0',
        prayer: secondary ? '#CDDC39' : '#00BCD4',
        bible: secondary ? '#8BC34A' : '#4CAF50'
    };
    return colors[category] || '#ff6b9d';
}

// Get icon for program category
function getServiceIcon(category) {
    const icons = {
        worship: 'fa-church',
        wedding: 'fa-heart',
        baptism: 'fa-water',
        funeral: 'fa-cross',
        prayer: 'fa-pray',
        bible: 'fa-book-open'
    };
    return icons[category] || 'fa-church';
}

// Get icon for feature
function getFeatureIcon(index) {
    const icons = [
        'fa-check-circle',
        'fa-star',
        'fa-heart',
        'fa-lightbulb',
        'fa-users',
        'fa-clock',
        'fa-shield-alt',
        'fa-smile',
        'fa-magic',
        'fa-award',
        'fa-gift',
        'fa-handshake'
    ];
    return icons[index % icons.length];
}

// Load ministry cards for ministries page
function loadMinistryCards() {
    const ministries = [
        {
            id: 1,
            title: "Children's Ministry",
            description: "Nurturing young hearts with God's love through Sunday school, activities, and special programs designed for children ages 4-12.",
            category: "children",
            icon: "fa-child",
            color: "primary",
            image: "img/service-school.jpg",
            meetingTime: "Sundays 10:00 AM",
            leader: "Pastor Sarah Johnson",
            contact: "+256 750 691 819"
        },
        {
            id: 2,
            title: "Youth Ministry",
            description: "Empowering young people to discover their purpose and grow in their relationship with Christ through weekly meetings and events.",
            category: "youth",
            icon: "fa-users",
            color: "success",
            image: "img/gallery-2.jpg",
            meetingTime: "Fridays 6:00 PM",
            leader: "Pastor Michael Davis",
            contact: "+256 701 234 568"
        },
        {
            id: 3,
            title: "Outreach Ministry",
            description: "Reaching out to our community with compassion, support, and the message of hope through various outreach programs and initiatives.",
            category: "outreach",
            icon: "fa-hand-holding-heart",
            color: "warning",
            image: "img/gallery-1.jpg",
            meetingTime: "Saturdays 8:00 AM",
            leader: "Pastor Grace Wilson",
            contact: "+256 701 234 569"
        },
        {
            id: 4,
            title: "Worship Ministry",
            description: "Leading worship through music, choir, and creative expressions of praise to exalt Jesus and build our faith community.",
            category: "worship",
            icon: "fa-music",
            color: "info",
            image: "img/service-cultural.jpg",
            meetingTime: "Wednesdays 7:00 PM",
            leader: "Minister David Brown",
            contact: "+256 701 234 570"
        },
        {
            id: 5,
            title: "Prayer Ministry",
            description: "Dedicated to intercessory prayer and spiritual support for our congregation and community through organized prayer meetings.",
            category: "prayer",
            icon: "fa-pray",
            color: "secondary",
            image: "img/service-inclusive.jpg",
            meetingTime: "Wednesdays 7:00 PM",
            leader: "Pastor Mary Thompson",
            contact: "+256 701 234 571"
        },
        {
            id: 6,
            title: "Fellowship Ministry",
            description: "Building community through fellowship events, small groups, and social activities that strengthen relationships and faith.",
            category: "fellowship",
            icon: "fa-hands-helping",
            color: "danger",
            image: "img/gallery-4.jpg",
            meetingTime: "Various times",
            leader: "Pastor James Wilson",
            contact: "+256 701 234 572"
        }
    ];

    const container = document.getElementById('ministry-cards');
    if (!container) return;

    container.innerHTML = ministries.map(ministry => `
        <div class="col-lg-4 col-md-6">
            <div class="ministry-card" onclick="showMinistryDetail(${ministry.id})" style="cursor: pointer;">
                <img src="${ministry.image}" class="card-img-top" alt="${ministry.title}" onerror="this.src='img/logo.png'">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-2">
                        <div class="ministry-icon bg-${ministry.color} text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px;">
                            <i class="fas ${ministry.icon}"></i>
                        </div>
                        <div>
                            <h5 class="card-title mb-0">${ministry.title}</h5>
                            <small class="text-muted">${ministry.category.charAt(0).toUpperCase() + ministry.category.slice(1)} Ministry</small>
                        </div>
                    </div>
                    <p class="card-text">${ministry.description}</p>
                    <div class="ministry-details">
                        <small class="text-muted d-block"><i class="fas fa-clock me-1"></i>${ministry.meetingTime}</small>
                        <small class="text-muted d-block"><i class="fas fa-user me-1"></i>${ministry.leader}</small>
                    </div>
                    <div class="mt-3">
                        <span class="btn btn-primary btn-sm me-2">
                            <i class="fas fa-info-circle me-1"></i>Learn More
                        </span>
                        <span class="btn btn-outline-primary btn-sm">
                            <i class="fas fa-user-plus me-1"></i>Join Now
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Store ministries data globally for detail view
    window.ministriesData = ministries;
}

// Show ministry detail modal
function showMinistryDetail(ministryId) {
    const ministry = window.ministriesData.find(m => m.id === ministryId);
    if (!ministry) return;

    // Create modal HTML
    const modalHTML = `
        <div class="modal fade" id="ministryModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-${ministry.color} text-white">
                        <div class="d-flex align-items-center">
                            <div class="ministry-icon bg-white text-${ministry.color} rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
                                <i class="fas ${ministry.icon}"></i>
                            </div>
                            <div>
                                <h5 class="modal-title mb-0">${ministry.title}</h5>
                                <small class="text-white-50">${ministry.category.charAt(0).toUpperCase() + ministry.category.slice(1)} Ministry</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-6">
                                <img src="${ministry.image}" class="img-fluid rounded mb-3" alt="${ministry.title}" onerror="this.src='img/logo.png'">
                            </div>
                            <div class="col-md-6">
                                <h6 class="text-muted mb-3">About This Ministry</h6>
                                <p class="mb-4">${ministry.description}</p>

                                <div class="ministry-info">
                                    <div class="info-item mb-3">
                                        <i class="fas fa-clock text-primary me-2"></i>
                                        <strong>Meeting Time:</strong> ${ministry.meetingTime}
                                    </div>
                                    <div class="info-item mb-3">
                                        <i class="fas fa-user text-success me-2"></i>
                                        <strong>Ministry Leader:</strong> ${ministry.leader}
                                    </div>
                                    <div class="info-item mb-3">
                                        <i class="fas fa-phone text-warning me-2"></i>
                                        <strong>Contact:</strong> ${ministry.contact}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="ministry-actions mt-4 text-center">
                            <button class="btn btn-primary btn-lg me-3" onclick="joinMinistry(${ministry.id})">
                                <i class="fas fa-user-plus me-2"></i>Join This Ministry
                            </button>
                            <a href="#contact-form" class="btn btn-outline-primary btn-lg" data-bs-dismiss="modal">
                                <i class="fas fa-envelope me-2"></i>Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal if present
    const existingModal = document.getElementById('ministryModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('ministryModal'));
    modal.show();
}

// Handle ministry join action
function joinMinistry(ministryId) {
    const ministry = window.ministriesData.find(m => m.id === ministryId);
    if (ministry) {
        // Pre-fill the contact form with ministry selection
        const ministrySelect = document.getElementById('contact-ministry');
        if (ministrySelect) {
            ministrySelect.value = ministry.category;
        }

        // Close modal and scroll to form
        const modal = bootstrap.Modal.getInstance(document.getElementById('ministryModal'));
        modal.hide();

        // Scroll to contact form
        document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle inquiry form submission
function handleInquirySubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    // Show success message (in a real application, this would send to server)
    alert(`Thank you for your interest in our ${data.contact_ministry ? data.contact_ministry.charAt(0).toUpperCase() + data.contact_ministry.slice(1) : 'church'} ministry! Our ministry leader will contact you soon at ${data.contact_email}.`);

    // Reset form
    event.target.reset();
}