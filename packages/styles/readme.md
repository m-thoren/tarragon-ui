# @tarragon-ui/styles

Simple and opinionated CSS for Tarragon UI, including component styles and utility classes.

## Installation

```sh
npm install @tarragon-ui/styles
```

Or use pnpm or yarn:

```sh
pnpm add @tarragon-ui/styles
yarn add @tarragon-ui/styles
```

Import the package once from your application entry point:

```js
import '@tarragon-ui/styles';
```

This package includes the base styling for Tarragon UI components and layout utilities. Pair it with the JavaScript package for interactive behavior:

```js
import '@tarragon-ui/styles';
import '@tarragon-ui/js';
```

The CSS package is intentionally lightweight and designed to work with the documented HTML structure and state attributes used by the components.

## Animation utilities

Use an effect class for load-time animation, and add `animate-on-scroll` to use a view timeline where supported:

```html
<div class="animate-fade-in"></div>
<div class="animate-slide-up animate-on-scroll"></div>
```

Use `animate-stagger-children` on a parent and an effect class on each direct child to stagger load-time entrance effects. Scroll effects are staggered only when they fall back to load-time in browsers without scroll-timeline support. Animations are disabled for users who prefer reduced motion.
