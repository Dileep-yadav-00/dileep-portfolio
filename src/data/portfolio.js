import {
  Terminal,
  Braces,
  Database,
  FileCode2,
  Palette,
  Server,
  Route,
  FileCode,
  Leaf,
  Sigma,
  Table2,
  BarChart3,
  GitBranch,
  Github,
  Code2,
  Wrench,
  Layers,
  Cpu,
} from 'lucide-react'

import rentnearImg from '../assets/projects/rentnear.svg'
import powerfitImg from '../assets/projects/powerfit.svg'
import expenseTrackerImg from '../assets/projects/expense-tracker.svg'
import ticTacToeImg from '../assets/projects/tic-tac-toe.svg'
import calculatorImg from '../assets/projects/calculator.svg'
import analogClockImg from '../assets/projects/analog-clock.svg'
import musicPlayerImg from '../assets/projects/music-player.svg'
import amazonCloneImg from '../assets/projects/amazon-clone.svg'
import restaurantAppImg from '../assets/projects/restaurant-app.svg'

export const profile = {
  name: 'Dileep',
  roleTitle: 'Aspiring Software Developer',
  photo: '/profile.jpg',
  degree: 'B.Tech – Computer Science',
  cgpa: '8.1',
  location: 'Lucknow, Uttar Pradesh, India',
  status: 'Student / Fresher, looking for internships',
  careerGoal: 'Software Developer',
  email: 'dileepyadav27032004@gmail.com',
  phone: '+91 7905056818',
  linkedin: 'https://www.linkedin.com/in/dileep-yadav-babb9b329',
  github: 'https://github.com/Dileep-yadav-00',
  resumeUrl: '', // Add your resume PDF path or link here, e.g. '/resume.pdf'
  intro:
    'I am a Computer Science student passionate about Software Development, Web Development, Python Programming and Full Stack Development. I enjoy building practical projects, solving programming problems and learning new technologies. I am continuously improving my technical skills and looking for internship opportunities to gain real-world industry experience.',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const aboutHighlights = [
  {
    title: 'Software & Full Stack Focus',
    description:
      'Building end-to-end web applications using HTML, CSS, JavaScript, Node.js, Express.js, EJS, MySQL, and MongoDB.',
  },
  {
    title: 'Python & Problem Solving',
    description:
      'Writing clean Python scripts and exploring data handling and visualization with NumPy, Pandas, and Matplotlib.',
  },
  {
    title: 'Internship Readiness',
    description:
      'Continuously strengthening core computer science fundamentals and seeking an internship to contribute to real-world engineering teams.',
  },
]

export const education = {
  degree: 'B.Tech – Computer Science',
  cgpa: '8.1',
  collegeName: 'G.C.R.G. Group of Institution',
  graduationYear: '2027',
  location: 'Lucknow, Uttar Pradesh, India',
  status: 'Currently Pursuing',
}

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: Terminal,
    description: 'Core languages for application logic, scripting, and querying.',
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'JavaScript', icon: Braces },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Layers,
    description: 'Structuring, styling, and adding interactivity to web interfaces.',
    skills: [
      { name: 'HTML5', icon: FileCode2 },
      { name: 'CSS3', icon: Palette },
      { name: 'JavaScript', icon: Braces },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    description: 'Server-side routing, middleware, and dynamic template rendering.',
    skills: [
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Route },
      { name: 'EJS', icon: FileCode },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: Database,
    description: 'Relational and document-oriented data storage and management.',
    skills: [
      { name: 'MySQL', icon: Database },
      { name: 'MongoDB', icon: Leaf },
    ],
  },
  {
    id: 'python-libraries',
    title: 'Python Libraries',
    icon: Cpu,
    description: 'Numerical computing, tabular data processing, and plotting.',
    skills: [
      { name: 'NumPy', icon: Sigma },
      { name: 'Pandas', icon: Table2 },
      { name: 'Matplotlib', icon: BarChart3 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    description: 'Development environment, version control, and database tooling.',
    skills: [
      { name: 'VS Code', icon: Code2 },
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: Github },
      { name: 'MySQL Workbench', icon: Database },
    ],
  },
]

export const projects = [
  {
    id: 'rentnear',
    title: 'RentNear – Rental Marketplace',
    description:
      'A full-stack rental marketplace web application for browsing listings, viewing property details, and managing rental bookings.',
    tech: ['Node.js', 'Express.js', 'EJS', 'MongoDB'],
    image: rentnearImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'powerfit',
    title: 'PowerFit – Gym Website',
    description:
      'A responsive fitness and gym website showcasing workout programs, membership plans, and trainer highlights.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: powerfitImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    description:
      'An expense management application to record income and expenses, track category-wise spending, and monitor balance.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    image: expenseTrackerImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe Game',
    description:
      'An interactive two-player Tic Tac Toe game with win/draw detection, turn indicators, and instant board reset.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: ticTacToeImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'js-calculator',
    title: 'JavaScript Calculator',
    description:
      'A clean digital calculator supporting standard arithmetic operations, clear/delete controls, and responsive input.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: calculatorImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'analog-clock',
    title: 'Analog Clock',
    description:
      'A real-time analog clock synchronized with system time, featuring smooth hour, minute, and second hand rotations.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: analogClockImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'music-player-clone',
    title: 'Spotify / NCS Music Player Clone',
    description:
      'A web-based music player interface inspired by Spotify and NCS with playlist tracks, play/pause controls, and progress bar.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: musicPlayerImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'amazon-clone',
    title: 'Amazon Clone',
    description:
      'An e-commerce storefront clone replicating navigation, search bar, promotional banners, and product category grids.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: amazonCloneImg,
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'restaurant-management',
    title: 'Restaurant Management Application',
    description:
      'A web application designed to manage restaurant menus, customer orders, and table billing workflows.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'EJS'],
    image: restaurantAppImg,
    liveUrl: '',
    githubUrl: '',
  },
]
