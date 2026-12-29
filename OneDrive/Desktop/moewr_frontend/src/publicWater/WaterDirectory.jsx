import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import usePublicRequest, { pointsEndpoint } from './usePublicRequest';
import { directoryCopy, types, statuses, publicValue } from './directoryCopy';
import './waterOverview.css';
import './waterDirectory.css';

export default function WaterDirectory() {
  const { i18n } = useTranslation();
  const so = (i18n.resolvedLanguage || i18n.language).startsWith('so'), c = directoryCopy[so ? 'so' : 'en'];
  const [params, setParams] = useSearchParams();
  const query = new URLSearchParams();
  for (const key of ['q', 'region', 'district', 'type', 'status', 'page']) if (params.get(key)) query.set(key, params.get(key));
  const { data, loading, error, missing, retry } = usePublicRequest(`${pointsEndpoint}?${query}`);
  const items = Array.isArray(data?.items) ? data.items : [];
  const page = data?.page || Number(params.get('page')) || 1;
  const pages = Math.max(1, Math.ceil((data?.total || 0) / (data?.limit || 12)));
  function submit(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    for (const [key, value] of new FormData(event.currentTarget)) if (String(value).trim()) next.set(key, String(value).trim());
    setParams(next);
  }
  function changeRegion(event) {
    const next = new URLSearchParams();
    for (const [key, value] of new FormData(event.target.form)) if (String(value).trim()) next.set(key, String(value).trim());
    if (event.target.value) next.set('region', event.target.value); else next.delete('region');
    next.delete('district'); next.delete('page'); setParams(next);
  }
  function go(value) { const next = new URLSearchParams(params); next.set('page', value); setParams(next); }
  return <section className="pwi"><div className="pwi-inner">
    <Link className="pwi-back" to="/">← {c.home}</Link>
    <header className="pwi-header"><h1>{c.title}</h1><p>{c.intro}</p></header>
    <form key={`${params.toString()}-${Boolean(data)}`} className="pwd-filters" onSubmit={submit}>
      <label>{c.search}<input name="q" maxLength={160} defaultValue={params.get('q') || ''} type="search" /></label>
      <label>{c.region}<select name="region" value={params.get('region') || ''} onChange={changeRegion}><option value="">{c.all}</option>{(data?.regions || []).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
      <label>{c.district}<select name="district" defaultValue={params.get('district') || ''}><option value="">{c.all}</option>{(data?.districts || []).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
      {[[c.type, 'type', types], [c.status, 'status', statuses]].map(([label, name, options]) => <label key={name}>{label}<select name={name} defaultValue={params.get(name) || ''}><option value="">{c.all}</option>{options.map(o => <option key={o[0]} value={o[0]}>{o[so ? 2 : 1]}</option>)}</select></label>)}
      <div className="pwd-buttons"><button type="submit">{c.apply}</button><Link to="/water-infrastructure">{c.clear}</Link></div>
    </form>
    <div aria-live="polite" aria-busy={loading}>{loading ? <p className="pwi-message">{c.loading}</p> : error ? <p className="pwi-message">{c.error} <button onClick={retry}>{c.retry}</button></p> : missing ? <p className="pwi-message">{c.unavailable}</p> : <>
      <p className="pwd-total">{data?.total || 0} {c.results}</p>
      {!items.length && <p className="pwi-message">{c.empty}</p>}
      <div className="pwd-cards">{items.map(p => <article className="pwi-panel" key={p.code}><span className="pwd-status">{publicValue(p.status, so)}</span><h2>{p.code}</h2><p>{publicValue(p.type, so)}</p><p>{p.region} · {p.district}</p><p>{p.village}</p><Link to={`/water-infrastructure/points/${encodeURIComponent(p.code)}`}>{c.details} →</Link></article>)}</div>
      <nav className="pwd-pagination" aria-label={c.page}><button disabled={page <= 1} onClick={() => go(page - 1)}>{c.previous}</button><span>{c.page} {page} {c.of} {pages}</span><button disabled={page >= pages} onClick={() => go(page + 1)}>{c.next}</button></nav>
    </>}</div>
    <div className="pwi-actions"><Link to="/water-infrastructure/map">{c.map} ↗</Link></div>
  </div></section>;
}
