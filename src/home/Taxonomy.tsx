import type { ReactNode } from 'react';
import { TastyText, Text, Icon, Line, Bar, Pie, Status, Term } from '../tasty/mdx';

const preview = [2, 4, 3, 7, 6, 9, 8];

export function Taxonomy({ language }: { language: 'zh' | 'en' }) {
  const t = (zh: string, en: string) => language === 'zh' ? zh : en;
  const rows: [string, ReactNode][] = [
    [t('字体与排版', 'Typographic encoding'), <><Text size="small">small</Text> <strong>Bold</strong> <em>Italic</em> <Text color="red">Red</Text></>],
    [t('语义符号', 'Semantic symbols'), <><Icon name="lu/LuCircleCheck" color="green">{t('完成', 'Done')}</Icon> <Icon name="lu/LuTriangleAlert" color="amber">{t('注意', 'Caution')}</Icon> <Icon name="fa6/FaStar">{t('收藏', 'Saved')}</Icon></>],
    [t('微型可视化', 'Microvisualizations'), <><Line values={preview} domain={[0, 10]} unit="units">{t('趋势', 'Trend')}</Line> <Bar values={preview} domain={[0, 10]} unit="units">{t('分布', 'Series')}</Bar> <Pie value={3} total={4} color="blue">{t('占比', 'Share')}</Pie></>],
    [t('行内组件', 'Inline components'), <><Status status="success">{t('已完成', 'Completed')}</Status> <Status status="warning">{t('待处理', 'Pending')}</Status></>],
    [t('交互式解释', 'Interactive enrichment'), <><Term definition={t('在给定期间内，通过销售商品或提供服务获得的收入。', 'Income from selling goods or providing services over a given period.')}>{t('营收', 'Revenue')}</Term>.</>],
  ];
  return <div className="taxonomy">{rows.map(([label, sample], index) => <div className="taxonomy-row" key={label}>
    <span className="taxonomy-label">{label}</span>
    <div className={`taxonomy-samples ${index === 2 ? 'taxonomy-micro' : ''}`}><TastyText language={language} layout="natural"><p>{sample}</p></TastyText></div>
  </div>)}</div>;
}
