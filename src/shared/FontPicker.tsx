import {TASTY_FONTS,TASTY_FONT_GROUPS,type TastyFont} from '../tasty/fonts';
export function FontPicker({value,onChange,label='Font family'}:{value:TastyFont;onChange:(font:TastyFont)=>void;label?:string}){
 return <label className="font-picker">{label} <select value={value} onChange={event=>onChange(event.target.value as TastyFont)}>{TASTY_FONT_GROUPS.map(group=><optgroup key={group.id} label={group.label}>{TASTY_FONTS.filter(font=>font.category===group.id).map(font=><option key={font.id} value={font.id}>{font.label}</option>)}</optgroup>)}</select></label>;
}
