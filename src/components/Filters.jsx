import React from 'react';
import { Search, X, Plus, Grid, List } from 'lucide-react';

const Filters = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  viewType,
  setViewType,
  onAddClick,
}) => {
  return (
    <div className="glass-card filter-bar">
      {/* Search Input Box */}
      <div className="search-box">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email, or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => setSearchTerm('')}
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter Options & Action Buttons */}
      <div className="filter-actions">
        {/* Status Filters */}
        <div className="status-pills">
          <button
            type="button"
            className={`pill-btn ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`pill-btn ${statusFilter === 'active' ? 'active' : ''}`}
            onClick={() => setStatusFilter('active')}
          >
            Active
          </button>
          <button
            type="button"
            className={`pill-btn ${statusFilter === 'inactive' ? 'active' : ''}`}
            onClick={() => setStatusFilter('inactive')}
          >
            Inactive
          </button>
        </div>

        {/* Layout View Toggles */}
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className={`btn-icon ${viewType === 'grid' ? 'active' : ''}`}
            onClick={() => setViewType('grid')}
            title="Grid View"
          >
            <Grid size={18} />
          </button>
          <button
            type="button"
            className={`btn-icon ${viewType === 'list' ? 'active' : ''}`}
            onClick={() => setViewType('list')}
            title="List View"
          >
            <List size={18} />
          </button>
        </div>

        {/* Add User CTA */}
        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          <Plus size={18} />
          <span>Add User</span>
        </button>
      </div>
    </div>
  );
};

export default Filters;
