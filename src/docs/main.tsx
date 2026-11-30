import {Brand} from '../shared/Brand';
import '../styles/report-base.css';
import React, { useEffect, useMemo, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { pages as englishPages } from './content';
import { localizedPages } from './localization';
import { useLanguage } from '../shared/language';
import './docs.css';

type Node = { type: string; value?: string; depth?: number; url?: string; ordered?: boolean; start?: number; children?: Node[]; lang?: string; headingId?: string };
const parser = unified().use(remarkParse);
const base = import.meta.env.BASE_URL;
const playground = import.meta.env.VITE_PLAYGROUND_URL || '/playground/';
const repo = 'https://github.com/SonghaiFan/tasty-text';
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
const plain = (node: Node): string => node.value || (node.children || []).map(plain).join('');
const routes: Record<string, string> = { 'AUTHORING.md': 'authoring', 'ARCHITECTURE.md': 'api', 'RELEASE-0.2.md': 'release' };
function link(url: string) {
  if (url.startsWith('#')) return url;
  const filename = url.split('/').pop() || '';
  if (routes[filename]) return `#${routes[filename]}`;
  if (/^https?:\/\//.test(url) || url.startsWith('mailto:')) return url;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return '#mdx';
  return `${repo}/blob/main/${url.startsWith('../') ? url.slice(3) : `docs/${url}`}`;
}
function Markdown({ nodes, pageId }: { nodes: Node[]; pageId: string }) {
  function render(node: Node, key: number): ReactNode {
    const children = node.children?.map(render);
    switch (node.type) {
      case 'text': return node.value;
      case 'paragraph': return <p key={key}>{children}</p>;
      case 'heading': {
        const tag = `h${node.depth}` as 'h1' | 'h2' | 'h3';
        return React.createElement(tag, { key, id: node.headingId || slug(plain(node)) }, children);
      }
      case 'strong': return <strong key={key}>{children}</strong>;
      case 'emphasis': return <em key={key}>{children}</em>;
      case 'inlineCode': return <code key={key}>{node.value}</code>;
      case 'code': return <div className="docs-code" key={key}><div>{node.lang || 'text'}</div><pre tabIndex={0}><code>{node.value}</code></pre></div>;
      case 'list': return node.ordered ? <ol key={key} start={node.start}>{children}</ol> : <ul key={key}>{children}</ul>;
      case 'listItem': return <li key={key}>{children}</li>;
      case 'blockquote': return <blockquote key={key}>{children}</blockquote>;
      case 'link': return <a key={key} href={link(node.url || '')}>{children}</a>;
      case 'break': return <br key={key} />;
      case 'thematicBreak': return <hr key={key} />;
      default: return <React.Fragment key={key}>{children || node.value}</React.Fragment>;
    }
  }
  return <div className="docs-prose" data-page={pageId}>{nodes.map(render)}</div>;
}
function App() {
  const [language, setLanguage] = useLanguage();
  const t = (zh: string, en: string) => language === 'zh' ? zh : en;
  const pages = language === 'zh' ? localizedPages : englishPages;
  const [hash, setHash] = useState(window.location.hash.slice(1));
  const [query, setQuery] = useState('');
  const route = hash.split('/')[0] || 'mdx';
  const page = pages.find(item => item.id === route) || pages[0];
  const index = pages.indexOf(page);
  const nodes = useMemo(() => {
    const translated = (parser.parse(page.content) as unknown as Node).children || [];
    const original = (parser.parse(englishPages[index].content) as unknown as Node).children || [];
    const ids = original.filter(node => node.type === 'heading').map(node => slug(plain(node)));
    let headingIndex = 0;
    return translated.map(node => node.type === 'heading' ? { ...node, headingId: ids[headingIndex++] } : node);
  }, [page, index]);
  const headings = nodes.filter(node => node.type === 'heading' && node.depth === 2);
  const visiblePages = pages.filter(item => `${item.label} ${item.description} ${item.content}`.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    const change = () => setHash(window.location.hash.slice(1));
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    document.title = `${page.label} · ${language === 'zh' ? 'Tasty Text 文档' : 'Tasty Text documentation'}`;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    const section = hash.split('/')[1];
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, page, language]);
  return <>
    <a className="docs-skip" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>{t('跳转到正文', 'Skip to content')}</a>
    <header className="docs-header">
      <a className="docs-brand" href={base} aria-label="Tasty Text home"><Brand/></a>
      <a className="docs-title" href="#mdx">{t('文档', 'Documentation')}</a>
      <nav aria-label={t('项目导航', 'Project navigation')}><button className="docs-language" onClick={() => { setLanguage(language === 'zh' ? 'en' : 'zh'); setQuery(''); }} aria-label={t('Switch to English', '切换到中文')}>{t('EN', '中文')}</button><a className="docs-home" href={base}>{t('首页', 'Home')}</a><a className="docs-playground" href={playground}>Playground <span aria-hidden="true">↗</span></a></nav>
    </header>
    <div className="docs-layout">
      <aside className="docs-sidebar">
        <label className="docs-search"><span>{t("查找指南", "Find a guide")}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} aria-label={t("搜索文档", "Search documentation")} placeholder={t("搜索文档…", "Search documentation…")} /></label>
        <nav aria-label={t("文档目录", "Documentation")}>
          {visiblePages.length === 0 && <p className="docs-empty">{t("没有找到指南，试试“图表”或“字体”。", "No matching guides. Try “charts” or “fonts”.")}</p>}
          {visiblePages.map((item, i) => <React.Fragment key={item.id}>
            {(i === 0 || visiblePages[i - 1].group !== item.group) && <p className="docs-group">{({ LEARN: 'Learn', GUIDES: 'Guides', REFERENCE: 'Reference', PROJECT: 'Project' } as Record<string, string>)[item.group] || item.group}</p>}
            <a href={`#${item.id}`} aria-current={page.id === item.id ? 'page' : undefined} onClick={() => setQuery('')}>{item.label}</a>
          </React.Fragment>)}
        </nav>
        <div className="docs-version">v0.2.0 <span>{t("研究原型", "Research prototype")}</span></div>
      </aside>
      <main id="main-content" tabIndex={-1} className="docs-main">
        <div className="docs-breadcrumb">{t("文档", "Documentation")} <span>/</span> {page.label}</div>
        <Markdown nodes={nodes} pageId={page.id} />
        <nav className="docs-pagination" aria-label={t("指南导航", "Guide navigation")}>
          {index > 0 ? <a href={`#${pages[index - 1].id}`}><span>{t("← 上一篇", "← Previous")}</span>{pages[index - 1].label}</a> : <span />}
          {index < pages.length - 1 && <a href={`#${pages[index + 1].id}`}><span>{t("下一篇 →", "Next →")}</span>{pages[index + 1].label}</a>}
        </nav>
        <footer className="docs-footer">{t("文字为先，意义相随。", "Words first. Meaning, close by.")}<a href={repo}>{t("源代码仓库 ↗", "Source repository ↗")}</a></footer>
      </main>
      <aside className="docs-toc"><p>{t("本页目录", "On this page")}</p><nav aria-label={t("本页目录", "On this page")}>{headings.map(node => <a key={plain(node)} href={`#${page.id}/${node.headingId || slug(plain(node))}`}>{plain(node)}</a>)}</nav></aside>
    </div>
  </>;
}
import '../styles/apple-theme.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
