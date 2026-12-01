import React from 'react';

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  external = false,
  ...props
}) {
  const isNavCta = variant === 'nav-cta';
  const baseClass = isNavCta ? 'nav-cta' : `button ${variant}`;
  const fullClassName = `${baseClass} ${className}`.trim();

  const content = (
    <span className="cta-window">
      <span className="cta-word">{children}</span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={fullClassName}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={fullClassName} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
