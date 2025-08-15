import './button.css';

export interface ButtonProps {
  type?: 'primary' | 'secondary';
  label: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}


export const Button = ({
  type = "primary",
  label,
  href,
  onClick,
  target,
  rel,
  ...props
}: ButtonProps) => {
  const className = ['btn', `btn--${type}`].join(' ');
  if (href) {
    return (
      <a
        className={className}
        href={href}
        target={target}
        rel={rel}
        {...props}
      >
        {label}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      {...props}
    >
      {label}
    </button>
  );
};
