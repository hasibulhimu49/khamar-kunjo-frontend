import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

/** Visible label + control + hint/error (control must set id + aria-describedby itself). */
const Field = ({ id, label, error, hint, children }: FieldProps) => (
  <div>
    <label htmlFor={id} className="field-label">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-msg`} role="alert" className="mt-1.5 mb-0 text-[13.5px] font-semibold text-danger">
        {error}
      </p>
    ) : (
      hint && (
        <p id={`${id}-msg`} className="mt-1.5 mb-0 text-[13px] text-soft">
          {hint}
        </p>
      )
    )}
  </div>
);

export default Field;
