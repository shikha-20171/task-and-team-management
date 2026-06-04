import Image from 'next/image';
import type { ReactNode } from 'react';

interface Metric {
  label: string;
  value: string;
}

interface AuthShellProps {
  eyebrow: string;
  title: string;
  description: string;
  metrics: Metric[];
  children: ReactNode;
}

export default function AuthShell({
  eyebrow,
  title,
  description,
  metrics,
  children,
}: AuthShellProps) {
  return (
    <main className="auth-layout">
      <div className="auth-layout__orb auth-layout__orb--one" aria-hidden="true" />
      <div className="auth-layout__orb auth-layout__orb--two" aria-hidden="true" />
      <div className="auth-layout__orb auth-layout__orb--three" aria-hidden="true" />
      <section className="auth-hero">
        <div className="auth-hero__badge">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="auth-hero__visual">
          <div className="auth-hero__image-card">
            <Image
              src="https://www.nascorptechnologies.com/assets/img/blog/Task%20Management.jpg"
              alt="Task management illustration"
              width={720}
              height={420}
              className="auth-hero__image"
              priority
            />
            <div className="auth-hero__image-overlay" aria-hidden="true" />
          </div>
        </div>
        <div className="auth-hero__panel">
          {metrics.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="auth-card-wrapper">{children}</section>
    </main>
  );
}
