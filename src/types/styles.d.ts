/**
 * The Expo starter includes web-only CSS modules and a global stylesheet.
 * Keep their typings here so TypeScript can validate native and web routes
 * from the same project configuration.
 */
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

declare module '*.css';
