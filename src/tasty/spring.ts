/** Analytic spring; velocity is in units/second, damping is a ratio. */
export function springStep(position:number,velocity:number,target:number,seconds:number,response=.34,damping=1):[number,number]{
 const omega=2*Math.PI/response,offset=position-target;
 if(damping<1){
  const decayRate=damping*omega,frequency=omega*Math.sqrt(1-damping*damping);
  const decay=Math.exp(-decayRate*seconds),cos=Math.cos(frequency*seconds),sin=Math.sin(frequency*seconds);
  const b=(velocity+decayRate*offset)/frequency;
  const displacement=offset*cos+b*sin;
  return [target+decay*displacement,decay*((-offset*frequency*sin+b*frequency*cos)-decayRate*displacement)];
 }
 const c=velocity+omega*offset,decay=Math.exp(-omega*seconds);
 return [target+(offset+c*seconds)*decay,(velocity-omega*c*seconds)*decay];
}
export interface SpringFlight {velocity:number[];cancel:()=>void}
export function springFlight(from:number[],to:number[],velocity:number[],paint:(values:number[])=>void,complete:()=>void,options:{response?:number;damping?:number}={}):SpringFlight{
 let values=[...from],last=performance.now(),frame=0,cancelled=false;
 const flight:SpringFlight={velocity:from.map((_,i)=>velocity[i]||0),cancel:()=>{cancelled=true;cancelAnimationFrame(frame);}};
 paint(values);
 const tick=(now:number)=>{if(cancelled)return;const dt=Math.min((now-last)/1000,.064);last=now;
  values=values.map((value,i)=>{const next=springStep(value,flight.velocity[i],to[i],dt,options.response,options.damping);flight.velocity[i]=next[1];return next[0];});
  if(values.every((value,i)=>Math.abs(value-to[i])<.01&&Math.abs(flight.velocity[i])<.1)){paint(to);complete();return;}
  paint(values);frame=requestAnimationFrame(tick);
 };
 frame=requestAnimationFrame(tick);return flight;
}
