// Fotos informales para la página oculta.
// Fuera de la web pública a propósito: son fotos de trabajo, sin retocar.
//
// No están incluidas las dos capturas del software interno de la estación
// de tierra (IMG-20260611-WA0002 / WA0003): muestran la interfaz de la empresa.

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  /** Orientación, para que la rejilla no quede despareja */
  portrait?: boolean;
};

export const photos: Photo[] = [
  {
    src: '/img/informal-1.webp',
    alt: 'Pablo con el UAV en el coche, camino de una prueba',
    caption: 'Der Flieger, kurz vor dem Test',
  },
  {
    src: '/img/informal-2.webp',
    alt: 'Ala del UAV en el suelo durante una prueba',
    caption: 'Erster Flugversuch, viel Klebeband',
  },
  {
    src: '/img/informal-3.webp',
    alt: 'Controladora de vuelo sobre soporte impreso en 3D',
    caption: 'Flight Controller auf 3D-Druck-Halter',
    portrait: true,
  },
  {
    src: '/img/informal-4.webp',
    alt: 'Placas apiladas sobre la mesa de trabajo',
    caption: 'Platinen-Stapel auf dem Werktisch',
  },
];
