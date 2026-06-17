import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ROLES = [
  'Developer',
  'Designer',
  'Product Manager',
  'QA Engineer',
  'DevOps Engineer',
  'Administrator',
];

const AddEditUserModal = ({ isOpen, onClose, onSubmit, user = null }) => {
  const isEditMode = !!user;

  // Form Field States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(ROLES[0]);
  const [status, setStatus] = useState('active');

  // Validation Error States
  const [errors, setErrors] = useState({});

  // Sync state with user prop when editing or opening
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setRole(user.role || ROLES[0]);
      setStatus(user.status || 'active');
    } else {
      setName('');
      setEmail('');
      setRole(ROLES[0]);
      setStatus('active');
    }
    setErrors({});
  }, [user, isOpen]);

  if (!isOpen) return null;

  // Field validation
  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        status,
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditMode ? 'Edit User Details' : 'Register New User'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Name field */}
              <div className="form-group">
                <label className="form-label">
                  <span>Full Name</span>
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
                  }}
                  autoFocus
                />
              </div>

              {/* Email field */}
              <div className="form-group">
                <label className="form-label">
                  <span>Email Address</span>
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="e.g. john.doe@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                  }}
                />
              </div>

              {/* Role dropdown */}
              <div className="form-group">
                <label className="form-label">Role / Department</label>
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Selector */}
              <div className="form-group">
                <label className="form-label">Initial Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer Action buttons */}
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditMode ? 'Save Changes' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditUserModal;
