/**
 * Las 13 secciones del DS-160 de "Mi proceso" y cuándo cuenta cada una como completa.
 * Los nombres de campo son los mismos que usaba la plataforma anterior (formData) cuando existían,
 * así el panel del equipo los sigue mostrando.
 */

type Datos = Record<string, string | undefined>;

export type Seccion = {
  n: number;
  titulo: string;
  campos: string[];
  opcionales?: string[];
  /** Campos que solo se piden según otra respuesta. */
  siAplica?: (d: Datos) => string[];
  /** Solo para el titular (los acompañantes no la llenan). */
  soloTitular?: boolean;
};

const lleno = (v?: string) => !!v && v.trim() !== "";

export const SECCIONES: Seccion[] = [
  {
    n: 1, titulo: "1. Información personal",
    campos: ["apellidos", "nombres", "nombre_alfabeto_nativo", "otros_nombres", "sexo", "fecha_nacimiento", "ciudad_nacimiento", "estado_nacimiento", "pais_nacimiento", "nacionalidad", "otra_nacionalidad", "residente_otro_pais", "id_nacional", "ssn_usa", "itin_usa"],
    opcionales: ["nombre_alfabeto_nativo", "ssn_usa", "itin_usa"],
  },
  {
    n: 2, titulo: "2. Tus estudios en EE. UU.", soloTitular: true,
    campos: ["motivo_estudio_ingles", "nombre_escuela", "programa_escuela", "ciudad_escuela", "numero_sevis", "semestre_inicio", "fecha_fin_programa", "horario_estudio", "rechazo_estudiante_previo"],
  },
  {
    n: 3, titulo: "3. Estado civil",
    campos: ["estado_civil", "nombre_conyuge", "fecha_nacimiento_conyuge", "nacionalidad_conyuge", "ciudad_conyuge", "direccion_conyuge"],
    siAplica: (d) => (d.estado_civil === "Casado(a)" || d.estado_civil === "Unión libre" ? [] : ["nombre_conyuge", "fecha_nacimiento_conyuge", "nacionalidad_conyuge", "ciudad_conyuge", "direccion_conyuge"]),
  },
  {
    n: 4, titulo: "4. Pasaporte",
    campos: ["tipo_pasaporte", "num_pasaporte", "pais_pasaporte", "ciudad_pasaporte", "fecha_emision_pasaporte", "fecha_expiracion_pasaporte", "perdio_pasaporte"],
  },
  {
    n: 5, titulo: "5. Dirección y contacto",
    campos: ["direccion_domicilio", "ciudad_domicilio", "estado_domicilio", "codigo_postal", "pais_domicilio", "direccion_postal_diferente", "celular_contacto", "telefono_secundario", "telefono_trabajo_contacto", "otros_telefonos", "email_contacto", "otros_correos"],
    opcionales: ["telefono_secundario", "telefono_trabajo_contacto"],
  },
  {
    n: 6, titulo: "6. Patrocinador",
    campos: ["quien_paga", "sponsor_nombres", "sponsor_parentesco", "sponsor_celular", "sponsor_email", "sponsor_direccion"],
    siAplica: (d) => (d.quien_paga === "Yo mismo" ? ["sponsor_nombres", "sponsor_parentesco", "sponsor_celular", "sponsor_email", "sponsor_direccion"] : []),
  },
  {
    n: 7, titulo: "7. Hijos",
    campos: ["tiene_hijos", "hijo1_nombres", "hijo1_fecha_nac", "hijo1_viaja"],
    siAplica: (d) => (d.tiene_hijos === "Sí" ? [] : ["hijo1_nombres", "hijo1_fecha_nac", "hijo1_viaja"]),
  },
  {
    n: 8, titulo: "8. Padres",
    campos: ["apellidos_papa", "nombres_papa", "fecha_nac_papa", "papa_en_usa", "apellidos_mama", "nombres_mama", "fecha_nac_mama", "mama_en_usa"],
  },
  {
    n: 9, titulo: "9. Trabajo",
    campos: ["ocupacion", "trabajo_empresa", "trabajo_direccion", "trabajo_telefono", "trabajo_fecha_inicio", "trabajo_salario", "trabajo_descripcion", "trabajo_anterior_si"],
    siAplica: (d) => (d.ocupacion === "Estudiante" || d.ocupacion === "Sin empleo" ? ["trabajo_empresa", "trabajo_direccion", "trabajo_telefono", "trabajo_fecha_inicio", "trabajo_salario", "trabajo_descripcion"] : []),
  },
  {
    n: 10, titulo: "10. Secundaria",
    campos: ["secundaria_nombre", "secundaria_direccion", "secundaria_fecha_inicio", "secundaria_fecha_fin"],
  },
  {
    n: 11, titulo: "11. Universidad",
    campos: ["estudio_universidad", "universidad_nombre", "universidad_programa", "universidad_direccion", "universidad_fecha_inicio", "universidad_fecha_fin"],
    siAplica: (d) => (d.estudio_universidad === "No" ? ["universidad_nombre", "universidad_programa", "universidad_direccion", "universidad_fecha_inicio", "universidad_fecha_fin"] : []),
  },
  {
    n: 12, titulo: "12. Viajes y redes sociales",
    campos: ["usa_hospedaje_direccion", "fecha_llegada", "estuvo_en_usa", "tiene_visa_turista", "familia_en_usa", "paises_visitados", "idiomas_habla", "redes_sociales", "servicio_militar", "organizaciones"],
    opcionales: ["paises_visitados"],
  },
  {
    n: 13, titulo: "13. Contactos de emergencia",
    campos: ["c1_nombre", "c1_telefono", "c1_email", "c1_direccion", "c2_nombre", "c2_telefono", "c2_email", "c2_direccion"],
  },
];

export function seccionCompleta(s: Seccion, d: Datos): boolean {
  const saltar = new Set([...(s.opcionales || []), ...(s.siAplica ? s.siAplica(d) : [])]);
  return s.campos.every((c) => saltar.has(c) || lleno(d[c]));
}

export function seccionesDe(titular: boolean) {
  return SECCIONES.filter((s) => titular || !s.soloTitular);
}

/**
 * Campos que el panel del equipo de antes leía con otro nombre. Se escriben también así
 * para que el expediente se vea completo en /staff.
 */
export function camposCompatibles(d: Datos): Record<string, string> {
  const extra: Record<string, string> = {};
  const junta = (...v: (string | undefined)[]) => v.filter(lleno).join(" ").trim();
  if (lleno(d.nombres_papa) || lleno(d.apellidos_papa)) extra.nombre_papa = junta(d.nombres_papa, d.apellidos_papa);
  if (lleno(d.nombres_mama) || lleno(d.apellidos_mama)) extra.nombre_mama = junta(d.nombres_mama, d.apellidos_mama);
  if (lleno(d.quien_paga)) extra.tiene_patrocinador = d.quien_paga === "Yo mismo" ? "No" : "Sí";
  if (lleno(d.tiene_hijos)) extra.hijos_count = d.tiene_hijos === "Sí" ? "1" : "0";
  if (lleno(d.ciudad_nacimiento)) extra.lugar_nacimiento = junta(d.ciudad_nacimiento, d.estado_nacimiento);
  if (lleno(d.fecha_fin_programa) && lleno(d.semestre_inicio)) extra.duracion_estudio = `${d.semestre_inicio} a ${d.fecha_fin_programa}`;
  return extra;
}
