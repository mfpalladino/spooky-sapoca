import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-spooky-orange">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg 
          focus:ring-2 focus:ring-spooky-orange focus:border-transparent 
          text-white placeholder-gray-400 ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
