declare module '*.css';
declare module '*.scss';
declare module '*.pdf' {
  const src: string;
  export default src;
}
declare module '*.svg' {
  const src: string | { src: string; height: number; width: number };
  export default src;
}
