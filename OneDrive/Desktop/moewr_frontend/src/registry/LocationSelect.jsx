import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import { Field, ErrorState } from "./ui";
function Lookup({
  kind,
  region,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  selectedLabel,
}) {
  const { t } = useTranslation("registry");
  const [page, setPage] = useState(1);
  const [state, setState] = useState({
    items: [],
    loading: true,
    error: null,
    meta: null,
  });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (kind === "district" && !region) {
      setState({ items: [], loading: false, error: null, meta: null });
      return;
    }
    let active = true;
    const c = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    const method = kind === "region" ? api.getRegions : api.getDistricts;
    method(
      { page, limit: 100, isActive: true, ...(region ? { region } : {}) },
      c.signal,
    )
      .then((r) => {
        if (active)
          setState((s) => ({
            items:
              page === 1
                ? r.data
                : [
                    ...new Map(
                      [...s.items, ...r.data].map((x) => [x._id, x]),
                    ).values(),
                  ],
            loading: false,
            error: null,
            meta: r.meta,
          }));
      })
      .catch((e) => {
        if (active && !c.signal.aborted)
          setState((s) => ({ ...s, loading: false, error: e }));
      });
    return () => {
      active = false;
      c.abort();
    };
  }, [kind, region, page, retry]);
  return (
    <div>
      <Field
        as="select"
        label={t(kind)}
        required={required}
        error={error}
        value={value || ""}
        onChange={(e) =>
          onChange(e.target.value, e.target.selectedOptions[0]?.text)
        }
        disabled={
          disabled ||
          (kind === "district" && !region) ||
          (state.loading && !state.items.length)
        }
      >
        <option value="">{state.loading ? t("loading") : t("select")}</option>
        {value && !state.items.some((x) => x._id === value) && (
          <option value={value}>{selectedLabel || value}</option>
        )}
        {state.items.map((x) => (
          <option key={x._id} value={x._id}>
            {x.name}
          </option>
        ))}
      </Field>
      {!state.loading && !state.error && !state.items.length && (
        <small>
          {kind === "district" && !region ? t("noDistrict") : t("empty")}
        </small>
      )}
      <ErrorState error={state.error} retry={() => setRetry((v) => v + 1)} />
      {state.meta && page < state.meta.pages && (
        <button
          type="button"
          disabled={state.loading}
          onClick={() => setPage((p) => p + 1)}
        >
          {t("moreOptions")}
        </button>
      )}
    </div>
  );
}
export function RegionSelect(props) {
  return <Lookup kind="region" {...props} />;
}
export function DistrictSelect(props) {
  return <Lookup key={props.region || "none"} kind="district" {...props} />;
}
