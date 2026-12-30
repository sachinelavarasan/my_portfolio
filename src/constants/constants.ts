import {
  Achievement,
  Certification,
  Experience,
  Highlight,
  NavItem,
  Profile,
  Project,
  SkillGroup,
  Stat,
} from "../types";

export const profile: Profile = {
  name: "Elavarasan Murugesan",
  role: "Senior Full Stack Developer",
  headline: { start: "I build", end: "that stay fast." },
  tagline:
    "Senior Full Stack Developer building secure, scalable APIs and SaaS platforms, plus web, mobile and desktop apps.",
  about:
    "I'm a Senior Full Stack Developer with 5+ years of experience building secure, scalable SaaS products used in real production environments. My strength is backend engineering with Node.js, NestJS and TypeScript: I design clean APIs, implement role-based access control and OAuth, and optimise PostgreSQL, MySQL and MongoDB databases. I also build web, mobile and desktop apps.",
  builds: [
    { label: "API", headline: "APIs", value: "Node.js, NestJS, Express" },
    { label: "Web", headline: "web apps", value: "Next.js, React, Angular" },
    { label: "Mobile", headline: "mobile apps", value: "React Native, Expo" },
    { label: "Desktop", headline: "desktop apps", value: "Electron, React" },
  ],
  facts: [
    { label: "Based in", value: "Karur, Tamil Nadu, India" },
    { label: "Currently", value: "Bititude Technologies, remote" },
    { label: "Education", value: "Muthayammal Engineering College" },
  ],
  email: "sachinelavarasan321@gmail.com",
  resume:
    "https://drive.google.com/uc?export=download&id=1Qat_-fr42dCo4vnTJgn5nuINmB6iOwy6",
  socials: {
    github: "https://github.com/sachinelavarasan",
    linkedin: "https://www.linkedin.com/in/elavarasan-murugesan",
    devto: "https://dev.to/sachinelavarasan",
  },
};

// Proof points in the bento grid at the top of the page
export const heroHighlights: Highlight[] = [
  {
    value: "Live",
    label: "Expensify, my expense tracker, is on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.sachinelavarasan.expensify",
  },
  { value: "40%", label: "faster API responses at Bititude" },
  { value: "5+", label: "years building production software" },
];

// Page sections, in order. Used by the navbar, command palette and terminal.
// The wide navbar only shows the ones marked inBar; the phone menu, palette and terminal list all.
export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience", inBar: true },
  { id: "projects", label: "Projects", inBar: true },
  { id: "github", label: "GitHub" },
  { id: "playground", label: "API" },
  { id: "tech", label: "Tech Stack" },
  { id: "achievements", label: "Achievements" },
  // left out until the first post is published
  { id: "blog", label: "Blog", inBar: true },
  { id: "contact", label: "Contact", inBar: true },
];

