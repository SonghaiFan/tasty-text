import {pages} from './content';
import {chineseIntro} from './content.zh';
import authoring from '../../docs/zh/AUTHORING.md?raw';
const content:Record<string,string>={...chineseIntro,authoring};
const labels:Record<string,string>={mdx:'标准 MDX',authoring:'用组件写作',components:'组件',typography:'艺术字与贴纸',fonts:'字体',links:'链接预览'};
const groups:Record<string,string>={LEARN:'入门',REFERENCE:'参考'};
export const localizedPages=pages.map(page=>({...page,label:labels[page.id],group:groups[page.group],content:content[page.id]??page.content}));
