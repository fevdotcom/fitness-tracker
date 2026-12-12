import React from 'react';

interface ToastProps {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message?: string;
  onDismiss: () => void;
}

const typeConfig: Record<string, { icon: React.FC<any>; color: string }> = {
  success: { icon: CheckCircle, color: 'text-success border-l-4 border-success' },
  warning: { icon: AlertTriangle, color: 'text-warning border-l-4 border-warning' },
  error: { icon: AlertCircle, color: 'text-error border-l-4 border-error' },
  info: { icon: Info, color: 'text-primary border-l-4 border-primary' },
};

export const Toast: React.FC<Omit<ToastProps, 'id'>> = ({ type, title, message, onDismiss }) => {
  const Config = typeConfig[type]?.icon || Info;
  return (
    <div
      className={`card p-4 flex items-start gap-3 ${typeConfig[type]?.color || ''} max-w-sm`}
      role="alert"
      aria-live="polite"
    >
      <Config size={20} className="flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        {message && <p className="text-xs text-text-secondary mt-1">{message}</p>}
      </div>
      <button
        onClick={onDismiss}
        className="text-text-muted hover:text-text-primary"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
};

function CheckCircle(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
  );
}
function AlertTriangle(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3" /></svg>
  );
}
function AlertCircle(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  );
}
function Info(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  );
}
