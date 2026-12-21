import type { Project } from '../types/content'

export const projects: Project[] = [
  {
    slug: 'loan-default-prediction',
    title: 'Loan Default Prediction',
    tagline: 'End-to-end credit-risk ML app with FastAPI and a React dashboard.',
    description:
      'An end-to-end loan default prediction project that trains a scikit-learn pipeline, serves predictions through FastAPI, and displays results in a React + Vite dashboard. Built as an educational project (not for real lending decisions).',
    category: 'AI/ML',
    groups: ['Personal Project', 'Machine Learning Project', 'Full Stack Project'],
    featured: true,
    tech: ['Python', 'scikit-learn', 'FastAPI', 'React', 'Vite', 'Pandas', 'NumPy'],
    highlights: [
      'Trains and evaluates a scikit-learn credit-risk model pipeline (repository includes training and model artifacts).',
      'Serves predictions through a FastAPI backend.',
      'Provides a React + Vite dashboard for entering inputs and viewing predictions.',
      'Includes tests and project documentation in the repository.',
    ],
    problemStatement:
      'Predict whether a loan applicant is likely to default using historical credit-risk data, while presenting the result through a usable web interface (educational use only).',
    objective:
      'Build a leakage-safe ML pipeline, serve predictions via an API, and provide a clear dashboard for model inputs and outputs.',
    features: [
      'Data preprocessing and model pipeline using scikit-learn.',
      'Saved model artifacts and training workflow in the repository.',
      'FastAPI endpoint for prediction serving.',
      'React + Vite dashboard for inputs and prediction results.',
      'Project README includes screenshots and evaluation details.',
    ],
    architecture: [
      'User enters loan/applicant details in the React (Vite) frontend.',
      'Frontend sends request to the FastAPI backend.',
      'Backend loads the trained scikit-learn model/pipeline and returns a prediction.',
      'UI displays the prediction result.',
    ],
    role: 'Personal GitHub repository (owner).',
    links: [
      { label: 'GitHub', href: 'https://github.com/Harini17072004/loan-default-prediction', kind: 'github' },
    ],
    image: { src: '/images/projects/loan-default-prediction/dashboard-overview.png', alt: 'Loan Default Prediction dashboard screenshot' },
    screenshots: [
      { src: '/images/projects/loan-default-prediction/dashboard-overview.png', alt: 'Loan Default Prediction dashboard overview screenshot', caption: 'Dashboard overview (from project repository).' },
      { src: '/images/projects/loan-default-prediction/prediction-result.png', alt: 'Loan Default Prediction result screen screenshot', caption: 'Prediction result view (from project repository).' },
      { src: '/images/projects/loan-default-prediction/dashboard-mobile.png', alt: 'Loan Default Prediction mobile dashboard screenshot', caption: 'Mobile view (from project repository).' },
    ],
  },
  {
    slug: 'vachik-voicelab',
    title: 'Vachik VoiceLab',
    tagline: 'Telugu text-to-speech studio powered by the Vachik Spanda ONNX model.',
    description:
      'A Telugu text-to-speech workspace that generates speech using the Vachik Spanda Telugu ONNX model. Includes a FastAPI backend and a browser UI for text input, playback, and WAV output.',
    category: 'Full-Stack',
    groups: ['Personal Project', 'Full Stack Project'],
    featured: true,
    tech: ['Python', 'FastAPI', 'ONNX Runtime', 'NumPy', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Generates WAV audio from Telugu text through a FastAPI endpoint.',
      'Uses an ONNX Runtime inference pipeline with local model files.',
      'Includes engine/health status endpoints and API validation (per repository).',
      'Repository includes tests for the API/runtime flow.',
    ],
    problemStatement:
      'Provide a simple way to generate Telugu speech from text using the Vachik Spanda ONNX model.',
    objective:
      'Create a local web studio with a FastAPI backend that performs ONNX-based TTS and returns playable WAV audio.',
    features: [
      'Telugu text input and audio generation workflow.',
      'FastAPI endpoints for TTS and engine/health status.',
      'ONNX Runtime + NumPy inference pipeline.',
      'Browser UI for playback and WAV download.',
      'Tests included in the repository.',
    ],
    architecture: [
      'User enters Telugu text in the browser UI.',
      'Frontend calls the FastAPI TTS endpoint.',
      'Backend runs ONNX Runtime inference using local model files.',
      'API returns generated WAV audio to the UI for playback/download.',
    ],
    role: 'Personal GitLab repository (owner; repository commit history includes Harini Dasari).',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini/vachik-voicelab', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/vachik-voicelab.svg', alt: 'Vachik VoiceLab project visual' },
    screenshots: [],
  },
  {
    slug: 'smart-tv-movie-explorer',
    title: 'Smart TV Movie Explorer',
    tagline: 'Movie and TV discovery app with D-pad navigation and a FastAPI backend.',
    description:
      'A Smart TV-oriented movie and TV show discovery application with a TV-friendly UI, remote/D-pad navigation, TMDB-backed data, search, details, and a persistent watchlist.',
    category: 'Full-Stack',
    groups: ['Personal Project', 'Full Stack Project'],
    featured: true,
    tech: ['React', 'Vite', 'FastAPI', 'SQLAlchemy', 'SQLite', 'TMDB API'],
    highlights: [
      'Supports movie and TV browsing, search, and detail views (per README).',
      'Implements remote/D-pad-friendly navigation patterns (per README).',
      'Uses FastAPI with SQLite/SQLAlchemy for watchlist persistence (per README).',
      'Includes English/Telugu/Hindi localization support (per README).',
    ],
    problemStatement:
      'Make movie and TV discovery comfortable on large screens with remote/D-pad style navigation.',
    objective:
      'Build a full-stack Smart TV browsing experience with TMDB data, search/details, and a persistent watchlist.',
    features: [
      'Trending/popular movie and TV browsing.',
      'Search, detail pages, and watchlist support.',
      'D-pad/remote-friendly navigation.',
      'FastAPI backend with SQLite/SQLAlchemy persistence.',
      'English, Telugu, and Hindi localization support.',
    ],
    architecture: [
      'React + Vite frontend renders the TV-friendly UI and handles navigation.',
      'Frontend requests media data from the FastAPI backend.',
      'Backend fetches TMDB data and manages watchlist persistence in SQLite.',
      'UI displays results, details, and watchlist state.',
    ],
    role: 'Personal GitLab repository (owner).',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini/smart-tv-movie-explorer', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/smart-tv.svg', alt: 'Smart TV Movie Explorer project visual' },
    screenshots: [],
  },
  {
    slug: 'corpus-intelligence',
    title: 'Corpus Intelligence',
    tagline: 'Personal project with backend and frontend components.',
    description:
      'Corpus Intelligence is a personal GitHub project with separate backend and frontend folders. It is kept separate from Corpus Client App and eHRS.',
    category: 'AI/ML',
    groups: ['Personal Project', 'Machine Learning Project'],
    featured: false,
    tech: ['Python'],
    highlights: [
      'Public GitHub repository contains backend and frontend directories.',
      'Personal repository under Harini Dasari\'s GitHub account.',
      'Separate from Corpus Client App and eHRS.',
    ],
    problemStatement:
      'Project problem statement is not documented in the public repository README.',
    objective:
      'Project objective is not documented in the public repository README.',
    features: [
      'Backend component present in repository.',
      'Frontend component present in repository.',
    ],
    architecture: [
      'Repository structure indicates backend/frontend separation.',
    ],
    role: 'Personal GitHub repository (owner).',
    links: [
      { label: 'GitHub', href: 'https://github.com/Harini17072004/corpus-intelligence', kind: 'github' },
    ],
    image: { src: '/images/projects/corpus-intelligence.svg', alt: 'Corpus Intelligence project visual' },
    screenshots: [],
  },
  {
    slug: 'driver-drowsiness-monitoring',
    title: 'Driver Drowsiness Monitoring System',
    tagline: 'Driver fatigue detection project using visual behavior and machine learning.',
    description:
      'A driver drowsiness monitoring project described as using visual behavior and machine learning to detect signs of driver fatigue. The public repository includes a Python implementation file and supporting project materials.',
    category: 'AI/ML',
    groups: ['Personal Project', 'Machine Learning Project'],
    featured: false,
    tech: ['Python'],
    highlights: [
      'Public repository includes DrowsinessDetector.py and supporting project files.',
      'Project is described as monitoring driver drowsiness using visual behavior and machine learning.',
      'Personal GitHub repository under Harini Dasari\'s account.',
    ],
    problemStatement:
      'Detect signs of driver drowsiness from visual behavior to help reduce fatigue-related driving risk.',
    objective:
      'Build a driver drowsiness monitoring system based on visual behavior analysis.',
    features: [
      'Python implementation file (DrowsinessDetector.py) in the repository.',
      'Supporting project document and run script included in the repository.',
    ],
    architecture: [
      'Repository contains a Python-based detection script and supporting files.',
    ],
    role: 'Personal GitHub repository (owner).',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Harini17072004/DRIVER-DROWSINESS-MONITORING-SYSTEM-USING-VISUAL-BEHAVIOUR-AND-MACHINE-LEARNING',
        kind: 'github',
      },
    ],
    image: { src: '/images/projects/drowsiness.svg', alt: 'Driver Drowsiness Monitoring System project visual' },
    screenshots: [],
  },
  {
    slug: 'vaani-android-smart-speaker',
    title: 'Vaani (Smart Speaker / IoT Guardian)',
    tagline: 'Privacy-first smart-speaker and IoT guardian project with multi-client architecture.',
    description:
      'A privacy-focused smart-speaker and IoT guardian project documented with a shared FastAPI backend, desktop web console, and Android client direction.',
    category: 'Full-Stack',
    groups: ['Personal Project', 'Full Stack Project'],
    featured: false,
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Kotlin', 'Jetpack Compose'],
    highlights: [
      'README documents a privacy-first, evidence-driven IoT/device audit concept.',
      'README documents a multi-client architecture (backend, desktop, Android).',
      'Public repository is under Harini Dasari\'s GitLab namespace.',
    ],
    problemStatement:
      'Help users understand and manage smart-home/IoT device behavior with privacy-first, evidence-based workflows (per project README).',
    objective:
      'Provide a multi-client system for inspection and safe, transparent device-management workflows (per project README).',
    features: [
      'Shared FastAPI backend (README).',
      'Desktop console and Android client direction (README).',
      'Privacy-focused, evidence-based workflow design (README).',
    ],
    architecture: [
      'FastAPI backend as shared service (README).',
      'Desktop (React/TypeScript) and Android (Kotlin/Jetpack Compose) client directions (README).',
    ],
    role: 'Personal GitLab repository (owner).',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini/vaani-android-smart-speaker', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/vaani.svg', alt: 'Vaani project visual' },
    screenshots: [],
  },
  {
    slug: 'droidlite',
    title: 'DroidLite',
    tagline: 'Privacy-first minimalist Android launcher built with Kotlin and Jetpack Compose.',
    description:
      'A minimalist, privacy-focused Android launcher project with app management and privacy-oriented features, built with Kotlin and Jetpack Compose.',
    category: 'Android',
    groups: ['Personal Project'],
    featured: false,
    tech: ['Kotlin', 'Jetpack Compose', 'Android', 'Material 3'],
    highlights: [
      'README documents launcher/app management functionality.',
      'README documents privacy-focused app auditing/debloating direction.',
      'Public repository is under Harini Dasari\'s GitLab namespace.',
    ],
    problemStatement:
      'Provide a lightweight, privacy-focused Android launcher experience with better control over apps and distractions (per project README).',
    objective:
      'Build a minimalist launcher with app management and privacy-focused features using modern Android development (per project README).',
    features: [
      'Launcher navigation and app management (README).',
      'Privacy/auditing-oriented feature direction (README).',
      'Indic language support direction (README).',
    ],
    architecture: [
      'Android application built with Kotlin and Jetpack Compose (README).',
    ],
    role: 'Personal GitLab repository (owner).',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini/droidlite', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/droidlite.svg', alt: 'DroidLite project visual' },
    screenshots: [],
  },
  {
    slug: 'corpus-client-app',
    title: 'Corpus Client App (Swecha Corpus)',
    tagline: 'Official Swecha Corpus web client (group project).',
    description:
      'The Corpus Client App is the official React + TypeScript + Vite web client for Swecha Corpus. It supports contribution workflows for media content and connects to the Corpus server API. This project is separate from Corpus Intelligence.',
    category: 'Open Source',
    groups: ['Open Source Contribution', 'Full Stack Project'],
    featured: false,
    tech: ['React', 'TypeScript', 'Vite', 'REST API'],
    highlights: [
      'Official web client for Swecha Corpus contributions (project README).',
      'Built with React + TypeScript + Vite (project README).',
      'Supports media contribution workflows and connects to the Corpus API (project README).',
    ],
    problemStatement:
      'Provide a web interface for users to contribute and manage corpus media content for the Swecha Corpus platform (project README).',
    objective:
      'Offer an accessible client app for corpus contribution workflows connected to the Corpus API (project README).',
    features: [
      'Media contribution workflow (README).',
      'Web client for Corpus platform interactions (README).',
      'React + TypeScript + Vite frontend (README).',
    ],
    architecture: [
      'React/Vite frontend client.',
      'Connects to Corpus server REST API (README).',
    ],
    role: 'Group project (Swecha Corpus). Listed separately from personal projects.',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/corpus/corpus-client-app', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/corpus-client-app.svg', alt: 'Corpus Client App project visual' },
    screenshots: [],
  },
  {
    slug: 'ehrs-frontend-vite',
    title: 'eHRS Frontend (Medical Camp)',
    tagline: 'Swecha medical-camp EHR frontend (group project).',
    description:
      'eHRS Frontend is the React + TypeScript + Vite frontend for the Electronic Health Record System medical camp application. This project is separate from Corpus Intelligence and the eHRS backend.',
    category: 'Open Source',
    groups: ['Open Source Contribution', 'Full Stack Project'],
    featured: false,
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'TanStack Query'],
    highlights: [
      'Frontend for EHRS medical camp workflows (project README).',
      'Uses React, TypeScript, Vite, Tailwind CSS, React Router, and TanStack Query (project README).',
      'Supports role-based application flows (project README).',
    ],
    problemStatement:
      'Provide a usable frontend for medical camp electronic health record workflows (project README).',
    objective:
      'Support camp staff roles and patient workflows through a web UI connected to the eHRS backend (project README).',
    features: [
      'Role-based UI flows (README).',
      'React Router navigation and API integration (README).',
      'Modern React/TypeScript/Vite frontend stack (README).',
    ],
    architecture: [
      'React + Vite frontend application.',
      'Communicates with the eHRS backend API (README).',
    ],
    role: 'Group project (HealthTech / Medical Camp). Listed separately from personal projects.',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/healthcare/medical-camp/ehrs-frontend-vite', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/ehrs-frontend.svg', alt: 'eHRS Frontend project visual' },
    screenshots: [],
  },
  {
    slug: 'ehrs-fastapi',
    title: 'eHRS Backend (Medical Camp)',
    tagline: 'Swecha medical-camp EHR FastAPI backend (group project).',
    description:
      'eHRS Backend is the FastAPI backend for the Electronic Health Record System for medical camps. This project is separate from Corpus Intelligence and the eHRS frontend.',
    category: 'Backend',
    groups: ['Open Source Contribution'],
    featured: false,
    tech: ['Python', 'FastAPI', 'REST API'],
    highlights: [
      'Backend API server for the EHRS medical camp system (project README).',
      'Built with FastAPI and organized into API/service/model/schema layers (project README).',
      'Supports medical-camp workflows exposed through API routes (README structure).',
    ],
    problemStatement:
      'Provide backend APIs and data handling for medical camp electronic health record operations (project README).',
    objective:
      'Expose API endpoints for EHRS workflows used by the medical camp frontend (project README).',
    features: [
      'FastAPI-based API routes (README structure).',
      'Service/model/schema backend organization (README).',
      'Medical-camp workflow endpoints (per README structure).',
    ],
    architecture: [
      'FastAPI application with API routers, services, models, and schemas (README).',
      'Used by the eHRS frontend as a separate backend service.',
    ],
    role: 'Group project (HealthTech / Medical Camp). Listed separately from personal projects.',
    links: [
      { label: 'GitLab', href: 'https://code.swecha.org/healthcare/medical-camp/ehrs-fastapi', kind: 'gitlab' },
    ],
    image: { src: '/images/projects/ehrs-backend.svg', alt: 'eHRS Backend project visual' },
    screenshots: [],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
