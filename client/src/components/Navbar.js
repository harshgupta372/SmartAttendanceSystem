import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icons';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [customProfilePic, setCustomProfilePic] = useState(null);
  const profileDropdownRef = useRef(null);
  const fileInputRef = useRef(null);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  // Generate profile picture based on username
  const getProfilePicture = (username) => {
    // Check for custom uploaded picture first
    const customPic = localStorage.getItem(`profilePic_${username}`);
    if (customPic) {
      return customPic;
    }
    
    // Fallback to default pictures
    const profilePics = {
      'vaibhav': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format',
      'harsh': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format',
      'luxyduxy': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format',
      'teacher': 'https://images.unsplash.com/photo-1494790108755-2616c9c0e6e3?w=150&h=150&fit=crop&crop=face&auto=format'
    };
    return profilePics[username] || null;
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target.result;
        setCustomProfilePic(imageDataUrl);
        // Save to localStorage
        localStorage.setItem(`profilePic_${user.username}`, imageDataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeCustomPicture = () => {
    localStorage.removeItem(`profilePic_${user.username}`);
    setCustomProfilePic(null);
  };

  const profilePic = getProfilePicture(user.username);

  // Load custom profile picture on component mount
  useEffect(() => {
    const savedPic = localStorage.getItem(`profilePic_${user.username}`);
    if (savedPic) {
      setCustomProfilePic(savedPic);
    }
  }, [user.username]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav style={{
      background: 'var(--surface-color)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        minHeight: '64px'
      }}>
        {/* Logo */}
        <Link 
          to="/dashboard" 
          style={{
            fontSize: '20px',
            fontWeight: '500',
            color: 'var(--text-primary)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)'
          }}
        >
          <Icon name="School" size={24} color="var(--primary-color)" animate={true} />
          Smart Attendance
        </Link>

        {/* Desktop Navigation */}
        <div style={{
          display: 'flex',
          gap: 'var(--spacing-xs)',
          alignItems: 'center'
        }}>
          <div style={{
            display: window.innerWidth > 768 ? 'flex' : 'none',
            gap: 'var(--spacing-xs)',
            alignItems: 'center'
          }}>
            <Link 
              to="/dashboard" 
              style={{
                color: isActive('/dashboard') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                fontWeight: '500',
                fontSize: '14px',
                backgroundColor: isActive('/dashboard') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)'
              }}
            >
              <Icon name="Dashboard" size={16} />
              Dashboard
            </Link>
            
            <Link 
              to="/attendance" 
              style={{
                color: isActive('/attendance') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                fontWeight: '500',
                fontSize: '14px',
                backgroundColor: isActive('/attendance') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)'
              }}
            >
              <Icon name="ClipboardCheck" size={16} />
              Attendance
            </Link>

            {user.role === 'admin' && (
              <Link 
                to="/students" 
                style={{
                  color: isActive('/students') ? 'var(--primary-color)' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  padding: 'var(--spacing-sm) var(--spacing-md)',
                  borderRadius: 'var(--border-radius)',
                  transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                  fontWeight: '500',
                  fontSize: '14px',
                  backgroundColor: isActive('/students') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-xs)'
                }}
              >
                <Icon name="Users" size={16} />
                Students
              </Link>
            )}

            <Link 
              to="/reports" 
              style={{
                color: isActive('/reports') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                fontWeight: '500',
                fontSize: '14px',
                backgroundColor: isActive('/reports') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)'
              }}
            >
              <Icon name="BarChart" size={16} />
              Reports
            </Link>
          </div>

          {/* User Info & Logout */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-md)',
            marginLeft: 'var(--spacing-md)'
          }}>
            {/* Profile Section with Dropdown */}
            <div ref={profileDropdownRef} style={{ position: 'relative' }}>
              <div 
                onClick={toggleProfileDropdown}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)',
                  cursor: 'pointer',
                  padding: 'var(--spacing-xs)',
                  borderRadius: 'var(--border-radius)',
                  transition: 'background-color 0.2s ease',
                  backgroundColor: isProfileDropdownOpen ? 'var(--background-color)' : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (!isProfileDropdownOpen) {
                    e.currentTarget.style.backgroundColor = 'var(--background-color)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isProfileDropdownOpen) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: user.role === 'admin' ? 'var(--primary-color)' : 'var(--secondary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '2px solid var(--border-color)',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  {profilePic ? (
                    <img 
                      src={profilePic} 
                      alt={user.username}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '50%'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <Icon 
                    name="User" 
                    size={18} 
                    color="white" 
                    style={{ display: profilePic ? 'none' : 'flex' }}
                  />
                </div>
                <div style={{
                  display: window.innerWidth > 480 ? 'block' : 'none'
                }}>
                  <div style={{ 
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    lineHeight: '1.2'
                  }}>
                    {user.username}
                  </div>
                  <div style={{ 
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    textTransform: 'capitalize'
                  }}>
                    {user.role}
                  </div>
                </div>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  color="var(--text-secondary)"
                  style={{
                    transform: isProfileDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease'
                  }}
                />
              </div>

              {/* Profile Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: 'var(--spacing-xs)',
                  backgroundColor: 'var(--surface-color)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-3)',
                  minWidth: '200px',
                  zIndex: 1001,
                  overflow: 'hidden'
                }}>
                  {/* Profile Header */}
                  <div style={{
                    padding: 'var(--spacing-md)',
                    borderBottom: '1px solid var(--border-color)',
                    backgroundColor: 'var(--background-color)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-sm)'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: user.role === 'admin' ? 'var(--primary-color)' : 'var(--secondary-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        border: '2px solid var(--border-color)'
                      }}>
                        {profilePic ? (
                          <img 
                            src={profilePic} 
                            alt={user.username}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              borderRadius: '50%'
                            }}
                          />
                        ) : (
                          <Icon name="User" size={22} color="white" />
                        )}
                      </div>
                      <div>
                        <div style={{ 
                          fontWeight: '600',
                          color: 'var(--text-primary)',
                          fontSize: '14px',
                          lineHeight: '1.2',
                          textTransform: 'capitalize'
                        }}>
                          {user.username}
                        </div>
                        <div style={{ 
                          fontSize: '12px',
                          color: 'var(--text-secondary)',
                          textTransform: 'capitalize'
                        }}>
                          {user.role} Account
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div style={{ padding: 'var(--spacing-xs)' }}>
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        // Add profile management functionality here
                        alert('Profile management coming soon!');
                      }}
                      style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderRadius: 'var(--border-radius)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        transition: 'background-color 0.2s ease',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--background-color)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <Icon name="User" size={16} color="var(--text-secondary)" />
                      Manage Profile
                    </button>
                    
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        setIsSettingsModalOpen(true);
                      }}
                      style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderRadius: 'var(--border-radius)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        transition: 'background-color 0.2s ease',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--background-color)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <Icon name="Settings" size={16} color="var(--text-secondary)" />
                      Settings
                    </button>

                    <div style={{
                      height: '1px',
                      backgroundColor: 'var(--border-color)',
                      margin: 'var(--spacing-xs) 0'
                    }} />

                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        onLogout();
                      }}
                      style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderRadius: 'var(--border-radius)',
                        color: 'var(--danger-color)',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        transition: 'background-color 0.2s ease',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(234, 67, 53, 0.08)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <Icon name="Logout" size={16} color="var(--danger-color)" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            style={{
              display: window.innerWidth <= 768 ? 'flex' : 'none',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius)',
              padding: 'var(--spacing-sm)',
              cursor: 'pointer',
              marginLeft: 'var(--spacing-sm)'
            }}
          >
            <Icon name="Menu" size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          display: window.innerWidth <= 768 ? 'block' : 'none',
          background: 'var(--surface-color)',
          borderTop: '1px solid var(--border-color)',
          padding: 'var(--spacing-md)'
        }}>
          {/* Mobile Profile Display */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-md)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--border-radius)',
            background: 'var(--background-color)',
            border: '1px solid var(--border-color)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: user.role === 'admin' ? 'var(--primary-color)' : 'var(--secondary-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              border: '2px solid var(--border-color)'
            }}>
              {profilePic ? (
                <img 
                  src={profilePic} 
                  alt={user.username}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%'
                  }}
                />
              ) : (
                <Icon name="User" size={22} color="white" />
              )}
            </div>
            <div>
              <div style={{ 
                fontWeight: '500',
                color: 'var(--text-primary)',
                fontSize: '16px',
                lineHeight: '1.2'
              }}>
                {user.username}
              </div>
              <div style={{ 
                fontSize: '14px',
                color: 'var(--text-secondary)',
                textTransform: 'capitalize'
              }}>
                {user.role}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
            <Link 
              to="/dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                color: isActive('/dashboard') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                backgroundColor: isActive('/dashboard') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}
            >
              <Icon name="Dashboard" size={18} />
              Dashboard
            </Link>
            
            <Link 
              to="/attendance" 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                color: isActive('/attendance') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                backgroundColor: isActive('/attendance') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}
            >
              <Icon name="ClipboardCheck" size={18} />
              Mark Attendance
            </Link>

            {user.role === 'admin' && (
              <Link 
                to="/students" 
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  color: isActive('/students') ? 'var(--primary-color)' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  padding: 'var(--spacing-md)',
                  borderRadius: 'var(--border-radius)',
                  backgroundColor: isActive('/students') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)'
                }}
              >
                <Icon name="Users" size={18} />
                Students
              </Link>
            )}

            <Link 
              to="/reports" 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                color: isActive('/reports') ? 'var(--primary-color)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--border-radius)',
                backgroundColor: isActive('/reports') ? 'rgba(26, 115, 232, 0.08)' : 'transparent',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}
            >
              <Icon name="BarChart" size={18} />
              Reports
            </Link>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div style={{
          position: 'fixed',
          top: 210,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'var(--surface-color)',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '420px',
            width: '100%',
            maxHeight: '70vh',
            overflowY: 'auto',
            border: '1px solid var(--border-color)',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
          }}>
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--border-color)'
            }}>
              <h2 style={{
                margin: 0,
                color: 'var(--text-primary)',
                fontSize: '18px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Icon name="Settings" size={20} color="var(--primary-color)" />
                Profile Settings
              </h2>
              <button
                onClick={() => setIsSettingsModalOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '8px',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--background-color)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            {/* Profile Picture Section */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                margin: '0 0 12px 0',
                color: 'var(--text-primary)',
                fontSize: '15px',
                fontWeight: '600'
              }}>
                Profile Picture
              </h3>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px',
                backgroundColor: 'var(--background-color)',
                borderRadius: '8px',
                border: '1px solid var(--border-color)'
              }}>
                {/* Current Profile Picture */}
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: user.role === 'admin' ? 'var(--primary-color)' : 'var(--secondary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '2px solid var(--border-color)',
                  flexShrink: 0
                }}>
                  {profilePic ? (
                    <img 
                      src={profilePic} 
                      alt={user.username}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '50%'
                      }}
                    />
                  ) : (
                    <Icon name="User" size={28} color="white" />
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    fontWeight: '600',
                    marginBottom: '2px',
                    textTransform: 'capitalize'
                  }}>
                    {user.username}
                  </div>
                  <div style={{
                    color: 'var(--text-secondary)',
                    fontSize: '12px',
                    marginBottom: '12px',
                    textTransform: 'capitalize'
                  }}>
                    {user.role} Account
                  </div>
                  
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'background-color 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--primary-hover)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--primary-color)'}
                    >
                      <Icon name="Upload" size={16} />
                      Upload Photo
                    </button>
                    
                    {customProfilePic && (
                      <button
                        onClick={removeCustomPicture}
                        style={{
                          backgroundColor: 'transparent',
                          color: 'var(--danger-color)',
                          border: '1px solid var(--danger-color)',
                          padding: '8px 16px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = 'var(--danger-color)';
                          e.target.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'transparent';
                          e.target.style.color = 'var(--danger-color)';
                        }}
                      >
                        <Icon name="Trash" size={16} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Upload Guidelines */}
              <div style={{
                marginTop: '12px',
                padding: '12px',
                backgroundColor: 'rgba(26, 115, 232, 0.08)',
                borderRadius: '6px',
                border: '1px solid rgba(26, 115, 232, 0.2)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}>
                  <Icon name="Info" size={14} color="var(--primary-color)" style={{ marginTop: '1px', flexShrink: 0 }} />
                  <div>
                    <div style={{
                      color: 'var(--primary-color)',
                      fontSize: '12px',
                      fontWeight: '600',
                      marginBottom: '4px'
                    }}>
                      Guidelines
                    </div>
                    <div style={{
                      color: 'var(--text-secondary)',
                      fontSize: '11px',
                      lineHeight: '1.4'
                    }}>
                      • Clear headshot • Max 5MB • JPG/PNG/GIF/WebP • Square ratio preferred
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />

            {/* Modal Footer */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '8px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-color)'
            }}>
              <button
                onClick={() => setIsSettingsModalOpen(false)}
                style={{
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--primary-hover)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--primary-color)'}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
