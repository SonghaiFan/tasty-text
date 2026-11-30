'use client';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type Variables = {
  values: ReadonlyMap<string, number>;
  define: (name: string, initial: number, normalize: (value: number) => number) => void;
  set: (name: string, value: number) => void;
};
export const VariableContext = createContext<Variables | null>(null);

/** Each document owns its values, including when multiple examples share a page. */
export function VariableProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<ReadonlyMap<string, number>>(() => new Map());
  const define = useCallback((name: string, initial: number, normalize: (value: number) => number) => {
    setValues(previous => {
      const value = normalize(previous.get(name) ?? initial);
      return previous.get(name) === value ? previous : new Map(previous).set(name, value);
    });
  }, []);
  const set = useCallback((name: string, value: number) => {
    setValues(previous => previous.get(name) === value ? previous : new Map(previous).set(name, value));
  }, []);
  const context = useMemo(() => ({ values, define, set }), [values, define, set]);
  return <VariableContext.Provider value={context}>{children}</VariableContext.Provider>;
}

export interface VariableProps {
  name: string;
  select?: (value: number) => ReactNode;
  fallback?: ReactNode;
}

export function Variable({ name, select, fallback = '—' }: VariableProps) {
  const context = useContext(VariableContext);
  if (!context) throw new Error('Variable must be inside TastyText.');
  const value = context.values.get(name);
  return <>{value === undefined ? fallback : select ? select(value) : value}</>;
}

export function normalizeSliderValue(value: number, min: number, max: number, step: number) {
  const ticks = Math.min(Math.floor((max - min) / step), Math.max(0, Math.round((value - min) / step)));
  return Number((min + ticks * step).toPrecision(12));
}

interface SliderDefinition { name: string; min?: number; max?: number; step?: number; defaultValue?: number }

/** Used by the MDX transform, with initial values available during SSR as well. */
export function VariableScope({ definitions, children }: {
  definitions: SliderDefinition[]; children: (values: Record<string, number>) => ReactNode;
}) {
  const context = useContext(VariableContext);
  if (!context) throw new Error('Slider expressions must be inside TastyText.');
  const values = Object.fromEntries(definitions.map(({name, min = 0, max = 100, step = 1, defaultValue = min}) =>
    [name, context.values.get(name) ?? normalizeSliderValue(defaultValue, min, max, step)]));
  return <>{children(values)}</>;
}
