import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react';

const Toast = ({ toasts = [], onDismiss }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
};

const ToastItem = ({ toast, onDismiss }) => {
  const { id, message, type = 'success', duration = 3000 } = toast;

  // Auto-dismiss logic
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} className="toast-icon" />;
      case 'danger':
        return <AlertCircle size={18} className="toast-icon" />;
      default:
        return <Info size={18} className="toast-icon" />;
    }
  };

  return (
    <div className={`toast ${type}`}>
      {getIcon()}
      <div className="toast-message">{message}</div>
      <button
        type="button"
        className="toast-close"
        onClick={() => onDismiss(id)}
        title="Dismiss alert"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default Toast;
