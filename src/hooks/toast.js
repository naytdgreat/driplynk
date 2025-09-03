import React, { useState, useEffect } from "react";

const Toast = ({ toasts, removeToast, position = "fixed" }) => {
  return (
    <div style={{ position: position }} className="toast-list">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <img
            src={
              toast.type === "success"
                ? "/images/icons/checkmark-green.svg"
                : toast.type === "error"
                ? "/images/icons/error-warning.svg"
                : "/images/icons/warning-icon.svg"
            }
            alt={toast.type}
            style={{ width: "20px", marginRight: "10px" }}
          />
          <div>
            {toast.heading && (
              <h5 style={{ margin: "0 0 4px 0" }}>{toast.heading}</h5>
            )}
            <span style={{ fontSize: "14px" }}>{toast.message}</span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              marginLeft: "20px",
              cursor: "pointer",
              opacity: 0.7,
            }}
          >
            <img src="/images/icons/close.svg"></img>
          </button>
        </div>
      ))}
    </div>
  );
};

const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, options = {}) => {
    const { type = "success", duration = 3000, heading } = options;

    const newToast = {
      id: Date.now(),
      message,
      type,
      heading,
      duration,
    };

    setToasts((prevToasts) => [...prevToasts, newToast]);

    return newToast.id;
  };

  const removeToast = (id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  };

  useEffect(() => {
    const timeouts = toasts.map((toast) => {
      if (toast.duration === Infinity) return;

      return setTimeout(() => {
        removeToast(toast.id);
      }, toast.duration);
    });

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, [toasts]);

  return { toasts, addToast, removeToast };
};

// Example usage in your app:
// const { toasts, addToast } = useToast();
// addToast('Operation successful!', { type: 'success', duration: 3000 });
// addToast('Something went wrong', { type: 'error', heading: 'Error' });
// addToast('Warning: This action cannot be undone', { type: 'warning', duration: 5000 });

export { Toast, useToast };
