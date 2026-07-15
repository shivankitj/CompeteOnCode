import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils'; // Assuming this utility exists based on standard shadcn-like setups

const ClassyButton = ({
  children,
  onClick,
  className,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium overflow-hidden transition-all duration-300 ease-out rounded-full group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black';
  
  const variants = {
    primary:
      'text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 focus:ring-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] border border-white/10',
    secondary:
      'text-gray-100 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 focus:ring-gray-400',
    outline:
      'text-indigo-400 bg-transparent border-2 border-indigo-500 hover:bg-indigo-500/10 focus:ring-indigo-500',
    ghost:
      'text-gray-300 hover:text-white hover:bg-white/5 focus:ring-gray-400',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-2.5',
    lg: 'text-lg px-8 py-3.5',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {/* Shine effect overlay */}
      {variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
      )}
      
      <span className="relative flex items-center gap-2">
        {Icon && <Icon className={cn('w-5 h-5', size === 'sm' && 'w-4 h-4', size === 'lg' && 'w-6 h-6')} />}
        {children}
      </span>
      
      {/* Hover slide effect for primary */}
      {variant === 'primary' && (
        <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
          <div className="relative h-full w-8 bg-white/20" />
        </span>
      )}
    </motion.button>
  );
};

export default ClassyButton;
