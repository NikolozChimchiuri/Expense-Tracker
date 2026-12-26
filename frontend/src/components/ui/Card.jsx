export default function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-navy-900 border border-line rounded-xl p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}