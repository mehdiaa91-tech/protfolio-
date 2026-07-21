// globals.d.ts
declare module '*.css' {
  const content: string;
  export default content;
}

// Optional: for CSS modules
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}