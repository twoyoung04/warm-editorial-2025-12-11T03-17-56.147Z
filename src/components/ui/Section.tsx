import React from 'react';
import { cn } from '../../utils/cn';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  fullWidth?: boolean;
  className?: string;
  containerClassName?: string;
  ref?: React.Ref<HTMLElement>;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(({
  children,
  id,
  fullWidth = false,
  className,
  containerClassName,
  ...props
}, ref) => {
  return (
    <section
      id={id}
      ref={ref}
      className={cn('w-full py-32 relative', className)}
      {...props}
    >
      <div
        className={cn(
          fullWidth ? 'w-full' : 'container-editorial',
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
});

Section.displayName = 'Section';
