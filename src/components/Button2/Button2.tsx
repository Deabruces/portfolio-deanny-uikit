import './button2.css';

export interface Button2Props {
  type?: 'primary'|'secondary';
  label: string;
  onClick?: () => void;
}

export const Button2 = ({
  type = "primary",
  label,
  ...props
}: Button2Props) => {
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
