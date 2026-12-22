// Centralized project data shared by the Featured Projects cards and the
// dedicated case-study pages. All descriptions, highlights, links and
// technical details are derived from the portfolio's existing project content.

export const projects = [
  {
    slug: 'wanderlust',
    number: '01',
    title: 'Nestora – Travel & Stay Booking Platform',
    shortName: 'Nestora',
    tagline: 'Discover destinations, explore property listings, and book stays in one full-stack platform.',
    category: 'Full-Stack Web Application',
    description:
      'A full-stack travel accommodation platform that enables users to explore destinations, view detailed property listings, and book stays seamlessly. The platform features secure user authentication, interactive maps for location-based discovery, dynamic pricing, and a responsive UI. Wanderlust focuses on delivering a smooth booking experience while ensuring scalability, performance, and real-world usability.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/wander',
    liveUrl: null,
    gallery: [],
    highlights: [
      'User authentication and role-based access control',
      'Interactive map-based property discovery',
      'Dynamic property listings with images and pricing',
      'Secure booking flow with real-time data handling',
      'Responsive and mobile-friendly UI',
      'Designed for scalability and real-world deployment',
    ],
    overview: {
      what:
        'Nestora is a travel accommodation platform. Users can explore destinations, browse detailed property listings with images and pricing, and complete stay bookings through a responsive web interface.',
      why:
        'It was built to bring destination discovery, listing details, and booking into a single smooth experience while keeping the application structured for scalability, performance, and real-world usability.',
      problem:
        'Finding suitable accommodation and moving from location-based discovery to a booking requires coordinating listings, pricing, images, user accounts, and booking data consistently across the interface and backend.',
      audience:
        'Travelers exploring destinations and booking stays, as well as users working with property listing and booking data.',
    },
    features: [
      {
        title: 'Interactive Map Discovery',
        description:
          'Location-based exploration through interactive maps so users can discover properties by destination.',
      },
      {
        title: 'Detailed Property Listings',
        description:
          'Dynamic listings presenting property images, details, and pricing in a responsive layout.',
      },
      {
        title: 'Booking Flow',
        description:
          'A secure booking flow with real-time data handling to connect stay selection with backend records.',
      },
      {
        title: 'Authentication & Roles',
        description:
          'Secure user authentication combined with role-based access control for protected actions.',
      },
      {
        title: 'Cloud Media Delivery',
        description:
          'Property images are managed through Cloudinary integration for listing visuals.',
      },
      {
        title: 'Responsive Interface',
        description:
          'A responsive, mobile-friendly UI built to keep discovery and booking usable across screen sizes.',
      },
    ],
    techStack: {
      Frontend: ['HTML', 'CSS', 'JavaScript'],
      Backend: ['Node.js', 'Express.js'],
      Database: ['MongoDB'],
      Authentication: ['Secure user authentication', 'Role-based access control'],
      'Other Tools & Services': ['Cloudinary', 'Interactive maps', 'Dynamic pricing'],
    },
    implementation: [
      {
        title: 'Full-Stack Architecture',
        description:
          'A JavaScript full-stack setup pairs an HTML, CSS, and JavaScript frontend with Node.js and Express.js server APIs and MongoDB for data persistence.',
      },
      {
        title: 'Listings & Media',
        description:
          'Property records combine listing details and dynamic pricing with images delivered through Cloudinary.',
      },
      {
        title: 'Authentication & Authorization',
        description:
          'User authentication and role-based access control govern access to account-specific and booking operations.',
      },
      {
        title: 'Discovery & Booking Data',
        description:
          'Interactive maps support location-based discovery, while the booking flow handles real-time data exchange with the backend.',
      },
    ],
    challenges: [
      {
        challenge: 'Making location-based discovery intuitive',
        solution:
          'Integrated interactive maps so users can explore destinations visually alongside property listings.',
      },
      {
        challenge: 'Keeping booking operations secure',
        solution:
          'Added user authentication with role-based access control and real-time data handling in the booking flow.',
      },
      {
        challenge: 'Managing listing images and pricing consistently',
        solution:
          'Used Cloudinary for property images and dynamic pricing within the listing data model.',
      },
    ],
  },
  {
    slug: 'meetify',
    number: '02',
    title: 'Meetify - Real-Time Video Calling Platform',
    shortName: 'Meetify',
    tagline: 'Low-latency, room-based peer-to-peer video meetings powered by WebRTC and Socket.io.',
    category: 'Real-Time Communication',
    description:
      'A real-time video communication platform built using WebRTC and Socket.io that enables seamless peer-to-peer video calls with low latency. Meetify supports secure room-based meetings, real-time audio/video streaming, and instant signaling for connection setup. The application is designed with a scalable backend and a responsive frontend, delivering a smooth and reliable virtual meeting experience similar to modern video conferencing tools.',
    tech: ['WebRTC', 'React.js', 'Node.js', 'Express.js', 'Socket.io'],
    image: '/images/meetify-preview.png',
    githubUrl: null,
    liveUrl: 'https://meetify-vfsr.onrender.com',
    gallery: [],
    highlights: [
      'Real-time peer-to-peer video and audio communication',
      'Room-based meeting system with unique meeting IDs',
      'Low-latency signaling using Socket.io',
      'Supports multiple participants',
      'Responsive UI optimized for desktop and mobile',
      'Scalable backend architecture for real-time communication',
    ],
    overview: {
      what:
        'Meetify is a real-time video calling platform that enables peer-to-peer audio and video meetings in secure rooms identified by unique meeting IDs.',
      why:
        'It was developed to provide a smooth, reliable virtual meeting experience with low latency, using direct peer-to-peer communication rather than routing all media through a central server.',
      problem:
        'Establishing real-time audio/video connections between multiple participants requires instant signaling, room coordination, and a backend that scales with concurrent real-time sessions.',
      audience:
        'Individuals and teams who need to join room-based virtual meetings from desktop or mobile browsers.',
    },
    features: [
      {
        title: 'Peer-to-Peer Audio & Video',
        description:
          'Real-time video and audio streams exchanged directly between participants using WebRTC.',
      },
      {
        title: 'Room-Based Meetings',
        description:
          'Secure meeting rooms identified by unique meeting IDs for joining a specific call.',
      },
      {
        title: 'Instant Signaling',
        description:
          'Socket.io handles low-latency signaling required to set up and coordinate peer connections.',
      },
      {
        title: 'Multiple Participants',
        description:
          'Supports multi-participant sessions within a meeting room.',
      },
      {
        title: 'Responsive Meeting UI',
        description:
          'A React.js interface optimized for both desktop and mobile screens.',
      },
    ],
    techStack: {
      Frontend: ['React.js'],
      Backend: ['Node.js', 'Express.js'],
      'Real-Time Communication': ['WebRTC', 'Socket.io'],
      'Meeting Access': ['Secure room-based meetings', 'Unique meeting IDs'],
    },
    implementation: [
      {
        title: 'WebRTC Media Streaming',
        description:
          'WebRTC powers direct peer-to-peer audio and video streaming between participants for low-latency communication.',
      },
      {
        title: 'Socket.io Signaling',
        description:
          'Socket.io provides instant signaling for connection setup and room coordination between peers.',
      },
      {
        title: 'Scalable Node.js Backend',
        description:
          'Node.js and Express.js provide the backend architecture supporting real-time communication sessions.',
      },
      {
        title: 'React Frontend',
        description:
          'A responsive React.js interface presents the meeting experience on desktop and mobile devices.',
      },
    ],
    challenges: [
      {
        challenge: 'Establishing peer connections with low latency',
        solution:
          'Used WebRTC for direct peer-to-peer media streams with Socket.io signaling to coordinate connection setup.',
      },
      {
        challenge: 'Organizing participants into distinct meetings',
        solution:
          'Implemented a room-based meeting system with unique meeting IDs for secure room access.',
      },
      {
        challenge: 'Supporting real-time sessions at scale',
        solution:
          'Built a Node.js/Express backend architecture designed for real-time communication.',
      },
    ],
  },
  {
    slug: 'rural-learning',
    number: '03',
    title: 'Rural Learning Platform – Gamified Education System',
    shortName: 'Rural Learning Platform',
    tagline: 'Offline-first, multilingual and gamified learning built for low-connectivity regions.',
    category: 'Educational Platform',
    description:
      'A comprehensive gamified learning platform designed to improve educational accessibility in rural and low-connectivity regions. The system supports multilingual content delivery, offline-first learning with data synchronization, and interactive educational games. It enables students to track progress through points, badges, and leaderboards, while educators can manage courses, lessons, and analytics through a centralized dashboard. Built with a scalable backend to support real-world deployment in resource-constrained environments.',
    tech: ['Django', 'Django REST Framework', 'Python', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    image: '/images/rural-learning-preview.png',
    githubUrl: null,
    liveUrl: 'https://sih-project-f80o.onrender.com',
    gallery: [],
    highlights: [
      'Offline-first learning with content synchronization',
      'Gamification system with points, badges, and leaderboards',
      'Multilingual support (English, Hindi, Odia)',
      'Secure user authentication with email verification',
      'Course, lesson, and content management for educators',
      'Progress tracking and learning analytics',
      'Designed for rural and low-internet accessibility',
    ],
    overview: {
      what:
        'A gamified education platform combining offline-first lessons, interactive educational games, multilingual content, and progress tracking for students, alongside a management dashboard for educators.',
      why:
        'It was developed to improve educational accessibility in rural and low-connectivity regions, where continuous internet access cannot be assumed.',
      problem:
        'Learners in resource-constrained environments face unreliable connectivity and limited engaging learning resources, while educators need a way to manage content and monitor progress.',
      audience:
        'Students in rural and low-connectivity regions, and educators managing courses, lessons, and learning analytics.',
    },
    features: [
      {
        title: 'Offline-First Learning',
        description:
          'Students can continue learning offline, with data synchronization when connectivity returns.',
      },
      {
        title: 'Gamification System',
        description:
          'Points, badges, leaderboards, and interactive educational games support learner motivation and progress tracking.',
      },
      {
        title: 'Multilingual Content',
        description:
          'Content delivery in English, Hindi, and Odia to broaden accessibility.',
      },
      {
        title: 'Verified User Accounts',
        description:
          'Secure user authentication with email verification.',
      },
      {
        title: 'Educator Dashboard',
        description:
          'Centralized management of courses, lessons, content, and learning analytics.',
      },
    ],
    techStack: {
      Frontend: ['HTML', 'CSS', 'JavaScript'],
      Backend: ['Python', 'Django', 'Django REST Framework'],
      Database: ['PostgreSQL'],
      Authentication: ['Secure user authentication', 'Email verification'],
      'Other Tools & Services': [
        'Offline-first synchronization',
        'Interactive educational games',
        'Multilingual delivery (English, Hindi, Odia)',
      ],
    },
    implementation: [
      {
        title: 'Django & REST API Backend',
        description:
          'Python with Django and Django REST Framework provides the server application and API layer, backed by PostgreSQL.',
      },
      {
        title: 'Offline-First Synchronization',
        description:
          'The learning flow supports offline study and synchronizes data when a connection is available, suited to low-internet environments.',
      },
      {
        title: 'Authentication',
        description:
          'Secure user authentication with email verification manages student and educator accounts.',
      },
      {
        title: 'Content & Progress Management',
        description:
          'A central educator dashboard handles courses, lessons, and content, while progress tracking feeds learning analytics and gamification data.',
      },
    ],
    challenges: [
      {
        challenge: 'Learning reliably with limited internet access',
        solution:
          'Designed an offline-first learning experience with data synchronization for intermittent connectivity.',
      },
      {
        challenge: 'Keeping students engaged',
        solution:
          'Added interactive educational games and gamification through points, badges, and leaderboards.',
      },
      {
        challenge: 'Serving a linguistically diverse student base',
        solution:
          'Implemented multilingual content delivery in English, Hindi, and Odia.',
      },
      {
        challenge: 'Managing courses and tracking outcomes',
        solution:
          'Provided educators with a centralized dashboard for course, lesson, content, and analytics management.',
      },
    ],
  },
  {
    slug: 'reboot-ai',
    number: '04',
    title: 'Reboot AI – Intelligent Chatbot Assistant',
    shortName: 'Reboot AI',
    tagline: 'A lightweight AI-powered chat interface for instant, context-aware responses.',
    category: 'AI-Powered Application',
    description:
      'An AI-powered conversational chatbot designed to provide instant, context-aware responses through a clean and interactive web interface. Reboot AI enables users to ask questions, seek assistance, and receive intelligent replies in real time. The system integrates modern AI APIs for natural language understanding while maintaining a lightweight frontend and efficient backend architecture, making it suitable for educational, productivity, and support use cases.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'AI API'],
    image: '/images/rebootai-preview.png',
    githubUrl: 'https://github.com/Rajan048/RebootAIChatBot',
    liveUrl: null,
    gallery: [],
    highlights: [
      'Real-time AI-powered conversational responses',
      'Clean and responsive chat interface',
      'Efficient request–response handling with backend integration',
      'Designed for extensibility across multiple use cases',
      'Lightweight and fast user experience',
      'Practical implementation of AI-driven user interaction',
    ],
    overview: {
      what:
        'Reboot AI is a conversational chatbot web application that delivers instant, context-aware replies through an interactive chat interface.',
      why:
        'It was built to make AI assistance practical and accessible for educational, productivity, and support use cases without a heavy client or server footprint.',
      problem:
        'Users need real-time answers to questions in an approachable interface, while the application must handle AI API communication efficiently on the backend.',
      audience:
        'Users looking for quick, context-aware assistance in educational, productivity, and support scenarios.',
    },
    features: [
      {
        title: 'Real-Time Conversational Replies',
        description:
          'Ask questions and receive instant, context-aware responses powered by an AI API.',
      },
      {
        title: 'Interactive Chat Interface',
        description:
          'A clean, responsive web interface designed for straightforward conversation.',
      },
      {
        title: 'Backend API Integration',
        description:
          'Efficient request–response handling between the browser client and the AI service.',
      },
      {
        title: 'Lightweight & Extensible',
        description:
          'A lightweight architecture built to be extended across different assistance use cases.',
      },
    ],
    techStack: {
      Frontend: ['HTML', 'CSS', 'JavaScript'],
      Backend: ['Node.js', 'Express.js'],
      'Other Tools & Services': ['AI API (natural language understanding)'],
    },
    implementation: [
      {
        title: 'Client–Server Flow',
        description:
          'A lightweight HTML, CSS, and JavaScript frontend sends user messages to a Node.js and Express.js backend.',
      },
      {
        title: 'AI API Integration',
        description:
          'The backend handles requests to an AI API for natural language understanding and returns contextual responses to the chat UI.',
      },
      {
        title: 'Extensible Architecture',
        description:
          'Efficient request–response handling keeps the application lightweight while supporting extension to multiple conversational use cases.',
      },
    ],
    challenges: [
      {
        challenge: 'Delivering responsive conversational replies',
        solution:
          'Integrated an AI API through an efficient backend request–response flow for real-time responses.',
      },
      {
        challenge: 'Keeping the application lightweight',
        solution:
          'Used a minimal HTML/CSS/JavaScript frontend with a focused Express.js backend.',
      },
    ],
  },
  {
    slug: 'tomato',
    number: '05',
    title: 'Tomato - Online Food Delivery Platform',
    shortName: 'Tomato',
    tagline: 'Browse restaurants, build a cart, and place food orders in a full-stack web application.',
    category: 'Full-Stack Web Application',
    description:
      'A full-stack food delivery web application that allows users to browse restaurants, explore menus, add items to cart, and place orders seamlessly. The platform focuses on a responsive user experience with responsive design, and secure order handling. Built with a modular architecture, Tomato demonstrates end-to-end development skills, from frontend UI design to backend API integration and database management.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/images/food-delivery-preview.png',
    githubUrl: 'https://github.com/Rajan048/food-delivery',
    liveUrl: null,
    gallery: [],
    highlights: [
      'Restaurant and menu browsing system',
      'Order placement and tracking flow',
      'Responsive UI for desktop devices',
      'Backend APIs for orders and data handling',
      'Scalable architecture for real-world food delivery use cases',
    ],
    overview: {
      what:
        'Tomato is a full-stack food delivery application where users browse restaurants and menus, add items to a cart, and place and track orders.',
      why:
        'It was built as an end-to-end application demonstrating frontend design, backend API integration, and database management in a modular architecture.',
      problem:
        'Ordering food online requires a cohesive flow from discovering restaurants and menus through cart management to secure order placement and tracking.',
      audience:
        'Customers browsing restaurants, exploring menus, and placing food orders.',
    },
    features: [
      {
        title: 'Restaurant & Menu Browsing',
        description:
          'Browse available restaurants and explore their menus in one application.',
      },
      {
        title: 'Cart & Order Placement',
        description:
          'Add menu items to a cart and place orders through a tracked ordering flow.',
      },
      {
        title: 'Order & Data APIs',
        description:
          'Backend APIs handle order creation and application data.',
      },
      {
        title: 'Responsive Desktop UI',
        description:
          'A responsive interface designed for desktop browsing and ordering.',
      },
    ],
    techStack: {
      Frontend: ['HTML', 'CSS', 'JavaScript'],
      Backend: ['Node.js', 'Express.js'],
      Database: ['MongoDB'],
      'Other Tools & Services': ['Backend APIs for orders and data handling'],
    },
    implementation: [
      {
        title: 'Modular Full-Stack Setup',
        description:
          'An HTML, CSS, and JavaScript frontend communicates with Node.js and Express.js APIs, with MongoDB handling data storage.',
      },
      {
        title: 'Order Handling',
        description:
          'Backend APIs support the order placement and tracking flow along with restaurant and menu data.',
      },
      {
        title: 'Database Management',
        description:
          'MongoDB stores application data supporting restaurant browsing and order operations.',
      },
    ],
    challenges: [
      {
        challenge: 'Connecting browsing, cart, and order data',
        solution:
          'Used a modular frontend and Express.js APIs backed by MongoDB for consistent data handling.',
      },
      {
        challenge: 'Keeping the ordering flow clear',
        solution:
          'Structured the UI around restaurant discovery, menu browsing, cart selection, and order placement.',
      },
    ],
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

export const getAdjacentProjects = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? projects[index - 1] : projects[projects.length - 1],
    next: index < projects.length - 1 ? projects[index + 1] : projects[0],
  };
};
