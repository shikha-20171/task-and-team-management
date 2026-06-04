interface DashboardHeaderProps {
  title: string;
  description: string;
}

export default function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div>
        <span className="dashboard-header__eyebrow">Project Dashboard</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </header>
  );
}
