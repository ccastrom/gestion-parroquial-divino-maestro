// El número de negocio se reinicia cada año de celebración. Antes de este año se muestra el id.
const PRIMER_ANIO_NUMERO_NEGOCIO = 2027;

const etiquetaTramite = (tramite) => {
  if (!tramite.numero_negocio_anual || !tramite.fecha_bautismo) return String(tramite.id);
  return `${tramite.numero_negocio_anual}/${new Date(tramite.fecha_bautismo).getUTCFullYear()}`;
};

// Clave para ordenar tablas: primero los que solo tienen id, luego por año y número
const ordenTramite = (tramite) => {
  if (!tramite.numero_negocio_anual || !tramite.fecha_bautismo) return tramite.id;
  return new Date(tramite.fecha_bautismo).getUTCFullYear() * 1000000 + tramite.numero_negocio_anual;
};

module.exports = { PRIMER_ANIO_NUMERO_NEGOCIO, etiquetaTramite, ordenTramite };
