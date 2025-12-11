import React from 'react';
import { type ClassValue } from 'clsx';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-accent-secondary text-white hover:bg-accent-primary border border-transparent shadow-sm hover:shadow-md transition-all duration-300 ease-out',
      secondary: 'bg-bg-secondary text-text-primary hover:bg-white border border-border-light hover:border-accent-secondary transition-all duration-300',
      outline: 'bg-transparent border border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-white transition-all duration-300',
      ghost: 'text-text-secondary hover:text-accent-primary font-medium relative after:content-[""] after:absolute after:bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-accent-primary after:transition-all after:duration-300 hover:after:w-full',
    };

    const sizes = {
      sm: 'h-9 px-6 text-xs font-sans font-medium tracking-[0.1em] uppercase',
      md: 'h-12 px-8 text-sm font-sans font-medium tracking-[0.15em] uppercase',
      lg: 'h-14 px-10 text-base font-sans font-medium tracking-[0.15em] uppercase',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-none', // 杂志风通常使用直角或极小圆角
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
