import type {ComponentName} from '../tasty/schema';
export const componentGroups=[
 {name:'Text',zh:'文字',description:['样式与数值','Style and numbers'],variants:['Text','Value']},
 {name:'Icon',zh:'图标',description:['文字旁的语义符号','Symbols beside words'],variants:['Symbol']},
 {name:'Status',zh:'状态',description:['清晰的状态标签','Readable status labels'],variants:['Badge']},
 {name:'Chart',zh:'图表',description:['行内数据可视化','Data in the sentence'],variants:['Sparkline','BarChart','PieChart','Meter','Bullet','BoxPlot']},
 {name:'Reference',zh:'引用',description:['词条、链接与释义','Articles, links and definitions'],variants:['Wikipedia','Link','Term']},
 {name:'Media',zh:'媒体',description:['图片、视频与音频','Images, video and audio'],variants:['Image','Video','Audio']},
] as const;
export const componentGroup=(name:string)=>componentGroups.find(g=>(g.variants as readonly string[]).includes(name))??componentGroups[0];
export const variantName:Record<ComponentName | 'Link',[string,string]>={Link:['链接','Link'],Text:['样式','Style'],Value:['数值','Number'],Symbol:['图标','Icon'],Badge:['状态','Status'],Sparkline:['折线','Line'],BarChart:['柱图','Bar'],PieChart:['饼图','Pie'],Meter:['进度','Progress'],Discrete:['离散刻线','Discrete'],Tristate:['三态','Tristate'],Bullet:['目标进度','Bullet'],BoxPlot:['分布','Box'],Term:['释义','Term'],Image:['图片','Image'],Video:['视频','Video'],Audio:['音频','Audio'],Wikipedia:['维基百科','Wikipedia']};
