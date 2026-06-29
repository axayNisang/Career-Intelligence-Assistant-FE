interface LoaderProps {
  label: string;
}

export const Loader = ({ label }: LoaderProps) => (
  <span className="loader" aria-live="polite">
    <span className="loader__dot" />
    {label}
  </span>
);
