import {TypeComposition,TypeLine,TypeRun,TypeSlot,type TypeStyle} from '../../src/tasty/mdx';

const variants:Record<string,TypeStyle>={
 sans:{font:'bebas-neue',weight:600,size:1.05},
 script:{font:'grand-hotel',weight:400,size:.8,offset:[0,-.005]},
 round:{font:'geist',weight:400,size:1.02},
};

/** All letter geometry lives in the public Tasty Text API. */
export function PosterType({mixed=true,eye}:{mixed?:boolean;eye:string}){
 return (
<TypeComposition as="h1" font="bebas-neue" weight={600} variants={mixed?variants:{...variants,script:variants.sans,round:variants.sans}} className="poster-type" aria-label="Anything worth having takes time.">
  <TypeLine fit leading={.94} className="poster-line line-one" aria-hidden="true">
   <TypeRun variant="sans" advance={.55} scale={[.84,1]}>A</TypeRun>
   <TypeRun variant="script" advance={.78}>N</TypeRun>
   <TypeRun variant="sans" advance={.59}>Y</TypeRun>
   <TypeRun variant="sans" advance={.60}>T</TypeRun>
   <TypeRun variant="script" advance={.62}>H</TypeRun>
   <TypeRun variant="script" advance={.44}>I</TypeRun>
   <TypeRun variant="script" advance={.78}>N</TypeRun>
   <TypeRun variant="round" advance={.83}>G</TypeRun>
  </TypeLine>
  <TypeLine fit leading={.90} className="poster-line line-two" aria-hidden="true">
   <TypeRun variant="sans" advance={.78}>W</TypeRun>
   <TypeRun variant="script" advance={.83}>O</TypeRun>
   <TypeRun variant="sans" advance={.56}>R</TypeRun>
   <TypeRun variant="sans" advance={.55}>T</TypeRun>
   <TypeRun variant="sans" advance={.59}>H</TypeRun>
   <TypeSlot width={.12}>{' '}</TypeSlot>
   <TypeRun variant="sans" advance={.61}>H</TypeRun>
   <TypeRun variant="script" advance={.72} kern={.04}>A</TypeRun>
   <TypeRun variant="sans" advance={.58}>V</TypeRun>
   <TypeRun variant="sans" advance={.25}>I</TypeRun>
   <TypeRun variant="sans" advance={.62}>N</TypeRun>
   <TypeRun variant="round" advance={.75}>G</TypeRun>
  </TypeLine>
  <TypeLine fit className="poster-line line-three" aria-hidden="true">
   <TypeRun variant="sans" advance={.57}>T</TypeRun>
   <TypeRun variant="sans" advance={.60}>A</TypeRun>
   <TypeRun variant="sans" advance={.60}>K</TypeRun>
   <TypeRun variant="sans" advance={.62}>E</TypeRun>
   <TypeRun variant="sans" advance={.68}>S</TypeRun>
   <TypeSlot width={.10}>{' '}</TypeSlot>
   <TypeSlot width={1.05} height={.79} offset={[0,.09]}><span className="poster-eye"><img src={eye} alt=""/></span></TypeSlot>
   <TypeSlot width={.10}>{' '}</TypeSlot>
   <TypeRun variant="sans" advance={.60}>T</TypeRun>
   <TypeRun variant="sans" advance={.27}>I</TypeRun>
   <TypeRun variant="script" advance={.95}>M</TypeRun>
   <TypeRun variant="script" advance={.68}>E</TypeRun>
  </TypeLine>
 </TypeComposition>
 );
}
