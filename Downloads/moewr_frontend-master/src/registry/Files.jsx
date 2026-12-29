import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import { validateFiles } from "./domain";
import { Field, ErrorState } from "./ui";
export function PrivateFile({ parentId, file, assessment = false }) {
  const { t } = useTranslation("registry");
  const [url, setUrl] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const controller = useRef(null);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  async function open(download) {
    controller.current?.abort();
    const c = new AbortController();
    controller.current = c;
    setBusy(true);
    setError(null);
    try {
      const blob = await (
        assessment ? api.downloadAssessmentFile : api.downloadWaterPointFile
      )(parentId, file._id, c.signal);
      if (c.signal.aborted) return;
      const next = URL.createObjectURL(blob);
      setUrl(next);
      if (download) {
        const a = document.createElement("a");
        a.href = next;
        a.download = file.fileName || "file";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch (e) {
      if (!c.signal.aborted) setError(e);
    } finally {
      if (!c.signal.aborted) setBusy(false);
    }
  }
  return (
    <article className="registry-panel">
      <p className="break-all">
        {file.fileName} · {((file.size || 0) / 1024).toFixed(0)} KiB
      </p>
      <div className="registry-actions">
        <button disabled={busy} type="button" onClick={() => open(false)}>
          {t("preview")}
        </button>
        <button disabled={busy} type="button" onClick={() => open(true)}>
          {t("download")}
        </button>
        {url && (
          <button type="button" onClick={() => setUrl("")}>
            {t("close")}
          </button>
        )}
      </div>
      <ErrorState error={error} />
      {url &&
        (file.mimeType === "application/pdf" ? (
          <iframe title={file.fileName} src={url} className="w-full h-80" />
        ) : (
          <img
            src={url}
            alt={file.fileName}
            className="registry-file-preview"
          />
        ))}
    </article>
  );
}
export default function Files({
  parentId,
  kind = "photos",
  files = [],
  assessment = false,
  archived = false,
  onChanged,
}) {
  const { t } = useTranslation("registry");
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const input = useRef(null);
  const lock = useRef(false);
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    const invalid = validateFiles(selected, kind, files.length);
    if (invalid) {
      setError(new Error(t(invalid)));
      return;
    }
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      await (
        assessment
          ? api.uploadAssessmentPhotos
          : kind === "photos"
            ? api.uploadWaterPointPhotos
            : api.uploadWaterPointDocuments
      )(parentId, selected);
      setSelected([]);
      input.current.value = "";
      onChanged?.();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="mt-6">
      <h2>{t(kind)}</h2>
      {!archived && (
        <details className="registry-panel registry-upload">
          <summary>
            {t("upload")} {t(kind)}
          </summary>
          <form onSubmit={submit}>
            <p className="text-sm mb-3">{t("fileRules")}</p>
            <Field
              ref={input}
              label={t(kind)}
              error={error?.message}
              type="file"
              multiple
              accept={
                kind === "photos"
                  ? "image/jpeg,image/png,image/webp"
                  : "application/pdf"
              }
              onChange={(e) => {
                setSelected(Array.from(e.target.files || []));
                setError(null);
              }}
            />
            <button className="registry-primary" disabled={busy}>
              {busy ? t("saving") : t("upload")}
            </button>
          </form>
        </details>
      )}
      <ErrorState error={error} />
      {files.length === 0 && (
        <p className="registry-description">{t("noFiles")}</p>
      )}
      <div className="registry-grid">
        {files.map((file) => (
          <PrivateFile
            key={file._id}
            parentId={parentId}
            file={file}
            assessment={assessment}
          />
        ))}
      </div>
    </section>
  );
}
