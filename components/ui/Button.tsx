import { cn } from '@/lib/utils/cn';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

type BaseProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps | LinkProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 whitespace-nowrap';

  const variants = {
    primary:
      'bg-gradient-to-r from-brand-gold to-yellow-400 text-brand-bg hover:from-yellow-400 hover:to-brand-gold glow-gold',
    secondary:
      'bg-brand-blue/20 text-white border border-brand-blue/40 hover:bg-brand-blue/30 hover:border-brand-blue',
    ghost: 'text-brand-gray hover:text-white hover:bg-white/5',
    outline: 'border border-white/20 text-white hover:border-brand-gold hover:text-brand-gold',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if ('href' in props && props.href) {
    const { href, ...rest } = props as LinkProps;
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {(rest as any).children}
      </a>
    );
  }

  return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}