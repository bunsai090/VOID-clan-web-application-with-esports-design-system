import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Toaster } from '../ui/Sonner';

export function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="bottom-right" closeButton />;
}