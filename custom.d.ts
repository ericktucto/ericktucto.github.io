declare module '*.svg' {
  const content: string;
  export default content;
}

// Estilos importados solo por efecto secundario (los procesa webpack).
declare module '*.css';
declare module '*.sass';
