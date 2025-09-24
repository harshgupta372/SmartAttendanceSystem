import React, { useState } from 'react';
import axios from 'axios';
import { Icon } from './Icons';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/login', credentials);
      onLogin(response.data.user, response.data.token);
    } catch (error) {
      setError(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: 'var(--background-color)',
      padding: 'var(--spacing-md)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        background: 'var(--surface-color)',
        borderRadius: 'var(--border-radius-large)',
        padding: 'var(--spacing-xl)',
        boxShadow: 'var(--shadow-3)',
        border: '1px solid var(--border-color)'
      }}>
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--spacing-lg)',
            boxShadow: 'var(--shadow-2)'
          }}>
            <Icon name="School" size={40} color="white" animate={true} />
          </div>
          <h1 style={{ 
            color: 'var(--text-primary)', 
            marginBottom: 'var(--spacing-sm)',
            fontSize: '24px',
            fontWeight: '400',
            fontFamily: "'Google Sans', sans-serif"
          }}>
            Smart Attendance System
          </h1>
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '16px',
            margin: 0,
            lineHeight: '1.5'
          }}>
            Automated attendance tracking for rural schools in India
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(234, 67, 53, 0.08)',
            color: 'var(--danger-color)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--border-radius)',
            marginBottom: 'var(--spacing-lg)',
            border: '1px solid rgba(234, 67, 53, 0.2)',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)'
          }}>
            <Icon name="Warning" size={16} color="var(--danger-color)" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ marginBottom: 'var(--spacing-xl)' }}>
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label 
              htmlFor="username"
              style={{
                display: 'block',
                marginBottom: 'var(--spacing-sm)',
                fontWeight: '500',
                color: 'var(--text-primary)',
                fontSize: '14px'
              }}
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              placeholder="Enter your username"
              style={{
                width: '100%',
                padding: '16px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                fontSize: '16px',
                fontFamily: 'inherit',
                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary-color)';
                e.target.style.boxShadow = '0 0 0 2px rgba(26, 115, 232, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{ marginBottom: 'var(--spacing-xl)' }}>
            <label 
              htmlFor="password"
              style={{
                display: 'block',
                marginBottom: 'var(--spacing-sm)',
                fontWeight: '500',
                color: 'var(--text-primary)',
                fontSize: '14px'
              }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '16px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                fontSize: '16px',
                fontFamily: 'inherit',
                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary-color)';
                e.target.style.boxShadow = '0 0 0 2px rgba(26, 115, 232, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '16px',
              background: loading ? 'var(--text-disabled)' : 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--border-radius)',
              fontSize: '16px',
              fontWeight: '500',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
              boxShadow: loading ? 'none' : '0 1px 2px 0 rgba(26, 115, 232, 0.3)',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-sm)'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.background = 'var(--primary-hover)';
                e.target.style.boxShadow = 'var(--shadow-2)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.background = 'var(--primary-color)';
                e.target.style.boxShadow = '0 1px 2px 0 rgba(26, 115, 232, 0.3)';
              }
            }}
          >
            {loading && <Icon name="Loading" size={16} color="white" />}
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Demo Credentials Section */}
        <div style={{ 
          padding: 'var(--spacing-lg)',
          background: 'var(--background-color)',
          borderRadius: 'var(--border-radius)',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <Icon name="Person" size={16} color="var(--primary-color)" />
            <h4 style={{ 
              margin: 0, 
              color: 'var(--text-primary)',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Demo Credentials
            </h4>
          </div>
          
          <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'var(--spacing-sm)',
              background: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)',
              fontSize: '13px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                <Icon name="Person" size={14} color="var(--primary-color)" />
                <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>
                  Admin
                </span>
              </div>
              <code style={{ 
                background: 'rgba(26, 115, 232, 0.08)',
                color: 'var(--primary-color)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                vaibhav / codechef
              </code>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'var(--spacing-sm)',
              background: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)',
              fontSize: '13px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                <Icon name="Person" size={14} color="var(--primary-color)" />
                <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>
                  Admin
                </span>
              </div>
              <code style={{ 
                background: 'rgba(26, 115, 232, 0.08)',
                color: 'var(--primary-color)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                harsh / tooharsh
              </code>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'var(--spacing-sm)',
              background: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)',
              fontSize: '13px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                <Icon name="Person" size={14} color="var(--primary-color)" />
                <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>
                  Admin
                </span>
              </div>
              <code style={{ 
                background: 'rgba(26, 115, 232, 0.08)',
                color: 'var(--primary-color)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                luxyduxy / duxyluxy
              </code>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: 'var(--spacing-lg)',
          color: 'var(--text-secondary)',
          fontSize: '12px'
        }}>
          Built for rural education in India 🇮🇳
        </div>
      </div>
    </div>
  );
};

export default Login;
