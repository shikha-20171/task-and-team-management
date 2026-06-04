export default function AuthSkeletonCard() {
  return (
    <div className="auth-card auth-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--badge" />
      <div className="skeleton skeleton--title" />
      <div className="skeleton skeleton--copy" />
      <div className="skeleton skeleton--copy skeleton--copy-short" />
      <div className="auth-form">
        <div className="skeleton skeleton--field" />
        <div className="skeleton skeleton--field" />
        <div className="skeleton skeleton--button" />
      </div>
    </div>
  );
}
