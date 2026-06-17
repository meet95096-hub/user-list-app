import React, { useState, useEffect } from 'react';
import StatsSection from './components/StatsSection';
import Filters from './components/Filters';
import UserCard from './components/UserCard';
import AddEditUserModal from './components/AddEditUserModal';
import Toast from './components/Toast';
import { ShieldAlert, RefreshCw, FolderX, UserPlus, Database } from 'lucide-react';
import './App.css';

// Pre-populate with beautiful, premium mockup data
const DEFAULT_USERS = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@company.com',
    role: 'Product Manager',
    status: 'active',
  },
  {
    id: '2',
    name: 'Alex Rivera',
    email: 'alex.rivera@company.com',
    role: 'Developer',
    status: 'active',
  },
  {
    id: '3',
    name: 'Elena Rostova',
    email: 'elena.r@company.com',
    role: 'Designer',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Marcus Chen',
    email: 'marcus.chen@company.com',
    role: 'DevOps Engineer',
    status: 'active',
  },
  {
    id: '5',
    name: 'Emily Watson',
    email: 'emily.w@company.com',
    role: 'QA Engineer',
    status: 'inactive',
  },
];

function App() {
  // --- Persistent User Directory State ---
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('zenith_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  // Save to localStorage when database changes
  useEffect(() => {
    localStorage.setItem('zenith_users', JSON.stringify(users));
  }, [users]);

  // --- Filtering & Layout States ---
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'inactive'
  const [viewType, setViewType] = useState('grid'); // 'grid', 'list'

  // --- Modal Control States ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null); // Populated if editing

  // --- Toast Notification State ---
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- User Directory Actions ---

  // 1. Toggle User Status
  const handleToggleStatus = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id === id) {
          const nextStatus = user.status === 'active' ? 'inactive' : 'active';
          addToast(
            `Status for ${user.name} changed to ${nextStatus.toUpperCase()}`,
            nextStatus === 'active' ? 'success' : 'info'
          );
          return { ...user, status: nextStatus };
        }
        return user;
      })
    );
  };

  // 2. Open Edit Dialog
  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  // 3. Delete User
  const handleDeleteUser = (id) => {
    const targetUser = users.find((u) => u.id === id);
    setUsers((prevUsers) => prevUsers.filter((u) => u.id !== id));
    addToast(
      `Removed user "${targetUser ? targetUser.name : 'Unknown'}" from directory`,
      'danger'
    );
  };

  // 4. Save (Add / Update) Form Action
  const handleFormSubmit = (formData) => {
    if (selectedUser) {
      // Edit mode: Update existing user
      setUsers((prevUsers) =>
        prevUsers.map((u) => (u.id === selectedUser.id ? { ...u, ...formData } : u))
      );
      addToast(`Updated profile for ${formData.name}`);
    } else {
      // Add mode: Insert new user
      const newUser = {
        id: Date.now().toString(),
        ...formData,
      };
      setUsers((prevUsers) => [newUser, ...prevUsers]);
      addToast(`Registered new account for ${formData.name}`, 'success');
    }
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  // 5. Clean / Empty Workspace
  const handleClearAll = () => {
    setUsers([]);
    addToast('Cleared entire directory database', 'danger');
  };

  // 6. Reset Workspace with Defaults
  const handleResetWorkspace = () => {
    setUsers(DEFAULT_USERS);
    setSearchTerm('');
    setStatusFilter('all');
    addToast('Restored default workspace data', 'success');
  };

  // --- Computed Filter Logic ---
  const filteredUsers = users.filter((user) => {
    // A. Match status
    if (statusFilter !== 'all' && user.status !== statusFilter) {
      return false;
    }
    // B. Match search keyword (name, email, or role)
    if (searchTerm.trim() !== '') {
      const keyword = searchTerm.toLowerCase();
      const nameMatch = user.name.toLowerCase().includes(keyword);
      const emailMatch = user.email.toLowerCase().includes(keyword);
      const roleMatch = user.role.toLowerCase().includes(keyword);
      return nameMatch || emailMatch || roleMatch;
    }
    return true;
  });

  return (
    <>
      {/* 1. Header Area */}
      <header className="dashboard-header">
        <div className="brand-section">
          <div className="logo-container">
            <Database size={22} />
          </div>
          <div>
            <h1 className="brand-title">Zenith</h1>
          </div>
          <span className="brand-badge">Directory App</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleResetWorkspace}
            title="Reload default workspace records"
          >
            <RefreshCw size={15} />
            <span>Reset Directory</span>
          </button>
        </div>
      </header>

      {/* 2. Top Stats counters */}
      <StatsSection users={users} />

      {/* 3. Search and Action Filters Panel */}
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        viewType={viewType}
        setViewType={setViewType}
        onAddClick={() => {
          setSelectedUser(null);
          setIsModalOpen(true);
        }}
      />

      {/* 4. Main Body Directory display */}
      <main className="users-container">
        {filteredUsers.length === 0 ? (
          /* Conditional Empty Directory rendering */
          <div className="glass-card empty-state">
            <div className="empty-icon-container">
              {users.length === 0 ? <FolderX size={40} /> : <ShieldAlert size={40} />}
            </div>
            <h3 className="empty-title">
              {users.length === 0 ? 'User Directory is Empty' : 'No Matches Found'}
            </h3>
            <p className="empty-desc">
              {users.length === 0
                ? 'All user accounts have been removed. Add a new account manually or restore default mock records.'
                : `We couldn't find any results matching "${searchTerm}" or with status "${statusFilter}". Try refining your inputs.`}
            </p>
            <div className="empty-actions">
              {users.length === 0 ? (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <UserPlus size={16} />
                    <span>Create First Account</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handleResetWorkspace}
                  >
                    <RefreshCw size={16} />
                    <span>Load Mock Records</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('all');
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Dynamic Grid/List renderer */
          <div className={viewType === 'grid' ? 'users-grid' : 'users-list'}>
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                viewType={viewType}
                onToggleStatus={handleToggleStatus}
                onEdit={handleEditClick}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        )}
      </main>

      {/* 5. Add / Edit Dialog Drawer */}
      <AddEditUserModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
        }}
        onSubmit={handleFormSubmit}
        user={selectedUser}
      />

      {/* 6. Dynamic Notifications popup stack */}
      <Toast toasts={toasts} onDismiss={removeToast} />

      {/* 7. Footer bar */}
      <footer className="dashboard-footer">
        <div>
          <span>Zenith User Manager • Built with ReactJS & Vanilla CSS</span>
        </div>
        <div className="footer-actions">
          {users.length > 0 && (
            <button
              type="button"
              className="btn btn-outline"
              style={{
                color: 'var(--accent-red)',
                borderColor: 'var(--accent-red-border)',
                background: 'var(--accent-red-bg)',
              }}
              onClick={handleClearAll}
              title="Delete all users in workspace"
            >
              Clear Directory
            </button>
          )}
        </div>
      </footer>
    </>
  );
}

export default App;
