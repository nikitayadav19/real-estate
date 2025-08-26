// Authentication state management
let isLoggedIn = false;
let currentUser = null;

// DOM elements
const authSection = document.getElementById('authSection');
const authLink = document.getElementById('authLink');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeSearch();
  initializePropertyCards();
  initializeLocationCards();
  initializeServiceCards();
  initializeBlogCards();
  initializeNewsletterForm();
  checkAuthState();
});

// Navigation functionality
function initializeNavigation() {
  // Mobile menu toggle (if needed)
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Handle navigation based on link text
      const linkText = this.textContent.trim();
      handleNavigation(linkText);
    });
  });
}

// Handle navigation
function handleNavigation(page) {
  console.log(`Navigating to: ${page}`);
  // Add your navigation logic here
  // For example, you could use hash routing or call different functions
}

// Search functionality
function initializeSearch() {
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const searchBtn = document.querySelector('.search-btn');
  
  // Toggle between Rent/Buy
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      toggleBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const searchType = this.dataset.type;
      console.log(`Search type changed to: ${searchType}`);
    });
  });
  
  // Search button functionality
  searchBtn.addEventListener('click', function() {
    const location = document.getElementById('location').value;
    const propertyType = document.getElementById('propertyType').value;
    const priceRange = document.getElementById('priceRange').value;
    const searchType = document.querySelector('.toggle-btn.active').dataset.type;
    
    performSearch({
      type: searchType,
      location: location,
      propertyType: propertyType,
      priceRange: priceRange
    });
  });
}

// Perform search
function performSearch(searchParams) {
  console.log('Performing search with params:', searchParams);
  
  // Show loading state
  const searchBtn = document.querySelector('.search-btn');
  const originalText = searchBtn.innerHTML;
  searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
  
  // Simulate API call
  setTimeout(() => {
    searchBtn.innerHTML = originalText;
    
    // Here you would typically redirect to search results page
    // or update the current page with search results
    alert(`Searching for ${searchParams.type} properties in ${searchParams.location || 'all locations'}`);
  }, 1500);
}

// Property cards functionality
function initializePropertyCards() {
  const propertyCards = document.querySelectorAll('.property-card');
  const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
  
  // Add click handlers to property cards
  propertyCards.forEach(card => {
    card.addEventListener('click', function(e) {
      if (!e.target.classList.contains('view-details-btn')) {
        const propertyTitle = this.querySelector('h3').textContent;
        console.log(`Property card clicked: ${propertyTitle}`);
        // Add property to recently visited
        addToRecentlyVisited(this);
      }
    });
  });
  
  // View details button functionality
  viewDetailsBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const propertyCard = this.closest('.property-card');
      const propertyTitle = propertyCard.querySelector('h3').textContent;
      const propertyLocation = propertyCard.querySelector('.property-location').textContent;
      
      viewPropertyDetails({
        title: propertyTitle,
        location: propertyLocation
      });
    });
  });
}

// View property details
function viewPropertyDetails(property) {
  console.log('Viewing property details:', property);
  // Here you would typically navigate to a detailed property page
  alert(`Viewing details for: ${property.title} at ${property.location}`);
}

// Add to recently visited
function addToRecentlyVisited(propertyCard) {
  const recentlyVisited = JSON.parse(localStorage.getItem('recentlyVisited') || '[]');
  
  const property = {
    title: propertyCard.querySelector('h3').textContent,
    location: propertyCard.querySelector('.property-location').textContent,
    image: propertyCard.querySelector('img').src,
    timestamp: Date.now()
  };
  
  // Remove if already exists
  const existingIndex = recentlyVisited.findIndex(p => p.title === property.title);
  if (existingIndex > -1) {
    recentlyVisited.splice(existingIndex, 1);
  }
  
  // Add to beginning
  recentlyVisited.unshift(property);
  
  // Keep only last 10
  if (recentlyVisited.length > 10) {
    recentlyVisited.splice(10);
  }
  
  localStorage.setItem('recentlyVisited', JSON.stringify(recentlyVisited));
  updateRecentlyVisitedSection();
}

