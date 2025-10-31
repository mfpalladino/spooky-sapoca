import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-gray-800 bg-opacity-80 rounded-lg p-6 shadow-lg border border-gray-700 ${className}`}>
      {children}
    </div>
  );
}
