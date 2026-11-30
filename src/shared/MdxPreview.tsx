import {Component,useEffect,useState,type ReactNode} from 'react';
import {tastyComponents,TastyText,type TastyTextProps} from '../tasty/mdx';
import {compileMdx} from './compile-mdx';
import './mdx-preview.css';
const components={...tastyComponents,TastyText};
class PreviewBoundary extends Component<{children:ReactNode},{error:string}> {
 state={error:''};
 static getDerivedStateFromError(error:unknown){return {error:error instanceof Error?error.message:String(error)};}
 render(){return this.state.error?<p role="alert" className="tasty-mdx-error">{this.state.error}</p>:this.props.children;}
}
export function MdxPreview({source,layout="balanced",font}:{source:string}&Pick<TastyTextProps,'layout'|'font'>){
 const [preview,setPreview]=useState<{Content:Awaited<ReturnType<typeof compileMdx>>;source:string}|null>(null);
 const [error,setError]=useState('');
 useEffect(()=>{
  let cancelled=false;
  const timer=setTimeout(()=>{compileMdx(source).then(Content=>{if(!cancelled){setPreview({Content,source});setError('');}},reason=>{if(!cancelled)setError(reason instanceof Error?reason.message:String(reason));});},150);
  return()=>{cancelled=true;clearTimeout(timer);};
 },[source]);
 return <>{preview&&<PreviewBoundary key={preview.source}><TastyText layout={layout} font={font}><preview.Content components={components}/></TastyText></PreviewBoundary>}{error&&<><p role="alert" className="tasty-mdx-error">{error}</p>{preview&&<p className="tasty-mdx-note">当前显示上一次有效预览。</p>}</>}</>;
}
