import './button.css';

export interface ButtonProps {
  type?: 'primary'|'secondary';
  label: string;
  onClick?: () => void;
}

export const Button = ({
  type = "primary",
  label,
  ...props
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={['btn', `btn--${type}`].join(' ')}
      {...props}
    >
      {label}
    </button>
  );
};