// Update recently visited section
function updateRecentlyVisitedSection() {
  const recentlyVisited = JSON.parse(localStorage.getItem('recentlyVisited') || '[]');
  const carousel = document.querySelector('.visited-carousel');
  
  if (recentlyVisited.length === 0) {
    carousel.innerHTML = '<p>No recently visited properties</p>';
    return;
  }
  
  carousel.innerHTML = recentlyVisited.slice(0, 3).map(property => `
    <div class="visited-card" onclick="viewPropertyDetails({title: '${property.title}', location: '${property.location}'})">
      <img src="${property.image}" alt="Property">
      <h4>${property.title}</h4>
      <p>${property.location}</p>
    </div>
  `).join('');
}

// Location cards functionality
function initializeLocationCards() {
  const locationCards = document.querySelectorAll('.location-card');
  
  locationCards.forEach(card => {
    card.addEventListener('click', function() {
      const location = this.dataset.location;
      searchByLocation(location);
    });
  });
}

// Search by location
function searchByLocation(location) {
  console.log(`Searching properties in: ${location}`);
  // Update search form and perform search
  document.getElementById('location').value = location;
  performSearch({ location: location, type: 'rent' });
}

// Service cards functionality
function initializeServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('click', function() {
      const serviceName = this.querySelector('h3').textContent;
      openServicePage(serviceName);
    });
  });
}

// Open service page
function openServicePage(serviceName) {
  console.log(`Opening service page for: ${serviceName}`);
  alert(`${serviceName} service page would open here`);
}

// Blog cards functionality
function initializeBlogCards() {
  const readMoreBtns = document.querySelectorAll('.read-more-btn');
  
  readMoreBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const blogCard = this.closest('.blog-card');
      const blogTitle = blogCard.querySelector('h3').textContent;
      openBlogPost(blogTitle);
    });
  });
}

// Open blog post
function openBlogPost(title) {
  console.log(`Opening blog post: ${title}`);
  alert(`Blog post "${title}" would open here`);
}

// Newsletter form functionality
function initializeNewsletterForm() {
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    const submitBtn = newsletterForm.querySelector('button');
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    
    submitBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const email = emailInput.value.trim();
      
      if (validateEmail(email)) {
        subscribeToNewsletter(email);
      } else {
        alert('Please enter a valid email address');
      }
    });
  }
}

// Validate email
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Subscribe to newsletter
function subscribeToNewsletter(email) {
  console.log(`Subscribing email: ${email}`);
  
  // Show loading state
  const submitBtn = document.querySelector('.newsletter-form button');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Subscribing...';
  submitBtn.disabled = true;
  
  // Simulate API call
  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    document.querySelector('.newsletter-form input').value = '';
    alert('Successfully subscribed to newsletter!');
  }, 1500);
}

// Authentication functionality
function checkAuthState() {
  // Check if user is logged in (from localStorage or session)
  const userData = localStorage.getItem('userData');
  
  if (userData) {
    currentUser = JSON.parse(userData);
    isLoggedIn = true;
    updateAuthUI();
  }
}

// Update authentication UI
function updateAuthUI() {
  if (isLoggedIn && currentUser) {
    // Replace login link with user profile
    authSection.innerHTML = `
      <div class="user-profile" onclick="toggleUserMenu()">
        <i class="fas fa-user"></i>
      </div>
    `;
  } else {
    // Show login link
    authSection.innerHTML = `
      <a href="#" class="auth-link" id="authLink" onclick="showLoginModal()">Signup / Login</a>
    `;
  }
}

// Show login modal
function showLoginModal() {
  // This would typically open a modal or redirect to login page
  const email = prompt('Enter your email:');
  const password = prompt('Enter your password:');
  
  if (email && password) {
    login(email, password);
  }
}

