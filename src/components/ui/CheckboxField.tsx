import type { InputHTMLAttributes } from 'react';

interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

export default function CheckboxField({ id, label, className = '', ...props }: CheckboxFieldProps) {
  return (
    <label className={['checkbox', className].filter(Boolean).join(' ')} htmlFor={id}>
      <input id={id} className="checkbox__input" type="checkbox" {...props} />
      <span className="checkbox__indicator" aria-hidden="true" />
      <span className="checkbox__label">{label}</span>
    </label>
  );
}
