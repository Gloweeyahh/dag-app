export function PrimaryButton({ children, ...props }) {
  return (
    <button {...props} className="btn-primary">
      {children}
    </button>
  );
}

export function BackButton({ children, ...props }) {
  return (
    <button {...props} className="btn-back">
      {children}
    </button>
  );
}
