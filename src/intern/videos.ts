// Página oculta (no enlazada desde el portfolio, noindex).
// Los vídeos son de YouTube en modo "no listado": solo se ve el reproductor,
// no aparecen en el canal ni en búsquedas.
//
// Para añadir uno: copia el ID del enlace (lo que va después de `v=`).
//   https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  'dQw4w9WgXcQ'

export type Video = {
  /** ID de YouTube */
  id: string;
  title: string;
  /** Una línea: qué se ve y por qué es interesante */
  note: string;
  /** Etiqueta corta, p. ej. "Drohne", "Platine", "Test" */
  tag?: string;
};

export const videos: Video[] = [
  // Ejemplo (borra estas líneas cuando pongas los tuyos):
  // {
  //   id: 'dQw4w9WgXcQ',
  //   title: 'Erster Flug mit der neuen Elektronik',
  //   note: 'Kurzer Testflug nach dem Umbau. Die Platine läuft, nur die Telemetrie war noch wackelig.',
  //   tag: 'Drohne',
  // },
];
