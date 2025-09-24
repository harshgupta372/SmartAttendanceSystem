import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Icon } from './Icons';

const ThemeToggle = ({ className = '', style = {} }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`theme-toggle ${className}`}
      style={{
        background: 'transparent',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius)',
        padding: 'var(--spacing-sm)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
        color: 'var(--text-secondary)',
        width: '40px',
        height: '40px',
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
      onMouseEnter={(e) => {
        e.target.style.background = 'var(--background-color)';
        e.target.style.borderColor = 'var(--primary-color)';
        e.target.style.color = 'var(--primary-color)';
        e.target.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        e.target.style.background = 'transparent';
        e.target.style.borderColor = 'var(--border-color)';
        e.target.style.color = 'var(--text-secondary)';
        e.target.style.transform = 'scale(1)';
      }}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div
        style={{
          position: 'relative',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Sun Icon */}
        <div
          style={{
            position: 'absolute',
            transition: 'all 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)',
            transform: isDarkMode ? 'rotate(-90deg) scale(0)' : 'rotate(0deg) scale(1)',
            opacity: isDarkMode ? 0 : 1
          }}
        >
          <Icon name="Sun" size={20} animate={!isDarkMode} />
        </div>
        
        {/* Moon Icon */}
        <div
          style={{
            position: 'absolute',
            transition: 'all 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)',
            transform: isDarkMode ? 'rotate(0deg) scale(1)' : 'rotate(90deg) scale(0)',
            opacity: isDarkMode ? 1 : 0
          }}
        >
          <Icon name="Moon" size={20} animate={isDarkMode} />
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