// Login function
function login(email, password) {
  // Simulate login API call
  console.log(`Logging in user: ${email}`);
  
  // For demo purposes, accept any email/password
  currentUser = {
    email: email,
    name: email.split('@')[0],
    id: Date.now()
  };
  
  isLoggedIn = true;
  localStorage.setItem('userData', JSON.stringify(currentUser));
  updateAuthUI();
  
  alert(`Welcome back, ${currentUser.name}!`);
}

// Toggle user menu
function toggleUserMenu() {
  const userMenu = document.createElement('div');
  userMenu.className = 'user-menu';
  userMenu.innerHTML = `
    <div class="user-menu-content">
      <p>Welcome, ${currentUser.name}</p>
      <button onclick="logout()">Logout</button>
    </div>
  `;
  
  // Remove existing menu if present
  const existingMenu = document.querySelector('.user-menu');
  if (existingMenu) {
    existingMenu.remove();
    return;
  }
  
  // Add menu to page
  document.body.appendChild(userMenu);
  
  // Position menu
  const profileIcon = document.querySelector('.user-profile');
  const rect = profileIcon.getBoundingClientRect();
  userMenu.style.position = 'fixed';
  userMenu.style.top = rect.bottom + 10 + 'px';
  userMenu.style.right = '20px';
  userMenu.style.background = 'white';
  userMenu.style.border = '1px solid #ddd';
  userMenu.style.borderRadius = '8px';
  userMenu.style.padding = '15px';
  userMenu.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
  userMenu.style.zIndex = '1001';
  
  // Close menu when clicking outside
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!userMenu.contains(e.target) && !profileIcon.contains(e.target)) {
        userMenu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 100);
}

// Logout function
function logout() {
  isLoggedIn = false;
  currentUser = null;
  localStorage.removeItem('userData');
  updateAuthUI();
  
  // Remove user menu
  const userMenu = document.querySelector('.user-menu');
  if (userMenu) {
    userMenu.remove();
  }
  
  alert('You have been logged out successfully');
}

// Add listing functionality
document.querySelector('.add-listing-btn').addEventListener('click', function(e) {
  e.preventDefault();
  
  if (!isLoggedIn) {
    alert('Please login to add a listing');
    showLoginModal();
    return;
  }
  
  // Redirect to add listing page
  console.log('Opening add listing page');
  alert('Add listing page would open here');
});

// CTA button functionality
document.querySelector('.cta-btn').addEventListener('click', function() {
  if (!isLoggedIn) {
    alert('Please login to add a listing');
    showLoginModal();
    return;
  }
  
  console.log('Opening add listing page from CTA');
  alert('Add listing page would open here');
});

// Property type boxes functionality
document.querySelectorAll('.type-box').forEach(box => {
  box.addEventListener('click', function() {
    const propertyType = this.querySelector('h3').textContent.toLowerCase();
    searchByPropertyType(propertyType);
  });
});

// Search by property type
function searchByPropertyType(type) {
  console.log(`Searching for ${type} properties`);
  
  // Map display names to form values
  const typeMapping = {
    'residential': 'residential',
    'commercial': 'commercial',
    'studio apartment': 'studio',
    'plot / land': 'plot',
    'villas': 'residential'
  };
  
  const formValue = typeMapping[type] || type;
  document.getElementById('propertyType').value = formValue;
  performSearch({ propertyType: formValue, type: 'rent' });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize recently visited on page load
updateRecentlyVisitedSection();

// Add some sample data to recently visited for demo
if (!localStorage.getItem('recentlyVisited')) {
  const sampleData = [
    {
      title: '₹75 Lakh',
      location: 'Sector 68, Mohali',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=250&h=150&fit=crop',
      timestamp: Date.now() - 86400000
    },
    {
      title: '₹1.1 Crore',
      location: 'Sector 15, Chandigarh',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=250&h=150&fit=crop',
      timestamp: Date.now() - 172800000
    }
  ];
  
  localStorage.setItem('recentlyVisited', JSON.stringify(sampleData));
  updateRecentlyVisitedSection();
}
