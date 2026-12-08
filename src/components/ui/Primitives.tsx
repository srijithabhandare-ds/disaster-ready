import React from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'emergency' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      type = 'button',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      primary:
        'bg-[#101B2D] text-white hover:bg-[#17243A] border border-transparent shadow-xs',
      secondary:
        'bg-[#FFFFFF] text-[#101B2D] border border-[#CBD5E1] hover:bg-[#F5F7FA] hover:border-[#94A3B8] shadow-2xs',
      emergency:
        'bg-[#E5484D] text-white hover:bg-[#C9373C] border border-transparent shadow-xs',
      outline:
        'bg-transparent text-[#101B2D] border border-[#CBD5E1] hover:bg-[#F5F7FA] hover:border-[#101B2D]',
      ghost:
        'bg-transparent text-[#475569] hover:text-[#101B2D] hover:bg-[#E2E8F0]/60 border border-transparent',
    };

    const sizeClasses = {
      sm: 'px-3.5 py-1.5 text-xs',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
      icon: 'w-10 h-10 p-0',
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-150 active:scale-[0.985] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101B2D]',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading && <IconLoader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export interface SurfaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'dark' | 'emergency';
}

export function SurfaceCard({
  className,
  variant = 'default',
  children,
  ...props
}: SurfaceCardProps) {
  const variantStyles = {
    default: 'bg-white border border-[#E2E8F0] shadow-[0_1px_2px_rgba(16,27,45,0.04)]',
    subtle: 'bg-[#F8FAFC] border border-[#E2E8F0]',
    dark: 'bg-[#101B2D] text-white border border-[#1E293B]',
    emergency: 'bg-white border border-[#E5484D]/35 shadow-[0_1px_3px_rgba(229,72,77,0.08)]',
  };

  return (
    <div
      className={cn('rounded-xl', variantStyles[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-[#64748B] transition-colors focus:border-[#101B2D] focus:ring-2 focus:ring-[#101B2D]/10 focus:outline-none',
        className
      )}
      {...props}
    />
  );
}

export function SectionHeader({
  kicker,
  title,
  description,
  dark = false,
  titleAs = 'h2',
  className,
}: {
  kicker?: string;
  title: string;
  description?: string;
  dark?: boolean;
  titleAs?: 'h1' | 'h2';
  className?: string;
}) {
  const HeadingTag = titleAs;
  return (
    <div className={cn('max-w-3xl', className)}>
      {kicker && (
        <p
          className={cn(
            'text-xs font-semibold tracking-wider uppercase mb-2',
            dark ? 'text-[#F59E0B]' : 'text-[#475569]'
          )}
        >
          {kicker}
        </p>
      )}
      <HeadingTag
        className={cn(
          'font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance leading-[1.18]',
          dark ? 'text-white' : 'text-[#101B2D]'
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            'mt-3 text-base leading-relaxed',
            dark ? 'text-[#CBD5E1]' : 'text-[#475569]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
