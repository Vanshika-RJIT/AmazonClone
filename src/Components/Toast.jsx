import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectToast, hideToast } from '../store/slices/uiSlice';

const Toast = () => {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show, dispatch]);

  if (!toast.show) return null;

  const getBackgroundColor = () => {
    switch (toast.type) {
      case 'success':
        return 'linear-gradient(135deg, #067D62 0%, #00AA58 100%)';
      case 'error':
        return 'linear-gradient(135deg, #c62828 0%, #e53935 100%)';
      case 'warning':
        return 'linear-gradient(135deg, #ef6c00 0%, #ffa726 100%)';
      default:
        return 'linear-gradient(135deg, #232f3e 0%, #37475A 100%)';
    }
  };

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return 'ℹ';
    }
  };

  return (
    <div className="toast-notification" style={{ background: getBackgroundColor() }}>
      <span className="toast-icon">{getIcon()}</span>
      <span className="toast-message">{toast.message}</span>
      <button className="toast-close" onClick={() => dispatch(hideToast())}>×</button>
      
      <style>{`
        .toast-notification {
          position: fixed;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          color: white;
          padding: 14px 24px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 10000;
          box-shadow: 0 8px 24px rgba(0,0,0,0.25);
          animation: slideUp 0.3s ease;
          min-width: 300px;
          max-width: 500px;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        .toast-icon {
          width: 24px;
          height: 24px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .toast-message {
          flex: 1;
          font-size: 14px;
          font-weight: 500;
        }

        .toast-close {
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
          opacity: 0.7;
          padding: 0;
          line-height: 1;
          transition: opacity 0.2s;
        }

        .toast-close:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default Toast;
