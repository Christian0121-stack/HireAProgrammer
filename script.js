// =============================================
// PROJECT DATA
// =============================================
// To add a new project, insert an entry into projectData below.
//
// Required fields:
//   title          - Project name
//   category       - 'web' | 'desktop' | 'mobile' | 'computer-vision' | 'augmented-reality' | 'iot-projects'
//   video          - YouTube embed URL (string) or null
//   pictures       - Image path/URL or null (falls back to category default)
//   description    - Short card description
//   fullDescription - Detailed modal description
//   purpose        - What the project aims to achieve
//   problem        - Problem it solves
//   solution       - How it was solved
//   technologies   - Array of technology names

const projectData = {

  // ---- WEB PROJECTS ----

  'web-EyeQue': {
    title: 'Eye Que',
    category: 'web',
    video: null,
    pictures: 'PROJECT IMAGE/W-Eye Que.png',
    description: 'A barcode scanner tool that checks how efficiently a staff member has assembled a product.',
    fullDescription: 'Eye Que is a productivity-tracking tool designed to evaluate the assembly performance of staff members. After a staff finishes building an item (like a toy car), they scan the product\'s assigned barcode. The system then assesses the build time, quality checklist, and required standards to determine whether the assembly was efficient or not efficient. It can be used in training, quality control, or performance review.',
    purpose: 'To evaluate staff assembly performance objectively and consistently using barcode-based tracking.',
    problem: 'Manual evaluations of staff work are time-consuming, subjective, and inconsistent. It\'s hard to track who built what, and how well or quickly they did it.',
    solution: 'Eye Que uses barcode scanning to identify the product and cross-check recorded build metrics. It gives instant feedback on whether the build met efficiency standards, helping managers track progress and workers improve performance.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Barcode Scanner', 'QR Code']
  },

  'web-FileMagementSystem': {
    title: 'BSBA HRM 2025',
    category: 'web',
    video: 'https://www.youtube.com/embed/-wsabWCormg?si=-ShjzIRMJTGjknle',
    pictures: 'PROJECT IMAGE/W-BSBAHRM.png',
    description: 'A file management platform built for BSBA HRM 2025 students to upload, organize, and access PDFs and videos — turning paper-based documents into digital format.',
    fullDescription: 'This system modernizes academic file storage by allowing students and faculty to upload and manage educational resources, such as PDFs and videos. It aims to replace paper submissions and physical storage with a more accessible, digital environment. The system supports learning continuity, record keeping, and resource sharing.',
    purpose: 'Provide a centralized digital platform for students and faculty to manage academic files efficiently.',
    problem: 'Uploading large video files traditionally causes web hosting storage to fill up quickly, leading to system slowdowns, increased costs, or upload restrictions.',
    solution: 'Discovered and implemented a smart workaround that bypasses traditional storage limitations — allowing video uploads of over 1 terabyte without maxing out server space using Google Drive API integration.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Google Drive API']
  },

  'web-PMS': {
    title: 'PMS Scheduling System',
    category: 'web',
    video: 'https://www.youtube.com/embed/aG1h8FWnp10?si=swXCyjNvQ2xd6iG8',
    pictures: 'PROJECT IMAGE/W-PMS Scheduling System.png',
    description: 'Smart reminders for PMS (Preventive Maintenance Schedule) by mileage or by month.',
    fullDescription: 'Smart reminders for your car\'s Preventive Maintenance Schedule (PMS) — whether it\'s based on mileage or months of use, get automatic alerts so you never miss a service again.',
    purpose: 'To automatically notify employees or admins when a car or truck is due for Preventive Maintenance (PMS).',
    problem: 'PMS schedules are usually tracked manually, leading to missed or delayed maintenance. Tracking both mileage and time simultaneously is difficult without a system.',
    solution: 'The system tracks both mileage and time. If the odometer reaches the set mileage, the admin is notified. If the time interval is nearing, a reminder is sent even without reaching mileage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
  },

  'web-SPINNING WHEEL': {
    title: 'Spinning Wheel',
    category: 'web',
    video: 'https://www.youtube.com/embed/lKAOrDFyn2o?si=GWxX7b3Q1g1nrdGp',
    pictures: 'PROJECT IMAGE/W-SpinningWheel.png',
    description: 'A customizable spinning wheel system that allows selecting multiple winners in a single spin.',
    fullDescription: 'Unlike traditional spinning wheels where only one winner is selected per spin, this spinning wheel is designed to allow up to 100 winners in a single spin — as long as the number of participants is greater than the number of winners. It\'s built for large-scale raffles or giveaways, improving efficiency and excitement during events with many attendees.',
    purpose: 'To enable fair, efficient, and scalable winner selection for large group raffles or promotions.',
    problem: 'Most spinning wheel systems only allow one winner per spin or a fixed set of winners, making them inefficient for events with many prizes.',
    solution: 'A dynamic spinning wheel that supports multiple winners per spin, scalable to hundreds of participants, ensuring smoother and faster prize draws.',
    technologies: ['HTML', 'CSS', 'JavaScript']
  },

  // ---- DESKTOP PROJECTS ----

  'desktop-Lockscreen': {
    title: 'Lockscreen',
    category: 'desktop',
    video: null,
    pictures: null,
    description: 'A custom lockscreen desktop application with secure authentication.',
    fullDescription: 'A custom lockscreen desktop application providing secure authentication for workstations. Features configurable lock timers, multiple authentication methods, and activity logging.',
    purpose: 'Enhance workstation security by implementing a reliable and customizable lockscreen solution.',
    problem: 'Standard OS lockscreens lack customization and advanced authentication options needed by organizations.',
    solution: 'Built a desktop lockscreen application with support for custom branding, PIN/password authentication, and event logging for audit purposes.',
    technologies: ['Electron', 'Node.js', 'JavaScript', 'CSS']
  },

  'desktop-Anti Cheat Test': {
    title: 'Anti-Cheat Test',
    category: 'desktop',
    video: null,
    pictures: null,
    description: 'A secure desktop examination system with anti-cheat measures to ensure exam integrity.',
    fullDescription: 'A desktop-based examination application that prevents cheating during online or offline tests. Features include screen lock, clipboard disabling, browser restriction, and activity monitoring to ensure exam integrity.',
    purpose: 'To provide educators with a secure testing environment that minimizes cheating opportunities.',
    problem: 'Online and computer-based exams are prone to cheating through copy-paste, external tools, or browser switching.',
    solution: 'A full-screen, locked desktop application that disables common cheating avenues and logs suspicious behavior during the test session.',
    technologies: ['Electron', 'Node.js', 'JavaScript', 'SQLite']
  },

  // ---- MOBILE PROJECTS ----

  'mobile-BITTS': {
    title: 'Bright Immersion Time Tracking System',
    category: 'mobile',
    video: null,
    pictures: null,
    description: 'A mobile time-tracking app designed for monitoring immersion and training hours.',
    fullDescription: 'BITTS is a mobile application for tracking immersion hours and training activities. Students or trainees can log their daily activities, view progress, and generate reports for submission. It streamlines the documentation process for on-the-job training programs.',
    purpose: 'To digitize and simplify immersion/OJT hour tracking for students and coordinators.',
    problem: 'Manual logging of immersion hours is error-prone, easy to lose, and difficult to verify.',
    solution: 'A mobile app that allows real-time logging, automatic computation of hours, and exportable reports for academic compliance.',
    technologies: ['React Native', 'Firebase', 'JavaScript']
  },

  'mobile-SakayGo': {
    title: 'SakayGo',
    category: 'mobile',
    video: null,
    pictures: null,
    description: 'A mobile commute companion app that helps users navigate public transportation routes.',
    fullDescription: 'SakayGo is a mobile app designed to help commuters find and navigate public transportation routes efficiently. It shows available routes, estimated fares, and travel times, making daily commuting easier especially in areas with complex transit systems.',
    purpose: 'To make public transportation easier to navigate for everyday commuters.',
    problem: 'Many commuters, especially newcomers, struggle to find the right jeepney or bus routes in unfamiliar areas.',
    solution: 'A map-integrated mobile app that provides real-time route guidance, fare estimates, and commute planning for public transport users.',
    technologies: ['React Native', 'Firebase', 'Leaflet', 'JavaScript']
  },

  // ---- COMPUTER VISION PROJECTS ----

  'cv-Rock-Drawing': {
    title: 'Computer Vision: Drawing',
    category: 'computer-vision',
    video: null,
    pictures: null,
    description: 'A computer vision project that lets users draw in the air using hand gestures.',
    fullDescription: 'This project uses hand-tracking via computer vision to enable gesture-based drawing. The system detects finger positions through a webcam and translates movements into digital drawings on a canvas in real time.',
    purpose: 'To explore human-computer interaction through gesture-based drawing.',
    problem: 'Traditional drawing tools require physical contact; this explores touchless alternatives.',
    solution: 'Using OpenCV and MediaPipe to track hand landmarks and map fingertip positions to canvas coordinates for real-time drawing.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy']
  },

  'cv-Emotion-Checker': {
    title: 'Computer Vision: Rock, Paper, Scissors',
    category: 'computer-vision',
    video: null,
    pictures: null,
    description: 'A computer vision game that recognizes hand gestures for Rock, Paper, Scissors.',
    fullDescription: 'A real-time Rock, Paper, Scissors game powered by computer vision. The system uses a webcam to detect the player\'s hand gesture and compares it against the computer\'s random selection, displaying the result instantly.',
    purpose: 'To demonstrate gesture recognition in an interactive game format.',
    problem: 'Gesture-based interfaces are underutilized in gaming; this shows their potential.',
    solution: 'Hand landmark detection using MediaPipe classifies gestures and drives game logic in real time.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy']
  },

  'cv-Facemask-Detector': {
    title: 'Computer Vision: Facemask Detector',
    category: 'computer-vision',
    video: null,
    pictures: null,
    description: 'Real-time face mask detection using deep learning and computer vision.',
    fullDescription: 'This system uses a trained deep learning model to detect whether a person is wearing a face mask in real time via webcam feed. It was developed during the pandemic to assist in safety compliance monitoring in public spaces.',
    purpose: 'To automate face mask compliance monitoring in public or workplace environments.',
    problem: 'Manual monitoring of mask compliance is labor-intensive and inconsistent.',
    solution: 'A CNN model trained on masked/unmasked face datasets, deployed with OpenCV for real-time detection and visual alerts.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'NumPy', 'Keras']
  },

  'cv-RockPaperScissor': {
    title: 'Computer Vision: Rock, Paper, Scissors (v2)',
    category: 'computer-vision',
    video: null,
    pictures: null,
    description: 'Enhanced gesture recognition system for Rock, Paper, Scissors with improved accuracy.',
    fullDescription: 'An improved version of the Rock, Paper, Scissors gesture recognition system with better accuracy and a polished UI. Features a score tracker, best-of-three mode, and improved gesture classification.',
    purpose: 'To refine gesture classification accuracy and improve overall user experience.',
    problem: 'The initial version had lower classification accuracy under varying lighting conditions.',
    solution: 'Improved the model with additional training data and integrated a more robust hand-landmark pipeline for better accuracy.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy']
  },

  'cv-SleepinessDetector': {
    title: 'Computer Vision: Sleepiness Detector',
    category: 'computer-vision',
    video: null,
    pictures: null,
    description: 'Detects driver drowsiness in real time using eye-tracking and computer vision.',
    fullDescription: 'A real-time drowsiness detection system that monitors eye openness using computer vision. If the driver\'s eyes remain closed beyond a threshold, an audio alert is triggered to prevent accidents caused by fatigue.',
    purpose: 'To improve road safety by alerting drowsy drivers before accidents occur.',
    problem: 'Driver fatigue is one of the leading causes of road accidents; manual monitoring is impractical.',
    solution: 'Eye aspect ratio (EAR) calculation using facial landmarks detects prolonged eye closure and triggers an alarm in real time.',
    technologies: ['Python', 'OpenCV', 'dlib', 'NumPy', 'imutils']
  },

  // ---- AUGMENTED REALITY PROJECTS ----

  'ar-Button': {
    title: 'AR: Dragging a Button',
    category: 'augmented-reality',
    video: 'https://www.youtube.com/embed/hhBhlNWXdgI?si=M7Z019qHBuh4558Q',
    pictures: 'PROJECT IMAGE/AR-DraggingAButton.jpeg',
    description: 'Allows users to move a virtual button in the AR environment using touch.',
    fullDescription: 'This feature lets users interact with buttons overlaid on the real world by dragging them across the screen. The button stays within the AR view, giving the user control over its placement to enhance comfort and accessibility during interaction.',
    purpose: 'To provide flexible and personalized control over AR UI elements.',
    problem: 'Fixed-position buttons can block important visuals and reduce usability in AR.',
    solution: 'Draggable buttons allow users to move the interface out of the way or closer to their preferred spot, improving the AR experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Computer Vision']
  },

  'ar-Image_Overlay': {
    title: 'AR: Image Overlay',
    category: 'augmented-reality',
    video: 'https://www.youtube.com/embed/oelsLHOas1c?si=B4ttgTQoMziBUkPY',
    pictures: 'PROJECT IMAGE/AR-ImageOverlay.jpeg',
    description: 'Displays a digital image on top of a real-world object or marker.',
    fullDescription: 'When the AR system detects a specific image or marker through the camera, it overlays a related digital image directly on top of it. This creates a layered visual that blends the real and digital worlds seamlessly.',
    purpose: 'To upgrade printed materials or objects with interactive image enhancements.',
    problem: 'Physical materials are limited to static visuals and lack real-time updates.',
    solution: 'Image overlays let you add digital content without changing the physical item — perfect for education, ads, and design.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Computer Vision']
  },

  'ar-Video_Overlay': {
    title: 'AR: Video Overlay',
    category: 'augmented-reality',
    video: 'https://www.youtube.com/embed/P4uXX7n9__g?si=pFxoL9esMkPL3kld',
    pictures: 'PROJECT IMAGE/AR-VideoOverlay.jpeg',
    description: 'Plays a video over a real-world object using AR tracking.',
    fullDescription: 'This feature detects a specific surface or object in real-time and plays a video over it. The video appears as if it\'s embedded within the environment, offering immersive visual storytelling right on physical items.',
    purpose: 'To combine physical and digital media through engaging video content.',
    problem: 'Printed or static items can\'t show movement, sound, or dynamic messages.',
    solution: 'Video overlays bring content to life without needing screens — just a camera and AR marker.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Computer Vision']
  },

  // ---- IOT PROJECTS ----

  'iot-WarHistory': {
    title: 'Drowsy Sensor',
    category: 'iot-projects',
    video: 'https://youtube.com/shorts/A9lBvzztr1E',
    pictures: null,
    description: 'An IoT-based drowsiness sensor that detects sleepiness and triggers an alert.',
    fullDescription: 'This IoT project uses sensors to detect signs of drowsiness in a user (e.g., a driver or machine operator). When drowsiness indicators are detected, the system triggers audio/visual alerts and can send notifications to a monitoring dashboard.',
    purpose: 'To prevent accidents caused by operator fatigue using real-time IoT sensing.',
    problem: 'Fatigue-related accidents in vehicles or industrial settings are difficult to prevent manually.',
    solution: 'An embedded sensor system that continuously monitors physiological or behavioral indicators of drowsiness and immediately alerts the operator when thresholds are exceeded.',
    technologies: ['Arduino', 'C++', 'IoT Sensors', 'Buzzer Module', 'LED']
  }

};

