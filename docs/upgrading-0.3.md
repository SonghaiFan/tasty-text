# Upgrading from 0.2

0.3 is React and standard MDX only. The restricted-document pipeline is gone: `compileDocument`, `TastyDocument`, `TastyReader`, `projectText`, `exportPlainText`, the annotation proposal API, named `data` / `evidence`, `canonicalSource` and the Writer app. Compile documents with your MDX integration and pass values as props.

- Root names are now the author components: `Text`, `Value`, `Term`, `Bullet`, `Image`, `Video`, `Audio`, `Wikipedia`, `Discrete` and `Tristate` take ordinary props.
- Internal names became tags: `Symbol` → `Icon`, `Badge` → `Status`, `Meter` → `Progress`, `Sparkline` → `Line`, `BarChart` → `Bar`, `PieChart` → `Pie`, `BoxPlot` → `Box`.
- Replace `data="key"` with the values themselves, for example `export const visits = [...]` and `<Line values={visits}>`.
- Icon names are verified when their collection loads; `await preloadReactIcons(names)` / `preloadLucideIcons(names)` before server rendering.


[Back to Tasty Text](../README.md)
