# Icons

Lucide is the only built-in icon library. Use kebab-case names in both components:

```mdx
<Icon name="heart">Love</Icon>
<Sticker name="telescope" />
```

Before server rendering, `await preloadLucideIcons(['heart', 'telescope'])`. Import `LUCIDE_ICON_NAMES` only when building an icon picker.

## Optional libraries in your own application

Applications can install React Icons themselves. Tasty Text does not depend on it or ship its catalog. Import only the icons your application needs and register them once in a shared startup module imported by both the client and server entry points:

```sh
npm install react-icons
```

```tsx
import { FaHeart, FaFilePdf } from 'react-icons/fa6';
import { registerIcons } from 'tasty-text';

registerIcons('fa6', { FaHeart, FaFilePdf });
```

```mdx
<Icon name="fa6/FaHeart">Love</Icon>
<Sticker name="fa6/FaFilePdf" />
```

The explicit registration makes those names valid immediately, including during server rendering. Unregistered names fail validation. Collection names must be lowercase, cannot be `lucide`, and duplicate names cannot replace a different component. Register at application startup, not while rendering a component or handling a request. Preserve the optional library's own licenses and measure your application's output after adding icons.
