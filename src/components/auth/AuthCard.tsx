import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  footer?: ReactNode;
  children: ReactNode;
}

export default function AuthCard({ title, subtitle, footer, children }: AuthCardProps) {
  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <span className="auth-card__brand">Team Management</span>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {children}
      {footer ? <div className="auth-card__footer">{footer}</div> : null}
    </div>
  );
}
