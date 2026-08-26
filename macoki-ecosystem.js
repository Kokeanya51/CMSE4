/**
 * MACOKI Digital Ecosystem - Main JavaScript File
 * Production-ready script with dark mode, mobile menu, form validation,
 * scroll animations, and accessibility features.
 * 
 * Features:
 * - Dark mode toggle with localStorage persistence
 * - Mobile hamburger menu with smooth collapse/expand
 * - Client-side form validation for all contact forms
 * - Scroll-triggered animations using IntersectionObserver
 * - Smooth scroll-to-top button
 * - Geolocation sharing for emergency services
 * - Audio pronunciation for alphabet learning
 * - Comprehensive console logging for debugging
 * 
 * No external dependencies - pure vanilla JavaScript.
 */

// ========================================
// DARK MODE TOGGLE
// ========================================

/**
 * Initialize dark mode from localStorage and set up toggle button.
 * Dark mode preference persists across page reloads.
 */
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  // Apply saved preference on page load
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark-mode');
    darkModeToggle.textContent = '🌙';
  }
  
  console.log('Dark mode initialized. Current mode:', isDarkMode ? 'dark' : 'light');
  
  // Toggle dark mode on button click
  darkModeToggle.addEventListener('click', function() {
    const isCurrentlyDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isCurrentlyDark);
    darkModeToggle.textContent = isCurrentlyDark ? '☀️' : '🌙';
    console.log('Dark mode toggled to:', isCurrentlyDark ? 'on' : 'off');
  });
}

// ========================================
// MOBILE HAMBURGER MENU
// ========================================

/**
 * Set up mobile menu toggle and close behavior.
 * Menu collapses on small screens and expands when hamburger is clicked.
 * Menu closes automatically when a nav item is selected.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navBoard = document.getElementById('navBoard');
  const tiles = document.querySelectorAll('.tile');
  
  console.log('Mobile menu initialized');
  
  // Toggle menu on hamburger click
  menuToggle.addEventListener('click', function() {
    const isHidden = navBoard.classList.toggle('mobile-hidden');
    menuToggle.setAttribute('aria-expanded', !isHidden);
    console.log('Menu toggled:', isHidden ? 'closed' : 'open');
  });
  
  // Close menu when a tile is selected
  tiles.forEach(function(tile) {
    tile.addEventListener('click', function() {
      navBoard.classList.add('mobile-hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
      console.log('Menu closed after tile selection:', tile.getAttribute('data-target'));
    });
  });
}

// ========================================
// NAVIGATION & VIEW SWITCHING
// ========================================

/**
 * Set up click handlers for all navigation tiles.
 * Handles active state, view visibility, and scrolling to top.
 */
function initNavigation() {
  const tiles = document.querySelectorAll('.tile');
  
  console.log('Navigation initialized with', tiles.length, 'tiles');
  
  tiles.forEach(function(tile) {
    tile.addEventListener('click', function() {
      const target = tile.getAttribute('data-target');
      
      // Remove active class from all tiles
      document.querySelectorAll('.tile').forEach(function(t) {
        t.classList.remove('is-active');
      });
      
      // Add active class to clicked tile
      tile.classList.add('is-active');
      
      // Hide all views
      document.querySelectorAll('.view').forEach(function(view) {
        view.classList.add('hidden');
      });
      
      // Show target view
      const targetView = document.getElementById(target);
      if (targetView) {
        targetView.classList.remove('hidden');
      }
      
      // Smooth scroll to top
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      console.log('Navigation switched to view:', target);
    });
  });
}

// ========================================
// SCROLL ANIMATIONS WITH INTERSECTION OBSERVER
// ========================================

/**
 * Set up intersection observer to trigger fade-in and slide-up animations
 * when panels come into view while scrolling.
 * Uses CSS transitions for smooth animations.
 */
