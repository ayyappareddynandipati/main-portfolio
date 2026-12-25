// variant: 'primary', 'secondary' or 'outline'. size: 'sm', 'md' or 'lg'.
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  external = false,
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium whitespace-nowrap cursor-pointer select-none transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]';

  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]',
    secondary: 'bg-card text-fg border hairline hover:bg-raised',
    outline: 'bg-transparent text-fg border hairline hover:bg-raised',
  };

  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-11 px-4 lg:h-10 text-sm',
    lg: 'h-12 px-5 text-[15px]',
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