// =============================================
// STATE
// =============================================
let currentPage = 1;
const projectsPerPage = 6;
let allProjects = [];
let filteredProjects = [];

// =============================================
// INITIALIZATION
// =============================================
document.addEventListener('DOMContentLoaded', function () {
  initLoadingScreen();
  initParticleBackground();
  initNavigation();
  generateProjectCards();
  initProjectFilter();
  initProjectModal();
  initContactForm();
  initScrollAnimations();
  initSkillBars();
  initPagination();
});

// =============================================
// LOADING SCREEN
// =============================================
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  if (!loadingScreen) return;

  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 500);
  }, 1000);
}

// =============================================
// PARTICLE BACKGROUND
// =============================================
function initParticleBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  let animationId = null;

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 8000);

    for (let i = 0; i < count; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      particles.push({
        x, y,
        originalX: x,
        originalY: y,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 2.5 + 1,
        opacity: Math.random() * 0.6 + 0.3,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 180;

      if (dist < maxDist) {
        const force = (maxDist - dist) / maxDist;
        const angle = Math.atan2(dy, dx);
        p.vx -= Math.cos(angle) * force * 1.2;
        p.vy -= Math.sin(angle) * force * 1.2;
        p.vx += (Math.random() - 0.5) * 0.5;
        p.vy += (Math.random() - 0.5) * 0.5;
        p.radius = Math.min(p.radius * 1.1, 6);
        p.opacity = Math.min(p.opacity * 1.2, 1);
      } else {
        p.vx += (p.originalX - p.x) * 0.015;
        p.vy += (p.originalY - p.y) * 0.015;
        p.radius  = Math.max(p.radius  * 0.99, 1);
        p.opacity = Math.max(p.opacity * 0.995, 0.3);
      }

      p.vx *= 0.98;
      p.vy *= 0.98;
      p.x  += p.vx;
      p.y  += p.vy;
      p.pulsePhase += 0.02;

      const pulseOpacity = p.opacity + Math.sin(p.pulsePhase) * 0.15;

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
      grad.addColorStop(0,   `rgba(100,255,218,${pulseOpacity})`);
      grad.addColorStop(0.4, `rgba(100,255,218,${pulseOpacity * 0.4})`);
      grad.addColorStop(1,   `rgba(100,255,218,0)`);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const cx = p.x - q.x;
        const cy = p.y - q.y;
        const d  = Math.sqrt(cx * cx + cy * cy);

        if (d < 120) {
          const lineOpacity = 0.3 * (1 - d / 120) * (p.opacity + q.opacity) / 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(100,255,218,${lineOpacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  resizeCanvas();
  animate();

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationId) cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

// =============================================
// NAVIGATION
// =============================================
function initNavigation() {
  const navbar     = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks   = document.querySelectorAll('.nav-link, .mobile-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }

  // Smooth scrolling
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const top = targetSection.offsetTop - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }

      if (mobileMenu) mobileMenu.classList.remove('active');
    });
  });

  // Hero buttons smooth scroll
  document.querySelectorAll('.portfolio-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.getElementById(href.substring(1));
        if (targetSection) {
          window.scrollTo({ top: targetSection.offsetTop - 80, behavior: 'smooth' });
        }
      }
    });
  });
}

