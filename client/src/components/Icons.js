import React from 'react';

// Professional SVG Icons inspired by AWS, Apple, and Google Workspace
export const Icons = {
  // Education & School Icons
  School: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3ZM5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" 
        fill={color}
      />
    </svg>
  ),

  // Dashboard Icons
  Dashboard: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M3 13H11V3H3V13ZM3 21H11V15H3V21ZM13 21H21V11H13V21ZM13 3V9H21V3H13Z" 
        fill={color}
      />
    </svg>
  ),

  // Attendance Icons
  CheckCircle: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" 
        fill={color}
      />
    </svg>
  ),

  ClipboardCheck: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19 3H14.82C14.4 1.84 13.3 1 12 1S9.6 1.84 9.18 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM12 3C12.55 3 13 3.45 13 4S12.55 5 12 5S11 4.55 11 4S11.45 3 12 3ZM10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" 
        fill={color}
      />
    </svg>
  ),

  // User & People Icons
  Users: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M16 4C18.21 4 20 5.79 20 8S18.21 12 16 12S12 10.21 12 8S13.79 4 16 4ZM16 14C18.67 14 22 15.34 22 18V20H10V18C10 15.34 13.33 14 16 14ZM8 4C10.21 4 12 5.79 12 8S10.21 12 8 12S4 10.21 4 8S5.79 4 8 4ZM8 14C10.67 14 14 15.34 14 18V20H2V18C2 15.34 5.33 14 8 14Z" 
        fill={color}
      />
    </svg>
  ),

  Person: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 12C14.21 12 16 10.21 16 8S14.21 4 12 4S8 5.79 8 8S9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" 
        fill={color}
      />
    </svg>
  ),

  // Technology Icons
  Camera: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 15C13.66 15 15 13.66 15 12S13.66 9 12 9S9 10.34 9 12S10.34 15 12 15ZM9 2L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4H16.83L15 2H9Z" 
        fill={color}
      />
    </svg>
  ),

  Fingerprint: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M17.81 4.47C17.73 4.47 17.65 4.45 17.58 4.41C15.66 3.42 13.38 3.42 11.46 4.41C11.39 4.45 11.31 4.47 11.23 4.47C10.74 4.47 10.34 4.87 10.34 5.36S10.74 6.25 11.23 6.25C11.31 6.25 11.39 6.23 11.46 6.19C12.85 5.5 14.41 5.5 15.8 6.19C15.87 6.23 15.95 6.25 16.03 6.25C16.52 6.25 16.92 5.85 16.92 5.36S16.52 4.47 17.81 4.47ZM12 1C8.27 1 5.18 4.04 5.18 7.89C5.18 9.4 5.68 10.84 6.6 12.03L12 19L17.4 12.03C18.32 10.84 18.82 9.4 18.82 7.89C18.82 4.04 15.73 1 12 1ZM12 11C10.34 11 9 9.66 9 8S10.34 5 12 5S15 6.34 15 8S13.66 11 12 11Z" 
        fill={color}
      />
    </svg>
  ),

  Scan: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M4 4H10V2H4C2.9 2 2 2.9 2 4V10H4V4ZM4 20V14H2V20C2 21.1 2.9 22 4 22H10V20H4ZM20 2H14V4H20V10H22V4C22 2.9 21.1 2 20 2ZM20 20H14V22H20C21.1 22 22 21.1 22 20V14H20V20ZM12 7C9.24 7 7 9.24 7 12S9.24 17 12 17S17 14.76 17 12S14.76 7 12 7ZM12 15C10.34 15 9 13.66 9 12S10.34 9 12 9S15 10.34 15 12S13.66 15 12 15Z" 
        fill={color}
      />
    </svg>
  ),

  // Reports & Analytics
  BarChart: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M5 9.2H7V19H5V9.2ZM10.6 5H12.4V19H10.6V5ZM16.2 13H18V19H16.2V13Z" 
        fill={color}
      />
    </svg>
  ),

  Download: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19 9H15L13 7H9C7.9 7 7 7.9 7 9V15C7 16.1 7.9 17 9 17H19C20.1 17 21 16.1 21 15V11C21 9.9 20.1 9 19 9ZM19 15H9V9H12.17L14.17 11H19V15ZM12 12L16 16H13V19H11V16H8L12 12Z" 
        fill={color}
      />
    </svg>
  ),

  // Action Icons
  Add: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" 
        fill={color}
      />
    </svg>
  ),

  Edit: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" 
        fill={color}
      />
    </svg>
  ),

  Delete: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z" 
        fill={color}
      />
    </svg>
  ),

  Refresh: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M17.65 6.35C16.2 4.9 14.21 4 12 4C7.58 4 4 7.58 4 12S7.58 20 12 20C15.73 20 18.84 17.45 19.73 14H17.65C16.83 16.33 14.61 18 12 18C8.69 18 6 15.31 6 12S8.69 6 12 6C13.66 6 15.14 6.69 16.22 7.78L13 11H20V4L17.65 6.35Z" 
        fill={color}
      />
    </svg>
  ),

  // Navigation Icons
  Menu: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z" 
        fill={color}
      />
    </svg>
  ),

  Close: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" 
        fill={color}
      />
    </svg>
  ),

  Logout: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M17 7L15.59 8.41L18.17 11H8V13H18.17L15.59 15.59L17 17L22 12L17 7ZM4 5H12V3H4C2.9 3 2 3.9 2 5V19C2 20.1 2.9 21 4 21H12V19H4V5Z" 
        fill={color}
      />
    </svg>
  ),

  // Status Icons
  Success: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" 
        fill={color}
      />
    </svg>
  ),

  Warning: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M1 21H23L12 2L1 21ZM13 18H11V16H13V18ZM13 14H11V10H13V14Z" 
        fill={color}
      />
    </svg>
  ),

  Error: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" 
        fill={color}
      />
    </svg>
  ),

  // Loading Spinner
  Loading: ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon icon-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 4V2C6.48 2 2 6.48 2 12H4C4 7.58 7.58 4 12 4Z" 
        fill={color}
      />
    </svg>
  ),

  // Theme Icons
  Sun: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 7C9.24 7 7 9.24 7 12S9.24 17 12 17S17 14.76 17 12S14.76 7 12 7ZM2 13H4C4.55 13 5 12.55 5 12S4.55 11 4 11H2C1.45 11 1 11.45 1 12S1.45 13 2 13ZM20 13H22C22.55 13 23 12.55 23 12S22.55 11 22 11H20C19.45 11 19 11.45 19 12S19.45 13 20 13ZM11 2V4C11 4.55 11.45 5 12 5S13 4.55 13 4V2C13 1.45 12.55 1 12 1S11 1.45 11 2ZM11 20V22C11 22.55 11.45 23 12 23S13 22.55 13 22V20C13 19.45 12.55 19 12 19S11 19.45 11 20Z" 
        fill={color}
      />
    </svg>
  ),

  Moon: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M21 12.79A9 9 0 1111.21 3A7 7 0 0021 12.79Z" 
        fill={color}
      />
    </svg>
  ),

  // Calendar Icon
  Calendar: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H12V15H7V10Z" 
        fill={color}
      />
    </svg>
  ),

  // Hand Icon
  Hand: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M18 24H6C4.89 24 4 23.11 4 22V11C4 9.89 4.89 9 6 9H7V7C7 5.89 7.89 5 9 5S11 5.89 11 7V9H13V6C13 4.89 13.89 4 15 4S17 4.89 17 6V9H18C19.11 9 20 9.89 20 11V22C20 23.11 19.11 24 18 24ZM6 11V22H18V11H17V6C17 6 17 6 15 6S13 6 13 6V9H11V7C11 7 11 7 9 7S7 7 7 7V9H6V11Z" 
        fill={color}
      />
    </svg>
  ),

  // Phone Icon
  Phone: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" 
        fill={color}
      />
    </svg>
  ),

  // Info Icon
  Info: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM13 17H11V11H13V17ZM13 9H11V7H13V9Z" 
        fill={color}
      />
    </svg>
  ),


  // BookOpen Icon
  BookOpen: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M21 5C19.89 4.65 18.67 4.5 17.5 4.5C15.55 4.5 13.45 4.9 12 6C10.55 4.9 8.45 4.5 6.5 4.5C5.33 4.5 4.11 4.65 3 5C2.25 5.25 1.6 5.6 1 6V20.65C1 20.9 1.25 21.15 1.5 21.15C1.6 21.15 1.65 21.1 1.75 21.1C2.95 20.65 4.15 20.4 5.5 20.4C7.45 20.4 9.55 20.8 11 22C12.35 21.15 14.8 20.4 17.5 20.4C19.15 20.4 20.85 20.7 22.25 21.1C22.35 21.1 22.4 21.15 22.5 21.15C22.75 21.15 23 20.9 23 20.65V6C22.4 5.6 21.75 5.25 21 5ZM21 18.5C19.9 18.15 18.7 18 17.5 18C15.8 18 13.35 18.65 12 19.5V8C13.35 7.15 15.8 6.5 17.5 6.5C18.7 6.5 19.9 6.65 21 7V18.5Z" 
        fill={color}
      />
    </svg>
  ),

  // UserPlus Icon
  UserPlus: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M15 12C17.21 12 19 10.21 19 8S17.21 4 15 4S11 5.79 11 8S12.79 12 15 12ZM6 10V7H4V10H1V12H4V15H6V12H9V10H6ZM15 14C12.33 14 7 15.34 7 18V20H23V18C23 15.34 17.67 14 15 14Z" 
        fill={color}
      />
    </svg>
  ),

  // Tag Icon
  Tag: ({ size = 24, color = 'currentColor', className = '', animate = false }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`icon ${animate ? 'icon-animate' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4S7 4.67 7 5.5S6.33 7 5.5 7ZM21.41 11.58L12.41 2.58C12.05 2.22 11.55 2 11 2H4C2.9 2 2 2.9 2 4V11C2 11.55 2.22 12.05 2.59 12.42L11.58 21.41C11.95 21.78 12.45 22 13 22S14.05 21.78 14.41 21.41L21.41 14.41C21.78 14.05 22 13.55 22 13S21.78 11.95 21.41 11.58Z" 
        fill={color}
      />
    </svg>
  ),

};

// Icon wrapper component for consistent styling
export const Icon = ({ 
  name, 
  size = 24, 
  color = 'currentColor', 
  className = '', 
  animate = false,
  onClick,
  style = {} 
}) => {
  const IconComponent = Icons[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <span 
      className={`icon-wrapper ${className} ${onClick ? 'icon-clickable' : ''}`}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style
      }}
    >
      <IconComponent 
        size={size} 
        color={color} 
        animate={animate}
      />
    </span>
  );
};

export default Icons;
