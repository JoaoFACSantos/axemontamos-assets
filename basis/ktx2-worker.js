// Worker das texturas KTX2 da cave pré-calculada (src/components/home/scene/Cave.tsx). É um ficheiro do próprio site, e não um blob:,
// para ter a sua própria CSP (next.config.ts). O transcoder Basis cria funções com new Function (embind), o que a
// CSP das páginas não deixa e um worker blob: herdava. A primeira mensagem traz o endereço (blob:) do código que o
// KTX2Loader do three monta (constantes + transcoder + worker); as seguintes são as do próprio KTX2Loader.
self.onmessage = (e) => {
  self.onmessage = null;
  importScripts(e.data.src);
};
