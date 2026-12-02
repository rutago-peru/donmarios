/* Contenido de Don Mario's por mes.
   Para agregar un mes: copia un bloque {...} de MESES, cambia id, nombre y piezas,
   y sube los archivos a media/<id>/. El mes más reciente va primero.
   estado: "listo" | "proceso" | "pendiente"                                   */
var MESES = [
  {
    id: "2026-12", nombre: "Diciembre 2026", zip: "descargas/2026-12.zip",
    resumen: "14 publicaciones para Instagram, Facebook y WhatsApp: videos, flyers y carruseles para que la gente conozca a Don Mario y pida por la carta web.",
    piezas: [
      { fecha: "Mar 1 dic", tipo: "Video", titulo: "Presentación de Don Mario", para: "Que la gente conozca a Don Mario y su pollo a la brasa.", pide: "Comentar: ¿pierna o pecho?", estado: "listo",
        archivos: [{ v: "media/2026-12/video1.mp4", t: "media/2026-12/video1_t.jpg", n: "Video presentación (21 s)" }] },
      { fecha: "Jue 3 dic", tipo: "Flyer", titulo: "Hoy toca pollito", para: "Pedidos del día.", pide: "Etiquetar a quien le toca pollito hoy.", estado: "listo",
        archivos: [{ i: "media/2026-12/f1.jpg", t: "media/2026-12/f1_t.jpg", n: "Flyer Hoy toca pollito" }] },
      { fecha: "Sáb 5 dic", tipo: "Carrusel", titulo: "¿Cuál te toca hoy?", para: "Mostrar las porciones para que cada uno elija la suya.", pide: "Guardarlo para el próximo antojo.", estado: "listo",
        archivos: [
          { i: "media/2026-12/c1a.jpg", t: "media/2026-12/c1a_t.jpg", n: "1 · Portada" },
          { i: "media/2026-12/c1b.jpg", t: "media/2026-12/c1b_t.jpg", n: "2 · El Personal" },
          { i: "media/2026-12/c1c.jpg", t: "media/2026-12/c1c_t.jpg", n: "3 · Las 4 porciones" },
          { i: "media/2026-12/c1d.jpg", t: "media/2026-12/c1d_t.jpg", n: "4 · Pídelo en la carta" }] },
      { fecha: "Mar 8 dic", tipo: "Flyer", titulo: "Feriado con pollito", para: "Aprovechar el feriado de la Inmaculada Concepción.", pide: "Encuesta en historias: ¿pierna o pecho?", estado: "listo",
        archivos: [{ i: "media/2026-12/f2.jpg", t: "media/2026-12/f2_t.jpg", n: "Flyer Feriado" }] },
      { fecha: "Jue 10 dic", tipo: "Carrusel", titulo: "Cómo pedir en 4 pasos", para: "Enseñar a pedir por la carta web.", pide: "Compartirlo con quien pide por WhatsApp.", estado: "proceso", nota: "Falta la portada.",
        archivos: [
          { i: "media/2026-12/c2b.jpg", t: "media/2026-12/c2b_t.jpg", n: "Paso 1 · Entra a la carta" },
          { i: "media/2026-12/c2c.jpg", t: "media/2026-12/c2c_t.jpg", n: "Paso 2 · Elige tu pollito" },
          { i: "media/2026-12/c2d.jpg", t: "media/2026-12/c2d_t.jpg", n: "Paso 3 · Marca tu punto y paga" },
          { i: "media/2026-12/c2e.jpg", t: "media/2026-12/c2e_t.jpg", n: "Paso 4 · Envía tu pedido" }] },
      { fecha: "Sáb 12 dic", tipo: "Video", titulo: "POV: llegó el pollito a las 5", para: "Antojo de la tarde, cuando sale el pollo.", pide: "Comentar: ¿qué pides tú?", estado: "listo",
        archivos: [{ v: "media/2026-12/video2.mp4", t: "media/2026-12/video2_t.jpg", n: "Video POV 5:00 p. m. (18 s)" }] },
      { fecha: "Dom 13 dic", tipo: "Flyer", titulo: "Fin de semana de pollito", para: "Pedidos familiares del domingo.", pide: "Comentar su combo.", estado: "pendiente", archivos: [] },
      { fecha: "Jue 17 dic", tipo: "Carrusel", titulo: "La historia de Don Mario", para: "Que conozcan quién está detrás del pollo.", pide: "Compartir.", estado: "pendiente", archivos: [] },
      { fecha: "Sáb 19 dic", tipo: "Video", titulo: "Pollo recién salido", para: "Mostrar el pollo caliente, dorado, con papas y ensalada.", pide: "Comentar: ¿papas o ensalada?", estado: "proceso", nota: "Portada lista; el video está en armado.",
        archivos: [{ i: "media/2026-12/v3.jpg", t: "media/2026-12/v3_t.jpg", n: "Portada Recién salido" }] },
      { fecha: "Mar 22 dic", tipo: "Flyer", titulo: "Semana de pollito", para: "Recordar la carta en la semana de fiestas.", pide: "Etiquetar amigos.", estado: "listo",
        archivos: [{ i: "media/2026-12/f4.jpg", t: "media/2026-12/f4_t.jpg", n: "Flyer Semana de pollito" }] },
      { fecha: "Jue 24 dic", tipo: "Flyer", titulo: "Nochebuena con pollito", para: "Pedidos para la cena de Nochebuena.", pide: "Etiquetar a la familia.", estado: "listo",
        archivos: [{ i: "media/2026-12/f5.jpg", t: "media/2026-12/f5_t.jpg", n: "Flyer Nochebuena" }] },
      { fecha: "Sáb 26 dic", tipo: "Carrusel", titulo: "Lo que dicen nuestros clientes", para: "Confianza con opiniones reales.", pide: "Dejar su reseña.", estado: "pendiente", nota: "Necesita reseñas reales de clientes.", archivos: [] },
      { fecha: "Mar 29 dic", tipo: "Video", titulo: "Gracias por un año de pollito", para: "Agradecer y cerrar el año cerca de los clientes.", pide: "Contar su pedido favorito del año.", estado: "proceso", nota: "Falta voz y música.",
        archivos: [{ v: "media/2026-12/video4.mp4", t: "media/2026-12/video4_t.jpg", n: "Video Gracias (9 s)" }] },
      { fecha: "Jue 31 dic", tipo: "Flyer", titulo: "Cerramos el año", para: "Pedidos para la última noche del año.", pide: "Comentar qué piden para cerrar el año.", estado: "listo",
        archivos: [{ i: "media/2026-12/f6.jpg", t: "media/2026-12/f6_t.jpg", n: "Flyer Cierre de año" }] }
    ]
  },
  {
    id: "2026-11", nombre: "Noviembre 2026", zip: "descargas/2026-11.zip",
    resumen: "Arranque de la carta web y primera promoción por WhatsApp.",
    piezas: [
      { fecha: "Sáb 28 nov", tipo: "Flyer", titulo: "Pide tu combo", para: "Primera promoción en el estado de WhatsApp, con QR a la carta.", pide: "Escanear el QR y pedir.", estado: "listo",
        archivos: [{ i: "media/2026-11/combo.jpg", t: "media/2026-11/combo_t.jpg", n: "Flyer Pide tu combo" }] }
    ]
  }
];
