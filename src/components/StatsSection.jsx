import React from 'react';
import { Users, UserCheck, UserX } from 'lucide-react';

const StatsSection = ({ users = [] }) => {
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === 'active').length;
  const inactiveUsers = users.filter((user) => user.status === 'inactive').length;
  const activePercentage = totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

  return (
    <div className="stats-grid">
      {/* Total Users Card */}
      <div className="glass-card stat-card">
        <div className="stat-info">
          <span className="stat-label">Total Users</span>
          <span className="stat-value">{totalUsers}</span>
          <span className="stat-sub">Registered in directory</span>
        </div>
        <div className="stat-icon-wrapper">
          <Users size={24} />
        </div>
      </div>

      {/* Active Users Card */}
      <div className="glass-card stat-card">
        <div className="stat-info">
          <span className="stat-label">Active Users</span>
          <span className="stat-value">{activeUsers}</span>
          <span className="stat-sub">
            <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>{activePercentage}%</span> of total database
          </span>
        </div>
        <div className="stat-icon-wrapper" style={{ color: 'var(--accent-green)' }}>
          <UserCheck size={24} />
        </div>
      </div>

      {/* Inactive Users Card */}
      <div className="glass-card stat-card">
        <div className="stat-info">
          <span className="stat-label">Inactive Users</span>
          <span className="stat-value">{inactiveUsers}</span>
          <span className="stat-sub">Restricted or offline</span>
        </div>
        <div className="stat-icon-wrapper" style={{ color: 'var(--accent-red)' }}>
          <UserX size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
