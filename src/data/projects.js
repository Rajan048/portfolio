// Centralized project data shared by the Featured Projects cards and the
// dedicated case-study pages. All descriptions, highlights, links and
// technical details are derived from the portfolio's existing project content.

export const projects = [
  {
    slug: 'nestora',
    number: '01',
    title: 'Nestora - Travel & Stay Booking Platform',
    shortName: 'Nestora',
    tagline: 'Discover destinations, explore property listings, and book stays in one full-stack platform.',
    category: 'Full-Stack Web Application',
    description:
      'A full-stack travel accommodation platform that enables users to explore destinations, view detailed property listings, and book stays seamlessly. The platform features secure user authentication, interactive maps for location-based discovery, dynamic pricing, and a responsive UI. Wanderlust focuses on delivering a smooth booking experience while ensuring scalability, performance, and real-world usability.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/nestora',
    liveUrl: 'https://nestorax.vercel.app/',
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
    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/Meetify-Video-Call.git',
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
    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/Gamified-E-Learning.git',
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
    slug: 'Scorely',
    number: '04',
    title: 'Scorely - AI-Based Answer Sheet Evaluation System',
    shortName: 'Scorely',
    tagline: 'Automating answer sheet evaluation with AI, OCR, and semantic intelligence.',
    category: 'AI-Powered Application',

    description:
      'Scorely is an AI-powered answer sheet evaluation system designed to automate examination paper checking using artificial intelligence, OCR, and semantic similarity analysis. It extracts questions from question papers, generates AI-powered reference answers, processes scanned and handwritten student answer sheets, and evaluates responses through a hybrid evaluation approach. The platform provides dedicated teacher and administrator dashboards, secure role-based access, and detailed evaluation reports, helping educational institutions reduce manual checking efforts and improve assessment efficiency.',

    tech: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'MongoDB',
      'Google Gemini 2.5 Flash',
      'Sentence Transformers',
      'JWT',
      'OCR'
    ],

    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/scorly',
    liveUrl: 'https://github.com/Rajan048/scorly',
    gallery: [],

    highlights: [
      'AI-powered automatic answer sheet evaluation',
      'Automated question extraction and reference answer generation',
      'OCR-based extraction from scanned and handwritten answer sheets',
      'Hybrid evaluation using semantic similarity and keyword matching',
      'Secure JWT authentication with role-based access control',
      'Dedicated teacher and administrator dashboards',
      'Automated marks calculation and evaluation reports',
      'MongoDB-based storage and asynchronous database operations'
    ],

    overview: {
      what:
        'Scorely is an AI-powered examination evaluation platform that automates answer sheet checking using OCR, AI-generated reference answers, and semantic similarity analysis.',

      why:
        'It was developed to reduce the time and manual effort involved in traditional examination evaluation while making the assessment process more efficient and consistent.',

      problem:
        'Manual answer sheet checking is time-consuming and requires teachers to evaluate every response individually. Scorely automates question extraction, answer processing, response comparison, and marks calculation using AI-driven evaluation techniques.',

      audience:
        'Teachers, educational institutions, and administrators looking to automate examination evaluation, simplify assessment workflows, and monitor student performance.'
    },

    features: [
      {
        title: 'AI-Powered Answer Evaluation',
        description:
          'Automatically evaluates student responses by comparing them with AI-generated reference answers using semantic similarity, keyword matching, numerical validation, and exact matching.'
      },
      {
        title: 'Automated Question Extraction',
        description:
          'Processes uploaded question papers, extracts questions and marks using AI, and generates reference answers for automated assessment.'
      },
      {
        title: 'OCR-Based Answer Sheet Processing',
        description:
          'Extracts text from scanned PDFs and answer sheet images using PDF processing and AI-powered vision models, including support for handwritten responses.'
      },
      {
        title: 'Hybrid Semantic Evaluation',
        description:
          'Combines Sentence Transformers-based semantic similarity with keyword overlap, numerical matching, and unit normalization to evaluate answers more effectively.'
      },
      {
        title: 'Role-Based Authentication',
        description:
          'Provides secure authentication using JWT and bcrypt password hashing, with separate access permissions for teachers and administrators.'
      },
      {
        title: 'Teacher & Admin Dashboards',
        description:
          'Provides dedicated dashboards for managing teachers, subjects, question papers, answer sheets, evaluation results, and performance reports.'
      },
      {
        title: 'Automated Marks & Reports',
        description:
          'Calculates marks based on evaluation results and maintains assessment records for reviewing student performance.'
      }
    ],

    techStack: {
      Frontend: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Axios',
        'React Router',
        'Vite',
        'Lucide React'
      ],

      Backend: [
        'Python',
        'FastAPI',
        'REST APIs',
        'JWT Authentication',
        'Bcrypt'
      ],

      Database: [
        'MongoDB',
        'Motor'
      ],

      'AI & Machine Learning': [
        'Google Gemini 2.5 Flash',
        'OpenAI API',
        'NVIDIA AI API',
        'Sentence Transformers',
        'Semantic Similarity Analysis',
        'AI-Powered OCR'
      ],

      'Other Tools & Services': [
        'PyMuPDF',
        'PDFPlumber',
        'SMTP Email Service',
        'EmailJS',
        'Git',
        'GitHub'
      ]
    },

    implementation: [
      {
        title: 'Client-Server Architecture',
        description:
          'Developed a React and TypeScript frontend connected to a Python FastAPI backend through REST APIs. MongoDB with Beanie ODM and Motor handles asynchronous data storage and retrieval.'
      },
      {
        title: 'AI-Based Question Processing',
        description:
          'Processes uploaded question papers, extracts questions and marks, and generates reference answers using integrated AI APIs.'
      },
      {
        title: 'OCR & Answer Extraction',
        description:
          'Uses PyMuPDF and PDFPlumber for document processing and AI-powered vision models for extracting text from scanned and handwritten answer sheets. Extracted responses are mapped to their corresponding questions.'
      },
      {
        title: 'Hybrid Answer Evaluation',
        description:
          'Implements a hybrid evaluation pipeline combining keyword overlap, exact matching, numerical validation, unit normalization, and Sentence Transformers-based semantic similarity to calculate evaluation scores and award marks.'
      },
      {
        title: 'Secure Authentication & Authorization',
        description:
          'Implements JWT-based authentication, bcrypt password hashing, and role-based access control to maintain separate permissions for teachers and administrators.'
      },
      {
        title: 'Database & Performance Reporting',
        description:
          'Stores user details, question papers, and evaluation records in MongoDB while providing dashboards and reports to monitor examination and student performance.'
      }
    ],

    challenges: [
      {
        challenge: 'Evaluating answers with different wording but similar meaning',
        solution:
          'Integrated Sentence Transformers-based semantic similarity with keyword matching and exact-answer comparison to identify conceptually similar student responses.'
      },
      {
        challenge: 'Extracting answers from scanned and handwritten answer sheets',
        solution:
          'Integrated PDF processing libraries and AI-powered vision models to extract text from scanned documents and handwritten answer sheets.'
      },
      {
        challenge: 'Matching student responses with the correct examination questions',
        solution:
          'Developed an AI-powered answer extraction and mapping pipeline with regex-based fallback processing to associate extracted responses with their corresponding questions.'
      },
      {
        challenge: 'Managing secure access for different application users',
        solution:
          'Implemented JWT authentication, bcrypt password hashing, and role-based authorization to provide separate access for teachers and administrators.'
      },
      {
        challenge: 'Reducing manual examination evaluation time',
        solution:
          'Automated question extraction, reference answer generation, answer parsing, semantic comparison, and marks calculation through an integrated AI-powered evaluation pipeline.'
      }
    ]
  },
  {
    slug: 'eagleeye',
    number: '05',
    title: 'EagleEye - Autonomous CI/CD Healing Agent',
    shortName: 'EagleEye',
    tagline: 'An AI-powered autonomous agent that detects, diagnoses, and fixes CI/CD pipeline failures.',
    category: 'AI-Powered DevOps Application',

    description:
      'EagleEye is an AI-powered autonomous CI/CD healing platform designed to detect, diagnose, and automatically resolve software pipeline failures. It analyzes GitHub repositories, identifies programming languages and test commands, executes tests inside isolated Docker environments, and classifies errors using intelligent failure detection. Integrated with NVIDIA Qwen 2.5 Coder, the platform generates code corrections, applies patches, commits changes to dedicated Git branches, and monitors GitHub Actions for successful execution. Its multi-agent architecture automates repetitive debugging tasks and helps developers maintain reliable CI/CD pipelines with minimal manual intervention.',

    tech: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'NVIDIA Qwen 2.5 Coder',
      'Docker',
      'GitHub API',
      'Octokit',
      'Zustand'
    ],

    image: '/images/nestora-preview.png',
    githubUrl: 'https://github.com/Rajan048/CI-CD-Healing-Agent.git',
    liveUrl: null,
    gallery: [],

    highlights: [
      'Autonomous detection and diagnosis of CI/CD pipeline failures',
      'Multi-agent architecture for repository analysis and failure resolution',
      'Automated test execution inside isolated Docker containers',
      'Regex-based failure classification across multiple error categories',
      'AI-powered code fix generation using NVIDIA Qwen 2.5 Coder',
      'Automatic code patching and Git branch management',
      'GitHub integration for commits, pushes, and workflow monitoring',
      'Real-time execution progress through Server-Sent Events',
      'Configurable retry mechanism for iterative error resolution',
      'Interactive dashboard for monitoring healing runs and results'
    ],

    overview: {
      what:
        'EagleEye CI is an autonomous CI/CD healing platform that analyzes GitHub repositories, executes tests, identifies pipeline failures, generates AI-powered code fixes, and attempts to restore successful pipeline execution.',

      why:
        'It was developed to reduce repetitive debugging and manual intervention in software development workflows by automating failure detection, code correction, and CI/CD recovery.',

      problem:
        'CI/CD pipeline failures caused by syntax errors, dependency conflicts, incorrect configurations, and failing tests require developers to manually inspect logs, identify problems, modify code, and rerun pipelines. EagleEye CI automates this process through repository analysis, Docker-based testing, AI-generated fixes, and GitHub integration.',

      audience:
        'Software developers, DevOps engineers, development teams, and organizations looking to automate debugging workflows and improve CI/CD pipeline reliability.'
    },

    features: [
      {
        title: 'Automated Repository Analysis',
        description:
          'Clones GitHub repositories, detects supported programming languages, identifies dependency files, and automatically determines installation and test execution commands.'
      },
      {
        title: 'Docker-Based Test Execution',
        description:
          'Runs project tests inside isolated Docker containers with restricted network access, resource limits, and controlled filesystem permissions.'
      },
      {
        title: 'Intelligent Failure Classification',
        description:
          'Analyzes test execution output using regex-based classification to identify syntax, logic, linting, type, import, and indentation-related failures.'
      },
      {
        title: 'AI-Powered Code Fix Generation',
        description:
          'Integrates NVIDIA Qwen 2.5 Coder through its API to analyze failing source files and generate corrected code automatically.'
      },
      {
        title: 'Automated Git Operations',
        description:
          'Applies generated patches, creates dedicated fix branches, commits changes, and pushes corrected code to GitHub without modifying the main branch.'
      },
      {
        title: 'CI/CD Retry & Verification',
        description:
          'Repeats the testing and fixing process within a configurable retry limit and monitors GitHub Actions to verify pipeline execution.'
      },
      {
        title: 'Real-Time Monitoring Dashboard',
        description:
          'Provides an interactive dashboard with execution statistics, failure reports, applied fixes, and a detailed CI/CD execution timeline.'
      },
      {
        title: 'Live Execution Updates',
        description:
          'Uses Server-Sent Events to stream agent progress and execution events to the frontend while a healing run is active.'
      }
    ],

    techStack: {
      Frontend: [
        'Next.js 14',
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Zustand',
        'Lucide React'
      ],

      Backend: [
        'Node.js',
        'TypeScript',
        'Express.js 5',
        'REST APIs',
        'Axios'
      ],

      'AI & Automation': [
        'NVIDIA Qwen 2.5 Coder 32B',
        'LLM API Integration',
        'Regex-Based Failure Classification',
        'Multi-Agent Architecture',
        'Automated Code Correction'
      ],

      'DevOps & Integrations': [
        'Docker',
        'Git',
        'GitHub API',
        'Octokit',
        'GitHub Actions',
        'simple-git',
        'Server-Sent Events'
      ],

      'Other Tools & Services': [
        'dotenv',
        'Railway',
        'Structured Logging',
        'Retry Mechanism'
      ]
    },

    implementation: [
      {
        title: 'Multi-Agent Architecture',
        description:
          'Developed a modular agent architecture consisting of RepoAnalyzerAgent for repository inspection, FailureClassifierAgent for identifying errors, FixGeneratorAgent for generating AI-powered corrections, and an Orchestrator for coordinating the complete healing workflow.'
      },
      {
        title: 'Repository Analysis & Test Execution',
        description:
          'Uses simple-git to clone repositories, detect supported programming languages, and determine dependency installation and test commands. DockerService executes tests inside isolated containers with security and resource restrictions.'
      },
      {
        title: 'Failure Detection & Classification',
        description:
          'Implements a regex-based failure classification engine with multiple error patterns to identify linting, syntax, logic, type, import, and indentation-related issues from raw test output.'
      },
      {
        title: 'LLM-Based Code Correction',
        description:
          'Integrates NVIDIA Qwen 2.5 Coder 32B through an API to analyze source files and generate corrected code. Includes response validation, output sanitization, and retry handling for reliable fix generation.'
      },
      {
        title: 'Automated GitHub Integration',
        description:
          'Uses Octokit and simple-git to manage repository operations, create dedicated AI fix branches, apply patches, commit and push changes, and interact with GitHub Actions workflows.'
      },
      {
        title: 'Orchestration & Retry Pipeline',
        description:
          'Coordinates the complete process through an iterative healing loop: repository cloning, Docker-based testing, failure classification, AI fix generation, patch application, Git operations, and subsequent verification.'
      },
      {
        title: 'Real-Time Dashboard & Monitoring',
        description:
          'Built a Next.js dashboard using Zustand for application state management. Displays execution statistics, detected failures, generated fixes, and CI/CD timelines, with Server-Sent Events for live progress updates.'
      }
    ],

    challenges: [
      {
        challenge: 'Identifying different types of failures from raw test output',
        solution:
          'Developed a regex-based failure classification engine with multiple patterns to recognize common programming and testing errors and extract relevant file and line information.'
      },
      {
        challenge: 'Generating accurate code corrections automatically',
        solution:
          'Integrated NVIDIA Qwen 2.5 Coder 32B to analyze failing source files and generate corrected code, with response sanitization and retry mechanisms.'
      },
      {
        challenge: 'Executing untrusted repository code safely',
        solution:
          'Implemented Docker-based sandboxed test execution with disabled network access, memory and CPU limits, read-only filesystem restrictions, and controlled writable directories.'
      },
      {
        challenge: 'Managing repeated failures during automated healing',
        solution:
          'Implemented an orchestrator-driven retry loop that repeats testing, failure classification, fix generation, and verification until tests pass or the configured retry limit is reached.'
      },
      {
        challenge: 'Preventing automated changes from affecting the main branch',
        solution:
          'Implemented dedicated AI fix branches and automated Git operations to isolate generated changes before pushing them to GitHub.'
      },
      {
        challenge: 'Providing visibility into long-running agent operations',
        solution:
          'Integrated Server-Sent Events and an interactive dashboard to stream execution progress, display healing timelines, and monitor generated fixes in real time.'
      }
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