function initScrollAnimations() {
  const panels = document.querySelectorAll('.panel');
  
  console.log('Scroll animations initialized for', panels.length, 'panels');
  
  // Create intersection observer with options
  const observerOptions = {
    threshold: 0.1,  // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px'  // Trigger slightly before element reaches viewport
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        // Add visible class to trigger animation
        entry.target.classList.add('visible');
        console.log('Panel animation triggered:', entry.target.querySelector('h2').textContent);
        
        // Optional: unobserve element after animation (uncomment if preferred)
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all panels
  panels.forEach(function(panel) {
    observer.observe(panel);
  });
  
  console.log('Intersection Observer ready');
}

// ========================================
// SCROLL-TO-TOP BUTTON
// ========================================

/**
 * Set up scroll-to-top button that appears after scrolling 300px down.
 * Button provides smooth scroll back to top when clicked.
 */
function initScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTop');
  
  console.log('Scroll-to-top button initialized');
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }
  });
  
  // Scroll to top when button clicked
  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    console.log('Scrolled to top');
  });
}

// ========================================
// FORM VALIDATION
// ========================================

/**
 * Utility function to validate email format.
 * Basic regex validation suitable for form UX feedback.
 * 
 * @param {string} email - Email to validate
 * @returns {boolean} - True if email format is valid
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Utility function to validate phone number.
 * Accepts digits, spaces, and common phone formatting characters.
 * 
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if phone format is valid
 */
function isValidPhone(phone) {
  const phoneRegex = /^[\d\s\-\(\)\+]+$/;
  return phone.trim().length >= 10 && phoneRegex.test(phone);
}

/**
 * Validate a single form field and update UI with error state.
 * 
 * @param {HTMLElement} input - Form input element
 * @returns {boolean} - True if field is valid
 */
function validateField(input) {
  const formGroup = input.closest('.form-group');
  let isValid = true;
  let errorMsg = 'This field is required';
  
  // Check if field is empty
  if (!input.value.trim()) {
    isValid = false;
  }
  // Validate email fields
  else if (input.type === 'email' && !isValidEmail(input.value)) {
    isValid = false;
    errorMsg = 'Please enter a valid email address';
  }
  // Validate phone fields
  else if (input.type === 'tel' && !isValidPhone(input.value)) {
    isValid = false;
    errorMsg = 'Please enter a valid phone number';
  }
  
  // Update UI to show/hide error
  if (isValid) {
    formGroup.classList.remove('error');
  } else {
    formGroup.classList.add('error');
  }
  
  return isValid;
}

/**
 * Handle form submission with validation.
 * Validates all required fields before showing success message.
 * 
 * @param {Event} e - Submit event
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const formName = form.id;
  console.log('Form submitted:', formName);
  
  // Get all required inputs
  const requiredInputs = form.querySelectorAll('input[required], textarea[required], select[required]');
  let isFormValid = true;
  
  // Validate each required field
  requiredInputs.forEach(function(input) {
    const isFieldValid = validateField(input);
    if (!isFieldValid) {
      isFormValid = false;
    }
  });
  
  // Show success message if form is valid
  if (isFormValid) {
    const successMsg = form.querySelector('.form-success');
    if (successMsg) {
      successMsg.classList.add('show');
      console.log('Form validation passed. Success message shown:', formName);
    }
    
    // Optional: Reset form after successful submission
    // form.reset();
    // In production, you'd send data to a server here
    
    // Hide success message after 5 seconds
    setTimeout(function() {
      if (successMsg) {
        successMsg.classList.remove('show');
      }
    }, 5000);
  } else {
    console.log('Form validation failed:', formName);
  }
}

/**
 * Initialize all forms on the page.
 * Adds submission handlers and validates on blur.
 */
function initForms() {
  const forms = document.querySelectorAll('form');
  console.log('Forms initialized:', forms.length);
  
  forms.forEach(function(form) {
    // Handle form submission
    form.addEventListener('submit', handleFormSubmit);
    
    // Validate fields on blur
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(function(input) {
      input.addEventListener('blur', function() {
        validateField(this);
      });
      
      // Remove error state as user types/corrects
      input.addEventListener('input', function() {
        const formGroup = this.closest('.form-group');
        if (formGroup.classList.contains('error')) {
          validateField(this);
        }
      });
    });
  });
}

// ========================================
// EMERGENCY LOCATION SHARING
// ========================================

