import { useToastContext } from '../contexts/ToastContext';

export const useToast = () => {
  const { showToast, removeToast, toasts } = useToastContext();
  return { showToast, removeToast, toasts };
};
