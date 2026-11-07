import React from 'react';
import { Toaster } from 'react-hot-toast';
import { useTheme } from '../../contexts/ThemeContext';

export function ThemedToaster() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 4000,
        style: {
          background: isDark ? '#181920' : '#ffffff',
          color: isDark ? '#f4f4f5' : '#18181b',
          border: isDark ? '1px solid rgba(167, 139, 250, 0.28)' : '1px solid #e4e4e7',
          borderRadius: '12px',
          boxShadow: isDark
            ? '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 20px -5px rgba(167, 139, 250, 0.25)'
            : '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
          padding: '12px 16px',
          fontSize: '13px',
          fontWeight: 500,
          fontFamily: 'inherit',
          letterSpacing: '0.01em'
        },
        success: {
          iconTheme: {
            primary: '#a78bfa',
            secondary: isDark ? '#181920' : '#ffffff'
          }
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: isDark ? '#181920' : '#ffffff'
          }
        }
      }}
    />
  );
}
