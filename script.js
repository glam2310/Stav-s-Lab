// Scroll to section by ID
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({behavior: 'smooth'});
}

// Contact form submission
document.getElementById('contact-form').onsubmit = function(evt) {
  evt.preventDefault();
  const email = document.getElementById('email').value;
  const msg = document.getElementById('message').value;
  
  // Update your email here
  window.location.href = `mailto:YOUR_EMAIL_HERE?subject=Website Contact&body=From: ${email}\n${msg}`;
  document.getElementById('form-status').innerText = '✅ Message sent!';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
  
  setTimeout(() => {
    document.getElementById('form-status').innerText = '';
  }, 3000);
};

// Create background sparkles
function createSparkle() {
  const container = document.getElementById('sparks-container');
  if (!container) {
    console.error('sparks-container not found');
    return;
  }
  
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  
  // Random size
  const size = Math.random();
  if (size < 0.25) {
    sparkle.classList.add('large');
  } else if (size < 0.6) {
    sparkle.classList.add('medium');
  }
  
  // Random starting position at bottom of screen
  sparkle.style.left = Math.random() * 100 + '%';
  sparkle.style.top = '100%';
  sparkle.style.bottom = 'auto';
  
  // Random speed - slower
  const duration = 12 + Math.random() * 8; // 12-20 seconds
  sparkle.style.animationDuration = duration + 's';
  
  // Random delay
  sparkle.style.animationDelay = Math.random() * 1 + 's';
  
  container.appendChild(sparkle);
  
  // Remove sparkle after animation ends
  setTimeout(() => {
    if (sparkle.parentNode) {
      sparkle.parentNode.removeChild(sparkle);
    }
  }, (duration + 1) * 1000);
}

// Create sparkles continuously
function startSparkles() {
  // Create sparkle every 2 seconds (fewer sparkles)
  const sparkleInterval = setInterval(() => {
    if (Math.random() > 0.3) { // 70% probability - even fewer sparkles
      createSparkle();
    }
  }, 2000);
  
  // Create initial sparkles immediately - just a few
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createSparkle();
    }, i * 1500);
  }
  
  // Save interval in case we need to stop it
  window.sparkleInterval = sparkleInterval;
}

// Start sparkles when page loads
document.addEventListener('DOMContentLoaded', () => {
  console.log('Starting sparkles animation...');
  startSparkles();
});

// Also if page is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('Starting sparkles animation...');
    startSparkles();
  });
} else {
  console.log('Starting sparkles animation (page already loaded)...');
  startSparkles();
}