// Shown left, right, left, right down the page
export const projects: Project[] = [
  {
    title: "KanakkuKit",
    description:
      "A personal finance app and the successor to Expensify. The Android app is local-first: entries live in an encrypted SQLite database and work offline, with no account needed. Signing in adds sync between phones and a web dashboard. Covers budgets, savings goals, debts, recurring bills, reports, and AI quick add.",
    cover: { src: "/projectImage/covers/kanakkukit.webp", width: 1695, height: 1139, kind: "device", from: "#4C5FD5", to: "#1F2A66" },
    tags: [
      "Expo",
      "React Native",
      "Next.js",
      "TypeScript",
      "SQLite",
      "Drizzle ORM",
      "Turborepo",
    ],
    live: "https://kanakkukit.vercel.app",
    featured: true,
    summary:
      "A local-first personal finance app for Android with an encrypted offline database, plus a Next.js web dashboard.",
    id: 8,
    type: "project",
  },
  {
    title: "Thrumwell",
    description:
      "A local-first nutrition and fitness tracker for Android. Snap a meal and Gemini estimates the items and macros, then log it alongside workouts, body weight, and Health Connect activity. Includes food search, barcode scanning, reports, and backups, with a small NestJS gateway for the AI calls.",
    cover: { src: "/projectImage/covers/thrumwell.webp", width: 1059, height: 880, kind: "banner", from: "#0B3B2E", to: "#04211A" },
    tags: ["Expo", "React Native", "TypeScript", "SQLite", "NestJS", "Gemini"],
    source: "https://github.com/sachinelavarasan/Thrumwell",
    summary:
      "A local-first nutrition and fitness tracker for Android that estimates meals from a photo with Gemini.",
    id: 9,
    type: "project",
  },
  {
    title: "LendsLog",
    description:
      "A cross-platform app to track money lent and borrowed, built with Expo and React Native. Features real-time updates, reminders, and organized transaction management. Runs on Android",
    cover: { src: "/projectImage/covers/lendslog.webp", width: 1131, height: 1191, kind: "phones", from: "#D9A32A", to: "#5B3A0A" },
    tags: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
      "Redux Toolkit",
      "Firebase",
      "React Hook Form"
    ],
    source: "https://github.com/sachinelavarasan/lendslog",
    id: 6,
    type: "project",
    demo: "https://drive.google.com/file/d/1LSHHHV57Cze7nOQE6MQDZS6_RmB-5UFc/view?usp=sharing"
  },
  {
    title: "Expensify – Full Stack Expense Tracker",
    description:
      "A full stack expense tracking product, live on Google Play. Mobile app built with Expo, React Native, and TypeScript, with budgets, debts and loans, recurring transactions, stats dashboard, Excel import/export, and push notifications. Backend API built with NestJS, PostgreSQL, and Drizzle ORM, featuring JWT auth with OTP verification, cron jobs, rate limiting, and Swagger docs, deployed on Vercel.",
    cover: { src: "/projectImage/covers/expensify-blue.webp", width: 1131, height: 1211, kind: "phones", from: "#A5B4FC", to: "#4338CA" },
    tags: [
      "Expo",
      "React Native",
      "TypeScript",
      "React Query",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
    ],
    source:
      "https://github.com/sachinelavarasan/expensify",
    apiSource: "https://github.com/sachinelavarasan/expensify-api",
    playStore:
      "https://play.google.com/store/apps/details?id=com.sachinelavarasan.expensify",
    badge: "Live on Google Play",
    summary:
      "A full stack expense tracker live on Google Play: an Expo + React Native app backed by a NestJS, PostgreSQL and Drizzle API.",
    id: 7,
    type: "project",
    demo: "https://drive.google.com/file/d/1Tj7eqEl7zg9TbyZuOpYgxO-ytLxkjF_y/view?usp=sharing"
  },
  {
    title: "Learn Tech",
    description:
      "A course platform where anyone can teach what they know and learn from others at low cost. Built with Next.js, Prisma, and MySQL.",
    cover: { src: "/projectImage/covers/learn-tech.webp", width: 1620, height: 839, kind: "browser", from: "#38BDF8", to: "#4338CA" },
    tags: [
      "Next Js",
      "Tailwind css",
      "Prisma",
      "Mysql",
    ],
    source:
      "https://github.com/sachinelavarasan/course-platform",
    id: 3,
    type: "project",
    live: "https://course-platform-xi-red.vercel.app",
  },
  {
    title: "Shopping Cart",
    description:
      "A Flutter app with Google and email sign-in through Firebase Authentication. Built with GetX and Get Storage, and small enough to reuse as an authentication starter.",
    cover: { src: "/projectImage/covers/shopping-cart.webp", width: 1131, height: 1070, kind: "phones", from: "#38BDF8", to: "#1D4ED8" },
    tags: [
      "Flutter",
      "Getx",
      "Get Storage",
      "Firebase",
    ],
    source:
      "https://github.com/sachinelavarasan/flutter_firebaseauth",
    id: 5,
    type: "project",
  },
  {
    title: "Food Order App",
    description:
      "A food ordering app built with React Native, using Expo geolocation for the customer's location and Sanity CMS as the backend.",
    cover: { src: "/projectImage/covers/food-order.webp", width: 612, height: 1040, kind: "phone", from: "#FB923C", to: "#BE123C" },
    tags: [
      "React Native",
      "Sanity Io",
      "Tailwind css",
      "Redux",
    ],
    source:
      "https://github.com/sachinelavarasan/ReactNative-SanityIo",
    id: 2,
    type: "project",
  },
  {
    title: "Restaurant Table Booking",
    description:
      "A full stack restaurant app where guests reserve tables for events and leave comments about the food. React and Redux Toolkit on the front end, with a Node.js, Express, and MySQL API behind it.",
    cover: { src: "/projectImage/covers/table-booking.webp", width: 1620, height: 861, kind: "browser", from: "#2DD4BF", to: "#155E75" },
    tags: [
      "React",
      "Redux toolkit",
      "Express",
      "Mysql",
      "Node",
      "Bookshelf js",
    ],
    source:
      "https://github.com/sachinelavarasan/RestaurantTableBooking-REACT-NODE",

    id: 1,
    type: "project",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    skills: [
      { name: "Node.js", image: "/skills/node-icon.svg" },
      { name: "NestJS", image: "/skills/nestjs-icon.svg" },
      { name: "Express", image: "/skills/express-icon.svg", tone: "dark" },
      { name: "TypeScript", image: "/skills/typescript-icon.svg" },
      { name: "Socket.IO", image: "/skills/socketio-icon.svg", tone: "light" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", image: "/skills/postgres-icon.svg" },
      { name: "MySQL", image: "/skills/mysql-icon.svg" },
      { name: "MongoDB", image: "/skills/mongodb-icon.svg" },
      { name: "Drizzle ORM", image: "/skills/drizzle-icon.svg", tone: "light" },
      { name: "Prisma", image: "/skills/prisma-icon.svg", tone: "light" },
      { name: "Knex", image: "/skills/knex-icon.svg" },
    ],
  },
  {
    category: "Web, Mobile & Desktop",
    skills: [
      { name: "React", image: "/skills/react-js-icon.svg" },
      { name: "Redux Toolkit", image: "/skills/redux-icon.svg" },
      { name: "React Query", image: "/skills/react-query-icon.svg" },
      { name: "Next.js", image: "/skills/nextjs-icon.svg", tone: "dark" },
      { name: "Angular", image: "/skills/angular-icon.svg" },
      { name: "Tailwind CSS", image: "/skills/tailwind-icon.svg" },
      { name: "React Native", image: "/skills/react-native-icon.svg" },
      { name: "Expo", image: "/skills/expo-icon.svg" },
      { name: "Electron", image: "/skills/electron-icon.svg" },
    ],
  },
  {
    category: "DevOps & Tooling",
    skills: [
      { name: "Docker", image: "/skills/docker-icon.svg" },
      { name: "Vitest", image: "/skills/vitest-icon.svg" },
      { name: "Firebase", image: "/skills/firebase-icon.svg" },
      { name: "GitHub", image: "/skills/github-icon.svg", tone: "dark" },
    ],
  },
];