/**
 * Handle geolocation sharing for emergency services.
 * Requests user's current position and provides a Google Maps link.
 * Handles errors gracefully with fallback messaging.
 */
function initLocationSharing() {
  const shareLocBtn = document.getElementById('shareLocBtn');
  if (!shareLocBtn) return;
  
  console.log('Location sharing initialized');
  
  shareLocBtn.addEventListener('click', function() {
    const locResult = document.getElementById('locResult');
    
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      locResult.textContent = 'Location sharing is not supported on this device.';
      console.warn('Geolocation not supported');
      return;
    }
    
    locResult.textContent = 'Getting your location…';
    
    // Request user's position
    navigator.geolocation.getCurrentPosition(
      function(position) {
        // Success: Position obtained
        const lat = position.coords.latitude.toFixed(5);
        const lng = position.coords.longitude.toFixed(5);
        const mapsUrl = 'https://maps.google.com/?q=' + encodeURIComponent(lat + ',' + lng);
        
        locResult.innerHTML = 'Your location: <strong>' + esc(lat) + ', ' + esc(lng) + 
          '</strong> — <a href="' + esc(mapsUrl) + '" target="_blank" rel="noopener">Open in Google Maps</a>. ' +
          'Share this location with the clinic staff or read the coordinates aloud.';
        
        console.log('Location obtained:', lat, lng);
      },
      function(error) {
        // Error: Could not get position
        locResult.textContent = 'Could not get your location. Please describe your location by phone or provide nearby landmarks.';
        console.error('Geolocation error:', error.message);
      }
    );
  });
}

// ========================================
// NURSERY ALPHABET LEARNING
// ========================================

/**
 * Initialize nursery alphabet learning interface.
 * Provides navigation between A–Z with audio pronunciation support.
 * Uses Web Speech API for text-to-speech (graceful fallback if unavailable).
 */
