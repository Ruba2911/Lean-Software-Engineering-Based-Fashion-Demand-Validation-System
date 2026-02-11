import { useEffect, useState } from 'react';
import { X, CheckCircle, XCircle, Package } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div className="fixed top-20 right-4 z-50 space-y-3 max-w-md">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: string) => void }) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const styles = {
    success: {
      bg: 'bg-[#1A1A1A]',
      border: 'border-[#D4FF00]',
      text: 'text-[#D4FF00]',
      icon: <CheckCircle className="w-5 h-5" />,
    },
    error: {
      bg: 'bg-[#1A1A1A]',
      border: 'border-[#FF3B3B]',
      text: 'text-[#FF3B3B]',
      icon: <XCircle className="w-5 h-5" />,
    },
    info: {
      bg: 'bg-[#1A1A1A]',
      border: 'border-white/20',
      text: 'text-white',
      icon: <Package className="w-5 h-5" />,
    },
  };

  const style = styles[toast.type];

  return (
    <div
      className={`${style.bg} ${style.border} ${style.text} border backdrop-blur-md p-4 shadow-lg transition-all duration-300 ${
        isLeaving ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0 animate-slide-in'
      }`}
    >
      <div className="flex items-start gap-3">
        {style.icon}
        <p className="flex-1 text-sm leading-relaxed uppercase tracking-wide">{toast.message}</p>
        <button
          onClick={() => {
            setIsLeaving(true);
            setTimeout(() => onRemove(toast.id), 300);
          }}
          className="text-current opacity-50 hover:opacity-100 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Hook to manage toasts
export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: ToastType, message: string, duration?: number) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, type, message, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    toasts,
    addToast,
    removeToast,
    success: (message: string, duration?: number) => addToast('success', message, duration),
    error: (message: string, duration?: number) => addToast('error', message, duration),
    info: (message: string, duration?: number) => addToast('info', message, duration),
  };
}