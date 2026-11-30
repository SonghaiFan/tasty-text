'use client';
import { useContext, useEffect, useId, useState, type ReactNode } from 'react';
import { VariableContext, normalizeSliderValue } from './variable.js';

export interface SliderProps {
  label: string;
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  unit?: string;
  children?: (value: number) => ReactNode;
}

/** A local numeric variable, shared with the MDX expression in children. */
export function Slider({ label, name, min = 0, max = 100, step = 1, defaultValue = min, unit = '', children }: SliderProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const variables = useContext(VariableContext);
  const define = variables?.define;
  useEffect(() => {
    if (name && define) define(name, defaultValue, input => normalizeSliderValue(input, min, max, step));
  }, [name, define, min, max, step, defaultValue]);
  if (name !== undefined && (!name.trim() || !variables)) throw new Error('A named Slider needs a nonempty name and a TastyText scope.');
  if (![min, max, step, defaultValue].every(Number.isFinite) || max <= min || step <= 0) {
    throw new Error('Slider requires finite bounds with max > min and step > 0.');
  }
  const input = name ? variables?.values.get(name) ?? defaultValue : value;
  const display = normalizeSliderValue(input, min, max, step);
  return <div className="tasty-slider">
    <div className="tasty-slider-heading">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{display}{unit && ` ${unit}`}</output>
    </div>
    <input id={id} type="range" min={min} max={max} step={step} value={display}
      aria-valuetext={`${display}${unit ? ` ${unit}` : ''}`}
      onChange={event => {
        const next = event.currentTarget.valueAsNumber;
        if (name) variables!.set(name, next);
        else setValue(next);
      }} />
    {children && <div className="tasty-slider-content">{children(display)}</div>}
  </div>;
}
