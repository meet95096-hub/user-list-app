import React from 'react';
import { Mail, Shield, Edit3, Trash2 } from 'lucide-react';

// Gorgeous gradient palettes for avatars
const GRADIENTS = [
  'linear-gradient(135deg, #a78bfa, #7c3aed)', // Purple
  'linear-gradient(135deg, #60a5fa, #2563eb)', // Blue
  'linear-gradient(135deg, #34d399, #059669)', // Emerald/Green
  'linear-gradient(135deg, #f472b6, #db2777)', // Pink/Magenta
  'linear-gradient(135deg, #fb923c, #ea580c)', // Orange/Rust
  'linear-gradient(135deg, #2dd4bf, #0d9488)', // Teal/Cyan
];

const UserCard = ({ user, viewType, onToggleStatus, onEdit, onDelete }) => {
  const { id, name, email, role, status } = user;
  const isActive = status === 'active';

  // Get initials from user's name
  const getInitials = (userName) => {
    if (!userName) return '??';
    const parts = userName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return userName.slice(0, 2).toUpperCase();
  };

  // Select a consistent gradient based on user name string hash
  const getAvatarGradient = (userName) => {
    let hash = 0;
    for (let i = 0; i < userName.length; i++) {
      hash = userName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idx = Math.abs(hash) % GRADIENTS.length;
    return GRADIENTS[idx];
  };

  const initials = getInitials(name);
  const avatarStyle = { background: getAvatarGradient(name) };

  // Render Grid Layout
  if (viewType === 'grid') {
    return (
      <div className={`glass-card user-card ${isActive ? 'active-user' : ''}`}>
        {/* Card Header with Avatar and Name info */}
        <div className="user-card-header">
          <div className="avatar-wrapper">
            <div className="user-avatar" style={avatarStyle}>
              {initials}
            </div>
            <span
              className={`status-dot ${isActive ? 'active' : ''}`}
              title={isActive ? 'Status: Active' : 'Status: Inactive'}
            />
          </div>
          <div className="user-meta">
            <h3 className="user-name">{name}</h3>
            <span className="user-role-badge">
              <Shield size={10} style={{ marginRight: '4px' }} />
              {role}
            </span>
          </div>
        </div>

        {/* Detailed User Attributes */}
        <div className="user-details">
          <div className="detail-row">
            <Mail size={14} />
            <span title={email}>{email}</span>
          </div>
        </div>

        {/* User Card Actions (Toggle switch, edit, delete buttons) */}
        <div className="user-card-actions">
          {/* Status Toggle Switch */}
          <div className="status-toggle-container" onClick={() => onToggleStatus(id)}>
            <label className="switch">
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => {}} // Controlled by wrapper div click handler
                readOnly
              />
              <span className="slider"></span>
            </label>
            <span className="status-toggle-label">
              {isActive ? 'Active' : 'Inactive'}
            </span>
          </div>

          {/* Action buttons */}
          <div className="action-buttons">
            <button
              type="button"
              className="btn-action btn-action-edit"
              onClick={() => onEdit(user)}
              title="Edit user details"
            >
              <Edit3 size={15} />
            </button>
            <button
              type="button"
              className="btn-action btn-action-delete"
              onClick={() => onDelete(id)}
              title="Delete user"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render List Layout (Table-row replacement)
  return (
    <div className={`glass-card user-row ${isActive ? 'active-user' : ''}`}>
      <div className="user-row-left">
        <div className="user-row-avatar" style={avatarStyle}>
          {initials}
        </div>
        <div className="user-row-info">
          <div className="user-row-name-wrap">
            <span className="user-name">{name}</span>
            <span className="user-row-role">{role}</span>
          </div>
          <span className="user-row-email">{email}</span>
        </div>
      </div>

      <div className="user-row-mid">
        <span className={`status-badge ${isActive ? 'active' : 'inactive'}`}>
          <span className="status-badge-dot"></span>
          {status}
        </span>
      </div>

      <div className="user-row-right">
        {/* Toggle switch inside row layout */}
        <div className="status-toggle-container" onClick={() => onToggleStatus(id)}>
          <label className="switch">
            <input
              type="checkbox"
              checked={isActive}
              onChange={() => {}} // Handled by outer click
              readOnly
            />
            <span className="slider"></span>
          </label>
          <span className="status-toggle-label" style={{ minWidth: '50px' }}>
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        {/* Actions inside list layout */}
        <div className="action-buttons">
          <button
            type="button"
            className="btn-action btn-action-edit"
            onClick={() => onEdit(user)}
            title="Edit user details"
          >
            <Edit3 size={15} />
          </button>
          <button
            type="button"
            className="btn-action btn-action-delete"
            onClick={() => onDelete(id)}
            title="Delete user"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