function initNurseryAlphabet() {
  // Alphabet data with letter, emoji, word, and example sentence
  const alphabet = [
    {l:'A',e:'🍎',w:'Apple',x:'A is for Apple. I eat a red apple.'},
    {l:'B',e:'⚽',w:'Ball',x:'B is for Ball. I play with the ball.'},
    {l:'C',e:'🐱',w:'Cat',x:'C is for Cat. The cat says meow.'},
    {l:'D',e:'🐶',w:'Dog',x:'D is for Dog. The dog barks.'},
    {l:'E',e:'🥚',w:'Egg',x:'E is for Egg. I eat egg for breakfast.'},
    {l:'F',e:'🐟',w:'Fish',x:'F is for Fish. The fish swims in water.'},
    {l:'G',e:'🍇',w:'Grapes',x:'G is for Grapes. Grapes are sweet.'},
    {l:'H',e:'🏠',w:'House',x:'H is for House. I live in a house.'},
    {l:'I',e:'🍦',w:'Ice cream',x:'I is for Ice cream. Ice cream is cold.'},
    {l:'J',e:'🍯',w:'Jam',x:'J is for Jam. I put jam on bread.'},
    {l:'K',e:'🔑',w:'Key',x:'K is for Key. The key opens the door.'},
    {l:'L',e:'🦁',w:'Lion',x:'L is for Lion. The lion is strong.'},
    {l:'M',e:'🥭',w:'Mango',x:'M is for Mango. Mango is a fruit.'},
    {l:'N',e:'👃',w:'Nose',x:'N is for Nose. I smell with my nose.'},
    {l:'O',e:'🍊',w:'Orange',x:'O is for Orange. Orange is a fruit.'},
    {l:'P',e:'🐷',w:'Pig',x:'P is for Pig. The pig says oink.'},
    {l:'Q',e:'👸',w:'Queen',x:'Q is for Queen. The queen wears a crown.'},
    {l:'R',e:'🌈',w:'Rainbow',x:'R is for Rainbow. The rainbow has many colours.'},
    {l:'S',e:'☀️',w:'Sun',x:'S is for Sun. The sun gives us light.'},
    {l:'T',e:'🌳',w:'Tree',x:'T is for Tree. The tree gives shade.'},
    {l:'U',e:'☂️',w:'Umbrella',x:'U is for Umbrella. I use it in the rain.'},
    {l:'V',e:'🎻',w:'Violin',x:'V is for Violin. The violin makes music.'},
    {l:'W',e:'🐳',w:'Whale',x:'W is for Whale. The whale lives in the sea.'},
    {l:'X',e:'📦',w:'Box (x-shape)',x:'X is for boX. A box has an x sound at the end.'},
    {l:'Y',e:'🟡',w:'Yellow',x:'Y is for Yellow. The sun is yellow.'},
    {l:'Z',e:'🦓',w:'Zebra',x:'Z is for Zebra. The zebra has stripes.'}
  ];
  
  let currentIndex = 0;
  
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const audioBtn = document.getElementById('audioBtn');
  
  // Only initialize if these elements exist
  if (!prevBtn || !nextBtn || !audioBtn) {
    console.log('Nursery alphabet section not found, skipping initialization');
    return;
  }
  
  console.log('Nursery alphabet initialized with', alphabet.length, 'letters');
  
  /**
   * Update display with current alphabet item.
   */
  function renderAlphabet() {
    const item = alphabet[currentIndex];
    document.getElementById('abcLetter').textContent = item.l;
    document.getElementById('abcEmoji').textContent = item.e;
    document.getElementById('abcWord').textContent = item.w;
    document.getElementById('abcExample').textContent = item.x;
    document.getElementById('abcProgress').textContent = 'Letter ' + (currentIndex + 1) + ' of ' + alphabet.length;
  }
  
  // Previous button: cycle backwards through alphabet
  prevBtn.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + alphabet.length) % alphabet.length;
    renderAlphabet();
    console.log('Alphabet previous clicked, now showing:', alphabet[currentIndex].l);
  });
  
  // Next button: cycle forwards through alphabet
  nextBtn.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % alphabet.length;
    renderAlphabet();
    console.log('Alphabet next clicked, now showing:', alphabet[currentIndex].l);
  });
  
  // Audio button: speak letter, word, and example using Web Speech API
  audioBtn.addEventListener('click', function() {
    const item = alphabet[currentIndex];
    
    // Check if Web Speech API is available
    if ('speechSynthesis' in window) {
      // Create utterance to speak
      const utterance = new SpeechSynthesisUtterance(
        item.l + '. ' + item.w + '. ' + item.x
      );
      
      // Configure speech parameters
      utterance.rate = 0.85;  // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      // Speak the utterance
      speechSynthesis.speak(utterance);
      console.log('Audio pronunciation for letter:', item.l);
    } else {
      console.warn('Web Speech API not supported in this browser');
      alert('Audio pronunciation is not supported in your browser.');
    }
  });
  
  // Initial render
  renderAlphabet();
}

// ========================================
// UTILITY: STRING ESCAPING FOR SECURITY
// ========================================

/**
 * Escape HTML special characters to prevent XSS vulnerabilities.
 * Used when inserting user data or external values into DOM.
 * 
 * @param {string} str - String to escape
 * @returns {string} - Escaped string safe for HTML
 */
function esc(str) {
  return String(str).replace(/[&<>"']/g, function(c) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
}

// ========================================
// INITIALIZATION ON PAGE LOAD
// ========================================

/**
 * Run all initialization functions when DOM is ready.
 * Ensures all interactive features are set up and operational.
 */
document.addEventListener('DOMContentLoaded', function() {
  console.log('=== MACOKI Digital Ecosystem Initializing ===');
  console.log('Viewport width:', window.innerWidth);
  console.log('Device pixel ratio:', window.devicePixelRatio);
  
  // Initialize all features
  initDarkMode();
  initMobileMenu();
  initNavigation();
  initScrollAnimations();
  initScrollToTop();
  initForms();
  initLocationSharing();
  initNurseryAlphabet();
  
  console.log('=== Initialization Complete ===');
});

/**
 * Log when page is fully loaded (images, styles, etc.)
 */
window.addEventListener('load', function() {
  console.log('Page fully loaded');
});

/**
 * Handle window resize events for responsive behavior
 */
window.addEventListener('resize', function() {
  console.log('Window resized to:', window.innerWidth, 'x', window.innerHeight);
});