// =============================================
// PROJECT CARD GENERATION
// =============================================
function generateProjectCards() {
  const grid = document.querySelector('.projects-grid');
  if (!grid) return;

  const defaultImages = {
    'web':               'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    'desktop':           'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    'mobile':            'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    'computer-vision':   'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=400&fit=crop',
    'augmented-reality': 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=600&h=400&fit=crop',
    'iot-projects':      'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&h=400&fit=crop'
  };

  const categoryNames = {
    'web':               'Web Apps',
    'desktop':           'Desktop App',
    'mobile':            'Mobile App',
    'computer-vision':   'Computer Vision',
    'augmented-reality': 'Augmented Reality',
    'iot-projects':      'IoT Projects'
  };

  grid.innerHTML = '';

  Object.entries(projectData).forEach(([key, project]) => {
    const imageUrl = project.pictures || defaultImages[project.category] || defaultImages['web'];
    const shortPurpose = project.purpose.length > 90
      ? project.purpose.substring(0, 90) + '...'
      : project.purpose;

    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-category', project.category);
    card.innerHTML = `
      <div class="project-content-wrapper">
        <div class="project-image-container">
          <div class="project-image">
            <img src="${imageUrl}" alt="${project.title}" loading="lazy">
          </div>
          <div class="project-overlay">
            <div class="project-hover-content">
              ${project.technologies.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="project-info">
          <div class="project-category">${categoryNames[project.category] || project.category}</div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-purpose"><strong>Purpose:</strong> ${shortPurpose}</div>
          <button class="project-view-more" data-project="${key}">
            View More <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// =============================================
// PROJECT FILTER & SEARCH
// =============================================
function initProjectFilter() {
  const filterButtons = document.querySelectorAll('.filter-tab');
  const searchInput   = document.getElementById('projectSearch');

  allProjects      = Array.from(document.querySelectorAll('.project-card'));
  filteredProjects = [...allProjects];

  displayProjects();

  // Filter tabs
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  // Search
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  }
}

function applyFilters() {
  const activeFilter  = document.querySelector('.filter-tab.active').getAttribute('data-filter');
  const searchTerm    = (document.getElementById('projectSearch')?.value || '').toLowerCase().trim();

  let base = activeFilter === 'all'
    ? [...allProjects]
    : allProjects.filter(c => c.getAttribute('data-category') === activeFilter);

  if (searchTerm) {
    base = base.filter(card => {
      const title       = card.querySelector('.project-title')?.textContent.toLowerCase() || '';
      const desc        = card.querySelector('.project-description')?.textContent.toLowerCase() || '';
      const category    = card.querySelector('.project-category')?.textContent.toLowerCase() || '';
      return title.includes(searchTerm) || desc.includes(searchTerm) || category.includes(searchTerm);
    });
  }

  filteredProjects = base;
  currentPage = 1;
  displayProjects();
}

// =============================================
// PROJECT MODAL
// =============================================
function initProjectModal() {
  const modal       = document.getElementById('projectModal');
  const modalTitle  = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalClose  = document.getElementById('modalClose');

  if (!modal || !modalTitle || !modalContent || !modalClose) return;

  // Event delegation for view-more buttons (handles dynamically created cards)
  document.querySelector('.projects-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.project-view-more');
    if (!btn) return;
    const project = projectData[btn.getAttribute('data-project')];
    if (project) openModal(project);
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
  });

  function openModal(project) {
    modalTitle.textContent = project.title;

    modalContent.innerHTML = `
      ${project.video ? `
        <div class="modal-video">
          <iframe src="${project.video}" allowfullscreen allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"></iframe>
        </div>` : ''}

      <div class="modal-section">
        <h4 class="modal-section-title">Description</h4>
        <div class="modal-section-content">${project.fullDescription}</div>
        <div class="modal-tech-tags">
          ${project.technologies.map(t => `<span class="modal-tech-tag">${t}</span>`).join('')}
        </div>
      </div>

      <div class="modal-sections-grid">
        <div class="modal-section">
          <h4 class="modal-section-title">Purpose</h4>
          <div class="modal-section-content">${project.purpose}</div>
        </div>

        <div class="modal-section">
          <h4 class="modal-section-title">Problem Encountered</h4>
          <div class="modal-section-content">${project.problem}</div>
        </div>

        <div class="modal-section">
          <h4 class="modal-section-title">Solution</h4>
          <div class="modal-section-content">${project.solution}</div>
        </div>

        <div class="modal-section">
          <h4 class="modal-section-title">Technologies Used</h4>
          <div class="modal-tech-tags">
            ${project.technologies.map(t => `<span class="modal-tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// =============================================
// CONTACT FORM
// =============================================
function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btn-text');
  const btnLoading = document.getElementById('btn-loading');
  const toast      = document.getElementById('toast');
  const toastMsg   = document.querySelector('.toast-message');
  const toastClose = document.querySelector('.toast-close');

  if (!form || !submitBtn || !toast) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Clear previous errors
    ['name', 'email', 'subject', 'message'].forEach(field => {
      document.getElementById(`${field}-error`).textContent = '';
    });

    let valid = true;

    if (!name) {
      document.getElementById('name-error').textContent = 'Please enter your name';
      valid = false;
    }

    if (!email) {
      document.getElementById('email-error').textContent = 'Please enter your email';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address';
      valid = false;
    }

    if (!subject) {
      document.getElementById('subject-error').textContent = 'Please enter a subject';
      valid = false;
    }

    if (!message) {
      document.getElementById('message-error').textContent = 'Please enter your message';
      valid = false;
    } else if (message.length < 10) {
      document.getElementById('message-error').textContent = 'Message must be at least 10 characters';
      valid = false;
    }

    if (!valid) return;

    // Loading state
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    submitBtn.disabled = true;

    // Simulate async submission
    setTimeout(() => {
      btnText.classList.remove('hidden');
      btnLoading.classList.add('hidden');
      submitBtn.disabled = false;
      showToast('Message sent successfully! I\'ll get back to you soon.');
      form.reset();
    }, 2000);
  });

  if (toastClose) {
    toastClose.addEventListener('click', () => toast.classList.remove('show'));
  }

  function showToast(message) {
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 5000);
  }
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));
}

// =============================================
// SKILL BARS ANIMATION
// =============================================
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar   = entry.target;
        const level = bar.getAttribute('data-level');
        bar.style.width = level + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.skill-progress').forEach(bar => observer.observe(bar));
}

// =============================================
// PAGINATION
// =============================================
function displayProjects() {
  const noResults = document.getElementById('noResults');

  // Hide all
  allProjects.forEach(c => { c.style.display = 'none'; });

  if (filteredProjects.length === 0) {
    if (noResults) noResults.style.display = 'block';
    updatePaginationControls(0, 0);
    return;
  }

  if (noResults) noResults.style.display = 'none';

  const total      = filteredProjects.length;
  const totalPages = Math.ceil(total / projectsPerPage) || 1;

  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1)          currentPage = 1;

  const start = (currentPage - 1) * projectsPerPage;
  const end   = start + projectsPerPage;

  filteredProjects.slice(start, end).forEach(card => {
    card.style.display = 'block';
  });

  updatePaginationControls(totalPages, total);
}

function updatePaginationControls(totalPages, totalProjects) {
  const container   = document.getElementById('paginationContainer');
  const prevBtn     = document.getElementById('prevBtn');
  const nextBtn     = document.getElementById('nextBtn');
  const numbersEl   = document.getElementById('paginationNumbers');
  const infoEl      = document.getElementById('paginationInfo');

  if (!container) return;

  if (totalProjects === 0) {
    container.style.display = 'none';
    return;
  }

  container.style.display = 'flex';

  if (prevBtn) prevBtn.disabled = currentPage === 1;
  if (nextBtn) nextBtn.disabled = currentPage === totalPages;

  if (numbersEl) {
    numbersEl.innerHTML = '';

    // Show max 7 page buttons with ellipsis logic
    const pages = buildPageRange(currentPage, totalPages);

    pages.forEach(p => {
      if (p === '...') {
        const ellipsis = document.createElement('span');
        ellipsis.textContent = '…';
        ellipsis.style.color = 'var(--gray-400)';
        ellipsis.style.padding = '0 4px';
        ellipsis.style.alignSelf = 'center';
        numbersEl.appendChild(ellipsis);
        return;
      }

      const btn = document.createElement('button');
      btn.className = `pagination-btn${p === currentPage ? ' active' : ''}`;
      btn.textContent = p;
      btn.addEventListener('click', () => {
        currentPage = p;
        displayProjects();
        scrollToProjects();
      });
      numbersEl.appendChild(btn);
    });
  }

  if (infoEl) {
    const start = (currentPage - 1) * projectsPerPage + 1;
    const end   = Math.min(currentPage * projectsPerPage, totalProjects);
    infoEl.textContent = `${start}–${end} of ${totalProjects}`;
  }
}

function buildPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [];
  if (current <= 4) {
    for (let i = 1; i <= 5; i++) pages.push(i);
    pages.push('...');
    pages.push(total);
  } else if (current >= total - 3) {
    pages.push(1);
    pages.push('...');
    for (let i = total - 4; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    pages.push('...');
    pages.push(current - 1);
    pages.push(current);
    pages.push(current + 1);
    pages.push('...');
    pages.push(total);
  }
  return pages;
}

function scrollToProjects() {
  const section = document.getElementById('projects');
  if (section) {
    window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
  }
}

function initPagination() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        displayProjects();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const totalPages = Math.ceil(filteredProjects.length / projectsPerPage) || 1;
      if (currentPage < totalPages) {
        currentPage++;
        displayProjects();
      }
    });
  }
}
