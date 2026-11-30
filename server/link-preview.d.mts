import type {IncomingMessage,ServerResponse} from 'node:http';
export interface LinkMetadata {url:string;title?:string;description?:string;image?:string;imageAlt?:string;siteName?:string;fetchedAt:string}
export function publicAddress(address:string):boolean;
export function pageUrl(input:string):URL;
export function publicTarget(input:string):Promise<{url:URL;address:string;family:number}>;
export function extractMetadata(html:string,url:string):LinkMetadata;
export function fetchLinkMetadata(input:string):Promise<LinkMetadata>;
export function linkPreviewHandler(req:IncomingMessage,res:ServerResponse):Promise<void>;
