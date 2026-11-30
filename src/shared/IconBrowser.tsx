import { useEffect, useMemo, useState } from 'react';
import { ReactIcon, preloadReactIcons, REACT_ICON_NAMES, REACT_ICON_SETS } from '../tasty/index.js';
import './icon-browser.css';

const pageSize = 36;
export function IconBrowser({ value, onChange, language = 'en' }: { value: string; onChange: (name: string) => void; language?: 'en' | 'zh' }) {
  const zh = language === 'zh', t = (cn: string, en: string) => zh ? cn : en;
  const [query, setQuery] = useState(''), [collection, setCollection] = useState(''), [page, setPage] = useState(0);
  const [error, setError] = useState(false), [retry, setRetry] = useState(0), [loading, setLoading] = useState(false);
  const matches = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/[\s/-]+/).filter(Boolean);
    return REACT_ICON_NAMES.filter(name => (!collection || name.startsWith(`${collection}/`)) && terms.every(term => name.toLowerCase().includes(term)));
  }, [query, collection]);
  const visible = useMemo(() => matches.slice(page * pageSize, (page + 1) * pageSize), [matches, page]);
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const selectedSet = REACT_ICON_SETS.find(set => value.startsWith(`${set.id}/`));
  useEffect(() => {
    let active = true; setError(false); setLoading(true);
    void preloadReactIcons(visible).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [visible, retry]);
  return <div className="tasty-icon-browser">
    <div className="tasty-icon-search"><label>{t('搜索图标', 'Search icons')}<input type="search" value={query} placeholder={t('heart、arrow、calendar…', 'heart, arrow, calendar…')} onChange={event => { setQuery(event.target.value); setPage(0); }} /></label>
      <label>{t('图标集', 'Collection')}<select value={collection} onChange={event => { setCollection(event.target.value); setPage(0); }}><option value="">{t('全部图标集', 'All collections')}</option>{REACT_ICON_SETS.map(set => <option key={set.id} value={set.id}>{set.name}</option>)}</select></label></div>
    <p className="tasty-icon-count" role="status">{matches.length.toLocaleString()} {t('个图标', 'icons')} · {page + 1} / {pages}{loading && ` · ${t('加载中', 'Loading')}`}</p>
    {error && <p role="alert">{t('图标加载失败。', 'Could not load icons.')} <button type="button" onClick={() => setRetry(n => n + 1)}>{t('重试', 'Retry')}</button></p>}
    <div className="tasty-icon-grid" aria-label={t('React Icons 图标', 'React Icons results')} aria-busy={loading}>{visible.map(name => <button type="button" key={name} title={name} aria-label={name} aria-pressed={value === name} onClick={() => onChange(name)}><ReactIcon name={name} size={22} aria-hidden="true" /><span>{name.split('/')[1]}</span></button>)}</div>
    {!matches.length && <p>{t('没有匹配图标，请尝试其他名称或图标集。', 'No matching icons. Try another name or collection.')}</p>}
    <div className="tasty-icon-pages"><button type="button" disabled={!page} onClick={() => setPage(n => n - 1)}>{t('上一页', 'Previous')}</button><button type="button" disabled={page + 1 >= pages} onClick={() => setPage(n => n + 1)}>{t('下一页', 'Next')}</button></div>
    {selectedSet && <p className="tasty-icon-credit">{selectedSet.name} · <a href={selectedSet.licenseUrl} target="_blank" rel="noreferrer">{selectedSet.license}</a> · <a href={`https://react-icons.github.io/react-icons/icons/${selectedSet.id}/`} target="_blank" rel="noreferrer">React Icons ↗</a></p>}
  </div>;
}
