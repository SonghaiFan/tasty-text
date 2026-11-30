import {Brand} from '../shared/Brand';
import {useLanguage} from '../shared/language';
import {useEffect,useState} from 'react';
import {MdxPreview} from '../shared/MdxPreview';
import {storySource} from '../shared/apollo-story';

const repo = "https://github.com/SonghaiFan/tasty-text";
const usage = "import Content from './story.mdx';\nimport { TastyText, tastyComponents } from 'tasty-text/mdx';\nimport 'tasty-text/styles.css';\n\n<TastyText layout=\"optimized\">\n  <Content components={tastyComponents} />\n</TastyText>";
export function Home() {
  const [lang, setLang] = useLanguage();
  const [copied, setCopied] = useState("");
  const i = lang === "zh" ? 0 : 1;
  const t = (zh: string, en: string) => (i === 0 ? zh : en);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(usage);
      setCopied(t("已复制", "Copied"));
    } catch {
      setCopied(t("请选中下方代码复制", "Select the code to copy"));
    }
  }
  return (
    <div className="home">
      <a className="skip-link" href="#content">
        {t("跳到正文", "Skip to content")}
      </a>
      <header className="home-nav shell">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="Tasty Text home">
          <Brand/>
        </a>
        <nav aria-label={t("主导航", "Main navigation")}>
          <a href={import.meta.env.VITE_PLAYGROUND_URL||'/playground/'}>{t("示例", "Examples")}</a>
          <a href="#get-started">{t("接入", "Get started")}</a>
          <a href={`${import.meta.env.BASE_URL}docs/`}>
            {t("文档", "Docs")} ↗
          </a>
        </nav>
        <div className="nav-end">
          <button
            className="language"
            onClick={() => {
              setLang(lang === "zh" ? "en" : "zh");
              setCopied("");
            }}
            aria-label={t("Switch to English", "切换到中文")}
          >
            {t("EN", "中文")}
          </button>
          <a href={repo} className="repo-link">
            GitHub ↗
          </a>
        </div>
      </header>
      <main id="content">
        <section className="hero shell">
          <div className="hero-copy">
            <p className="product-name">Tasty Text</p>
            <h1>
              A little more Markdown.
              <br />
              <span>A little more taste.</span>
            </h1>
            <p className="hero-description">
              {t(
                "比纯 Markdown 多写一点，让文字多一点丰富、优雅的滋味。",
                "Start with the sentence. Add a small chart, an explanation, or a little expressive type. Keep the words at the heart of it.",
              )}
            </p>
            <div className="hero-actions">
              <a className="button primary" href={import.meta.env.VITE_PLAYGROUND_URL || "/playground/"}>
                {t("打开 Playground", "Open playground")}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href={import.meta.env.VITE_PLAYGROUND_URL||'/playground/'}>
                {t("看看能做什么", "Explore the components")}{" "}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-demo" data-tasty-media-root>
            <div className="apollo-home-case"><p className="comparison-label">Apollo 11 · NASA</p><MdxPreview source={storySource}/><a className="text-link" href={`${import.meta.env.VITE_PLAYGROUND_URL||'/playground/'}#apollo`}>{t('修改这个案例','Edit this example')} ↗</a></div>
          </div>
        </section>
        <section
          className="premise shell"
          aria-label={t("产品概念", "The idea")}
        >
          <p>
            {t("仍然是一段文字。", "Still a paragraph.")}{" "}
            <span>
              {t(
                "现在，重点看得见，数据读得懂，解释触手可及。",
                "Now with emphasis you can see, data you can read, and context you can open.",
              )}
            </span>
          </p>
          <div className="tech-line">
            <span>React</span>
            <span>TypeScript</span>
            <span>Markdown + JSX</span>
          </div>
        </section>
        <section id="get-started" className="integration shell">
          <div className="integration-copy">
            <h2>
              {t("写你熟悉的 Markdown。", "Write familiar Markdown.")}
              <br />
              {t("多加一点 JSX。", "Add a little JSX.")}
            </h2>
            <p>
              {t(
                "使用现有的标准 MDX 编译器，导入行内组件或传入 components 映射。Tasty Text 丰富句子，Pretext 优化段落排版。",
                "Use your existing MDX compiler. Import inline components or pass the components map. Tasty Text enriches sentences; Pretext lays out paragraphs.",
              )}
            </p>
            <a className="text-link" href={`${import.meta.env.BASE_URL}docs/#mdx`}>
              {t("阅读接入指南", "Read the integration guide")} ↗
            </a>
            <p><a className="text-link" href={`${import.meta.env.BASE_URL}mdx/`}>{t("体验标准 MDX 示例", "Try the standard MDX example")} ↗</a></p>
            <p className="package-note">
              {t(
                "从源码运行 npm pack，即可在项目中安装。",
                "Run npm pack from the source to install in your project.",
              )}
            </p>
          </div>
          <div className="code-panel">
            <div className="code-top">
              <span>App.tsx</span>
              <button className="text-button" onClick={copy}>
                {t("复制代码", "Copy code")}
              </button>
            </div>
            <pre>
              <code>{usage}</code>
            </pre>
            <p className="copy-status" role="status">
              {copied}
            </p>
          </div>
        </section>
      </main>
      <footer className="home-footer shell">
        <a className="brand" href={import.meta.env.BASE_URL}>
          <Brand/>
        </a>
        <span>
          {t(
            "让视觉，留在文字的语境里。",
            "Visual context, in the flow of words.",
          )}
        </span>
        <a href={`${repo}/releases`}>
          {t("项目与发布", "Project & releases")} ↗
        </a>
      </footer>
    </div>
  );
}
