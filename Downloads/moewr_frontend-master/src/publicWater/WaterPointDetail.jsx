import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import usePublicRequest, { pointsEndpoint } from './usePublicRequest';
import { directoryCopy, publicValue } from './directoryCopy';
import './waterOverview.css';
import './waterDirectory.css';
const PublicWaterMap = lazy(() => import('./PublicWaterMap'));
export default function WaterPointDetail() {
  const { code } = useParams();
  const { i18n } = useTranslation();
  const so = (i18n.resolvedLanguage || i18n.language).startsWith('so'), c = directoryCopy[so ? 'so' : 'en'];
  const { data, loading, error, missing, retry } = usePublicRequest(`${pointsEndpoint}/${encodeURIComponent(code)}`);
  const p = data?.item;
  const coordinates = p?.coordinates;
  const mapped = Array.isArray(coordinates) && coordinates.length === 2 && coordinates.every(Number.isFinite) && Math.abs(coordinates[0]) <= 180 && Math.abs(coordinates[1]) <= 90;
  const date = p?.updatedAt ? new Date(p.updatedAt) : null;
  return <section className="pwi"><div className="pwi-inner">
    <Link to="/water-infrastructure" className="pwi-back">← {c.back}</Link>
    <header className="pwi-header"><p className="pwi-eyebrow">{c.code}</p><h1>{p?.code || code}</h1></header>
    {loading ? <p role="status">{c.loading}</p> : error ? <p role="alert">{c.error} <button onClick={retry}>{c.retry}</button></p> : missing || !p ? <p role="status">{c.missing}</p> : <>
      <div className="pwi-content"><div className="pwi-panel"><dl className="pwd-facts">{['type', 'region', 'district', 'village', 'status'].map(key => <div key={key}><dt>{c[key]}</dt><dd>{publicValue(p[key], so) || '—'}</dd></div>)}<div><dt>{c.updated}</dt><dd>{date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(so ? 'so' : 'en', { dateStyle: 'long' }) : '—'}</dd></div></dl></div>
      <div className="pwi-panel"><h2>{c.location}</h2><div className="pwi-map">{mapped ? <Suspense fallback={<p>{c.loading}</p>}><PublicWaterMap points={[{ ...p, coordinates: [coordinates[1], coordinates[0]] }]} labels={c} /></Suspense> : <p className="pwi-placeholder">{c.noMap}</p>}</div></div></div>
      <p className="pwi-note">{c.note}</p>
    </>}
  </div></section>;
}
