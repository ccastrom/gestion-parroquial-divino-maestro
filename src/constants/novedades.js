// Avisos del sistema para quien lo usa.
// Para publicar uno nuevo, agrégalo AL PRINCIPIO con un id mayor que el anterior:
// la ventana volverá a aparecer una vez.
// "secuencia" es opcional (el último valor sale destacado).
// Iconos disponibles: calendario, carpeta, impresora, campana, listo.
// Con tipo: 'correccion' el aviso va en la pestaña "Errores corregidos" (encabezado naranja).
// Para poner algo en negrita, enciérralo entre dos asteriscos: **así**.
const NOVEDADES = [
  {
    id: 3,
    titulo: 'Nuevo número de bautismo',
    resumen: 'Desde 2027, la **numeración** de los **trámites** parte en **1 cada año**. Los trámites de 2026 no cambian.',
    secuencia: ['1/2027', '2/2027', '3/2027', '1/2028'],
    puntos: [
      { icono: 'calendario', texto: 'Se asigna **automáticamente** al ingresar la **fecha del bautismo**.' },
      { icono: 'carpeta', texto: 'El mismo número aparece **en pantalla** y **en la ficha impresa**.' },
      { icono: 'impresora', texto: 'Si ya imprimió una ficha de un bautismo de **2027**, le invitamos a **imprimirla de nuevo**.' },
    ],
  },
  {
    id: 2,
    tipo: 'correccion',
    titulo: 'Bautizos con fecha pasada',
    resumen: 'Problemas que le impedían usar el sistema como corresponde.',
    puntos: [
      { icono: 'listo', texto: 'Ya puede cambiar el **estado** y la **hora** de un bautizo cuya fecha ya pasó.' },
      { icono: 'listo', texto: 'Completar la **reunión prebautismal** ya no reabre un bautizo **finalizado**.' },
    ],
  },
  {
    id: 1,
    titulo: 'Ventana de novedades',
    resumen: 'Aquí le avisaremos de los cambios del sistema. Esta ventana aparece una sola vez cuando hay algo nuevo.',
    puntos: [
      { icono: 'campana', texto: 'Para volver a leerlos, haga clic en la **campana amarilla**.' },
    ],
  },
];

module.exports = { NOVEDADES };
