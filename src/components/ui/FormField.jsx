import { AlertCircle } from "lucide-react";

export default function FormField({
  id,
  label,
  error,
  hint,
  as: Component = "input",
  className = "",
  ...props
}) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy =
    [error ? errorId : null, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <Component
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={describedBy}
        className={[
          "field-input",
          Component === "textarea" ? "min-h-32 resize-y" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          className="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-rose-300"
        >
          <AlertCircle
            size={13}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      ) : null}
      {hint ? (
        <p
          id={hintId}
          className={[
            "text-right font-mono text-[10px] text-slate-500",
            error ? "mt-1" : "mt-1.5",
          ].join(" ")}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
