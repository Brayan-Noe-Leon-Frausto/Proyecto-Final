// src/components/ui/Badge.tsx
import React, { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'accent' | 'gray' | 'success' | 'danger';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-primary text-white',
    accent: 'bg-accent text-white',
    gray: 'bg-gray-200 text-dark',
    success: 'bg-success text-white',
    danger: 'bg-error text-white',
  };

  return (
    <span className={`inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
};