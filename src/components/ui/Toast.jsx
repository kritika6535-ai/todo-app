import toast, { Toaster } from 'react-hot-toast';
import {
  LuCheck,
  LuX,
  LuInfo,
  LuTriangleAlert
} from 'react-icons/lu';

const toastConfig = {
  success: {
    icon: LuCheck,
    className: 'bg-success-500 text-white'
  },
  error: {
    icon: LuX,
    className: 'bg-error-500 text-white'
  },
  info: {
    icon: LuInfo,
    className: 'bg-primary-500 text-white'
  },
  warning: {
    icon: LuTriangleAlert,
    className: 'bg-warning-500 text-white'
  }
};

const createToast = (message, type = 'success') => {
  const config = toastConfig[type];
  const Icon = config.icon;

  return toast.custom(
    (t) => (
      <div
        className={`
          ${t.visible ? 'animate-in' : 'opacity-0'}
          flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg
          ${config.className}
        `}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm font-medium">{message}</span>
        <button
          onClick={() => toast.dismiss(t.id)}
          className="ml-2 p-1 hover:bg-white/10 rounded-lg transition-colors"
        >
          <LuX className="w-4 h-4" />
        </button>
      </div>
    ),
    {
      position: 'top-right',
      duration: 4000
    }
  );
};

export const toastSuccess = (message) => createToast(message, 'success');
export const toastError = (message) => createToast(message, 'error');
export const toastInfo = (message) => createToast(message, 'info');
export const toastWarning = (message) => createToast(message, 'warning');

export const ToastContainer = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'transparent',
          boxShadow: 'none',
          padding: 0
        }
      }}
    />
  );
};
