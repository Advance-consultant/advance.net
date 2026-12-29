import { useEffect, useId, useRef } from "react";
import { useTranslation } from "react-i18next";
export function PageHeader({ title, description, children }) {
  return (
    <header className="registry-heading">
      <div>
        <h1>{title}</h1>
        {description && <p className="registry-description">{description}</p>}
      </div>
      {children && <div className="registry-header-actions">{children}</div>}
    </header>
  );
}
export function LoadingState({ label = "loading" }) {
  const { t } = useTranslation("registry");
  return (
    <p role="status" className="registry-loading">
      <span className="registry-spinner" aria-hidden="true" />
      {t(label)}
    </p>
  );
}
export function EmptyState({ title, description, children }) {
  const { t } = useTranslation("registry");
  return (
    <div className="registry-empty">
      <p className="font-semibold">{title || t("empty")}</p>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
export function ErrorState({ error, retry, title }) {
  const { t } = useTranslation("registry");
  if (!error) return null;
  return (
    <div role="alert" className="registry-error">
      <div>
        <strong>
          {error.status === 403 ? t("denied") : title || t("requestError")}
        </strong>
        <p>{error.status === 403 ? t("deniedDetail") : error.message}</p>
      </div>
      {retry && (
        <button type="button" onClick={retry}>
          {t("retry")}
        </button>
      )}
    </div>
  );
}
export function Field({
  label,
  error,
  helper,
  as = "input",
  children,
  ...props
}) {
  const id = useId();
  const Tag = as;
  return (
    <div className="registry-field">
      <label htmlFor={id}>
        {label}
        {props.required ? " *" : ""}
      </label>
      <Tag
        {...props}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? id + "-error" : helper ? id + "-help" : undefined
        }
      >
        {children}
      </Tag>
      {helper && <small id={id + "-help"}>{helper}</small>}
      {error && (
        <p id={id + "-error"} className="registry-field-error">
          {error}
        </p>
      )}
    </div>
  );
}
export function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  ...props
}) {
  const { t } = useTranslation("registry");
  return (
    <Field
      as="select"
      label={label}
      value={value || ""}
      onChange={onChange}
      error={error}
      {...props}
    >
      <option value="">{t("select")}</option>
      {options.map((o) => (
        <option
          key={typeof o === "string" ? o : o.value}
          value={typeof o === "string" ? o : o.value}
        >
          {typeof o === "string" ? t("enum." + o) : o.label}
        </option>
      ))}
    </Field>
  );
}
export function StatusBadge({ status }) {
  const { t } = useTranslation("registry");
  return (
    <span className={"registry-badge status-" + status}>
      {t("enum." + status)}
    </span>
  );
}
export function TypeBadge({ type }) {
  const { t } = useTranslation("registry");
  return (
    <span className={"registry-badge type-" + type}>
      {type ? t("enum." + type) : t("notRecorded")}
    </span>
  );
}
export function StatCard({ label, value }) {
  return (
    <article className="registry-panel registry-stat">
      <p className="text-sm text-slate-600">{label}</p>
      <strong className="text-3xl text-slate-900">{value ?? "—"}</strong>
    </article>
  );
}
export function Pagination({ meta, page, onPage }) {
  const { t } = useTranslation("registry");
  return (
    <nav aria-label={t("pagination")} className="registry-pagination">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)}>
        {t("previous")}
      </button>
      <span>
        {t("pageInfo", {
          page,
          pages: meta?.pages || 0,
          total: meta?.total || 0,
        })}
      </span>
      <button
        disabled={!meta || page >= Math.min(meta.pages, 10000)}
        onClick={() => onPage(page + 1)}
      >
        {t("next")}
      </button>
    </nav>
  );
}
export function ConfirmDialog({
  title,
  children,
  onConfirm,
  onClose,
  busy = false,
}) {
  const ref = useRef(null);
  const { t } = useTranslation("registry");
  const id = useId();
  useEffect(() => {
    const prior = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    return () => {
      dialog.close();
      prior?.focus?.();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      className="registry-dialog"
    >
      <h2 id={id}>{title}</h2>
      <div>{children}</div>
      <div className="registry-actions">
        <button autoFocus disabled={busy} onClick={onClose}>
          {t("cancel")}
        </button>
        <button disabled={busy} onClick={onConfirm}>
          {busy ? t("saving") : t("confirm")}
        </button>
      </div>
    </dialog>
  );
}
