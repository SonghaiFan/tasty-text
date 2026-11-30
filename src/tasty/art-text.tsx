'use client';
import type {HTMLAttributes} from 'react';

export interface ArtTextProps extends HTMLAttributes<HTMLDivElement> {
 template?: 'poster' | 'literary';
}
/** Optional artwork layout. Effects and media are composed through children. */
export function ArtText({children,template='poster',className,...props}:ArtTextProps){
 return <div {...props} className={['tasty-art-text',className].filter(Boolean).join(' ')} data-template={template}><div className="tasty-art-text-content">{children}</div></div>;
}
