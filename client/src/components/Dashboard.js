import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import { Icon } from './Icons';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [todayAttendance, setTodayAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const today = moment().format('YYYY-MM-DD');
      
      const [statsResponse, attendanceResponse] = await Promise.all([
        axios.get('/api/stats'),
        axios.get(`/api/attendance/${today}`)
      ]);

      setStats(statsResponse.data);
      setTodayAttendance(attendanceResponse.data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      {/* Welcome Header */}
      <div style={{ 
        marginBottom: 'var(--spacing-xl)',
        background: 'var(--surface-color)',
        border: '1px solid var(--border-color)',
        borderLeft: '4px solid var(--primary-color)',
        borderRadius: 'var(--border-radius-large)',
        padding: 'var(--spacing-xl)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-1)'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          background: 'var(--primary-color)',
          opacity: '0.05',
          borderRadius: '50%'
        }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ 
            color: 'var(--text-primary)', 
            marginBottom: 'var(--spacing-sm)',
            fontSize: '32px',
            fontWeight: '400',
            fontFamily: "'Google Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <Icon name="Dashboard" size={32} color="var(--primary-color)" animate={true} />
            Welcome back, {user?.username}!
          </h1>
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '18px',
            margin: 0,
            fontWeight: '300'
          }}>
            {moment().format('dddd, MMMM Do, YYYY')} • Smart Attendance Dashboard
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card" style={{ 
          background: 'var(--surface-color)', 
          border: '1px solid var(--border-color)',
          borderLeft: '4px solid #667eea'
        }}>
          <div className="stat-number" style={{ color: '#667eea' }}>{stats?.totalStudents || 0}</div>
          <div className="stat-label" style={{ color: 'var(--text-secondary)' }}>Total Students</div>
        </div>
        
        <div className="stat-card" style={{ 
          background: 'var(--surface-color)', 
          border: '1px solid var(--border-color)',
          borderLeft: '4px solid #34a853'
        }}>
          <div className="stat-number" style={{ color: '#34a853' }}>{stats?.presentToday || 0}</div>
          <div className="stat-label" style={{ color: 'var(--text-secondary)' }}>Present Today</div>
        </div>
        
        <div className="stat-card" style={{ 
          background: 'var(--surface-color)', 
          border: '1px solid var(--border-color)',
          borderLeft: '4px solid #ea4335'
        }}>
          <div className="stat-number" style={{ color: '#ea4335' }}>{stats?.absentToday || 0}</div>
          <div className="stat-label" style={{ color: 'var(--text-secondary)' }}>Absent Today</div>
        </div>
        
        <div className="stat-card" style={{ 
          background: 'var(--surface-color)', 
          border: '1px solid var(--border-color)',
          borderLeft: '4px solid #1a73e8'
        }}>
          <div className="stat-number" style={{ color: '#1a73e8' }}>{stats?.attendanceRate || 0}%</div>
          <div className="stat-label" style={{ color: 'var(--text-secondary)' }}>Attendance Rate</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 style={{ marginBottom: '20px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Icon name="Dashboard" size={24} color="var(--primary-color)" animate={true} />
          Quick Actions
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '15px' 
        }}>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = '/attendance'}
            style={{ 
              padding: '15px', 
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <Icon name="ClipboardCheck" size={20} />
            Mark Attendance
          </button>
          
          {user.role === 'admin' && (
            <button 
              className="btn btn-secondary"
              onClick={() => window.location.href = '/students'}
              style={{ 
                padding: '15px', 
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <Icon name="Users" size={20} />
              Manage Students
            </button>
          )}
          
          <button 
            className="btn btn-success"
            onClick={() => window.location.href = '/reports'}
            style={{ 
              padding: '15px', 
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <Icon name="BarChart" size={20} />
            View Reports
          </button>
        </div>
      </div>

      {/* Today's Attendance Overview */}
      <div className="card">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Icon name="Calendar" size={24} color="var(--primary-color)" />
            Today's Attendance
          </h2>
          <button 
            onClick={fetchDashboardData}
            className="btn btn-secondary"
            style={{ 
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Icon name="Refresh" size={16} />
            Refresh
          </button>
        </div>

        {todayAttendance.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--background-color)',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ marginBottom: '16px' }}>
              <Icon name="ClipboardCheck" size={48} color="var(--text-disabled)" />
            </div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>No attendance marked yet today</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Start marking attendance to see students here</p>
          </div>
        ) : (
          <div className="attendance-grid">
            {todayAttendance.map((record) => (
              <div 
                key={record.id} 
                className={`student-card ${record.status === 'absent' ? 'absent' : ''}`}
              >
                <div className="student-info">
                  <div>
                    <div className="student-name">{record.name}</div>
                    <div className="student-details">
                      Class {record.class}{record.section} • Roll: {record.roll_number}
                    </div>
                  </div>
                  <span className={`attendance-status ${record.status === 'present' ? 'status-present' : 'status-absent'}`}>
                    {record.status === 'present' ? '✅ Present' : '❌ Absent'}
                  </span>
                </div>
                {record.time_in && (
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Time In: {record.time_in}
                  </div>
                )}
                <div style={{ fontSize: '0.8rem', color: 'var(--text-disabled)', marginTop: '5px' }}>
                  Method: {record.method} • {moment(record.created_at).format('HH:mm')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Information */}
      <div className="card" style={{ 
        backgroundColor: 'var(--background-color)', 
        border: '1px solid var(--border-color)' 
      }}>
        <h3 style={{ 
          color: 'var(--text-primary)', 
          marginBottom: '15px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <Icon name="Info" size={20} color="var(--primary-color)" />
          System Information
        </h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '15px',
          fontSize: '0.9rem',
          color: 'var(--text-secondary)'
        }}>
          <div>
            <strong>School:</strong> Rural Primary School
          </div>
          <div>
            <strong>Location:</strong> Village Bharatpur, District Rajkot
          </div>
          <div>
            <strong>Contact:</strong> +91-9876543210
          </div>
          <div>
            <strong>System Version:</strong> v1.0.0
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
