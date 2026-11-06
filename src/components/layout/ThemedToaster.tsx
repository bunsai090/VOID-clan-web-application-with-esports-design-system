import React from 'react';
import { Toaster as SileoToaster } from 'sileo';
import { useTheme } from '../../contexts/ThemeContext';
import { Toaster as SonnerToaster } from '../ui/Sonner';

export function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <>
      {/* Sileo gooey physics-based toast notifications */}
      <SileoToaster
        position="top-right"
        theme={theme}
        options={{
          fill: theme === 'dark' ? '#101116' : '#ffffff',
          roundness: 16,
          duration: 3500
        }}
      />
      {/* Standard toasts fallback */}
      <SonnerToaster theme={theme} position="bottom-right" closeButton />
    </>
  );
}
