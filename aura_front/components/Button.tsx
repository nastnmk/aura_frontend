import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-4 px-6 rounded-2xl font-bold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-aura-deepBlue text-white shadow-lg shadow-blue-200 hover:bg-opacity-90",
    secondary: "bg-aura-lightBlue text-aura-deepBlue hover:bg-blue-200",
    ghost: "bg-transparent text-aura-deepBlue hover:bg-gray-100",
    outline: "bg-transparent border-2 border-aura-deepBlue text-aura-deepBlue"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};