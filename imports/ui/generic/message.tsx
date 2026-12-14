import { ReactNode } from 'react';
import toast from 'react-hot-toast';

export const timeOutTime = 5000;

export const message = {
  success: (text: string | ReactNode, duration: number = timeOutTime) =>
    toast.success(text, { duration }),
  error: (text: string | ReactNode, duration: number = timeOutTime) =>
    toast.error(text, { duration }),
  info: (text: string | ReactNode, duration: number = timeOutTime) =>
    toast(text, { duration }),
};