export const experiences: Experience[] = [
  {
    title: "Senior Software Engineer",
    company: "Bititude Technologies",
    location: "Kozhikode, Kerala, India",
    period: "Aug 2024 - Present",
    description: [
      "Built scalable REST APIs with Node.js and NestJS for enterprise web and mobile platforms",
      "Led migration of the production backend from Express.js to NestJS",
      "Moved the codebase to a monorepo with a Docker-based setup",
      "Migrated the test suite to Vitest",
      "Optimised database queries and added API rate limiting, reducing API response times by 40%",
      "Built real-time chat, QR interactions, and live status updates with Socket.IO",
      "Integrated REF App (HRA) and PageUp to automate passport, visa, and compliance checks",
    ],
  },
  {
    title: "Software Engineer",
    company: "Bititude Technologies",
    location: "Kerala, India",
    period: "Mar 2021 - Aug 2024",
    description: [
      "Designed and built REST APIs with Node.js and Express for production web and mobile apps",
      "Developed backend services for enterprise applications",
      "Built user management and reporting modules",
    ],
  },
  {
    title: "Junior PHP Developer",
    company: "Gnanaguru Technologies",
    location: "Coimbatore, Tamil Nadu, India",
    period: "Dec 2020 - Feb 2021",
    description: [
      "Contributed to the development of a vehicle insurance renewal application",
      "Worked with PHP, JavaScript, AJAX, and MySQL",
      "Implemented form processing and validation",
    ],
  },
];


export const achievements: Achievement[] = [
  {
    id: 0,
    icon: "trophy",
    title: "Year of Excellence Award",
    meta: "Bititude · 2024",
    description:
      "Recognized for consistent outstanding performance, technical excellence, and valuable contribution to the organization.",
  },
  {
    id: 1,
    icon: "medal",
    title: "Monthly Performer Award",
    meta: "Bititude · January 2025",
    description:
      "Awarded for exceptional performance, productivity, and successful delivery of key project milestones.",
  },
  {
    id: 2,
    icon: "calendar-check",
    title: "Perfect Attendance Award",
    meta: "Bititude · 2024",
    description:
      "Recognized for maintaining perfect attendance and demonstrating strong professional commitment and reliability.",
  },
];

export const stats: Stat[] = [
  { id: 0, number: "5+", label: "Years of Experience" },
  { id: 1, number: "6+", label: "Production Projects" },
  { id: 2, number: "7+", label: "Personal Projects" },
  { id: 3, number: "20+", label: "Technologies" },
];

export const certifications: Certification[] = [
  {
    id: 4,
    title: "Ultimate AWS Certified Cloud Practitioner CLF-C02 (course)",
    issuer: "Udemy",
    date: "10/2026",
    description: "Certificate of completion for a 14.5 hour course by Stephane Maarek, preparing for the AWS CLF-C02 exam.",
    link: "https://www.udemy.com/certificate/UC-b6d1d139-7bf2-4909-9c0c-9b5d54851060/",
  },
  {
    id: 0,
    title: "Socket.IO",
    issuer: "Udemy",
    date: "09/2022",
    link: "https://www.udemy.com/certificate/UC-39c4fbb2-f3e8-4c6b-92be-fd930a51ef81/",
  },
  {
    id: 1,
    title: "Python For Everybody",
    issuer: "Coursera",
    date: "06/2020",
    description: "The specialization certificate of Python",
    link: "https://www.coursera.org/account/accomplishments/specialization/VNUVSBCUSUL5",
  },
  {
    id: 2,
    title: "GoLang",
    issuer: "KodeKloud",
    date: "01/2026",
    description: "Beginner level certification covering Go fundamentals and core concepts.",
    link: "https://learn.kodekloud.com/certificate/031ca0b5-2fae-4de6-917d-c75b462fc170",
  },
  {
    id: 3,
    title: "Docker Training Course for the Absolute Beginner",
    issuer: "KodeKloud",
    date: "02/2026",
    description: "Beginner level certification with hands-on labs covering Docker fundamentals, containers, images, and deployment.",
    link: "https://learn.kodekloud.com/certificate/d12dca5b-859d-4610-a4a7-353066210282",
  },
];
