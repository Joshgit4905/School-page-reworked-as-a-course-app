// ============================================================
// Datos mock centralizados para Proyecta UTCH
// ============================================================

export interface Alumno {
  id: string;
  nombre: string;
  apellidos: string;
  matricula: string;
  carrera: string;
  cuatrimestre: number;
  totalCuatrimestres: number;
  email: string;
  creditosAcumulados: number;
  creditosTotales: number;
  promedioGeneral: number;
  // Extended profile fields
  curp: string;
  nss: string;
  fechaNacimiento: string;
  genero: string;
  estadoCivil: string;
  telefono: string;
  celular: string;
  direccion: string;
  colonia: string;
  ciudad: string;
  estado: string;
  codigoPostal: string;
  grupoSanguineo: string;
  contactoEmergencia: string;
  telefonoEmergencia: string;
  turno: string;
  modalidad: string;
  generacion: string;
  fechaIngreso: string;
  estatus: string;
  tutor: string;
  emailTutor: string;
}

export const alumnoData: Alumno = {
  id: "1",
  nombre: "Carlos Eduardo",
  apellidos: "Martinez Lopez",
  matricula: "21310145",
  carrera: "TSU en Tecnologias de la Informacion",
  cuatrimestre: 5,
  totalCuatrimestres: 6,
  email: "carlos.martinez@utch.edu.mx",
  creditosAcumulados: 187,
  creditosTotales: 240,
  promedioGeneral: 9.2,
  // Extended profile
  curp: "MALC020315HCHPRR09",
  nss: "12345678901",
  fechaNacimiento: "15 de Marzo, 2002",
  genero: "Masculino",
  estadoCivil: "Soltero",
  telefono: "(614) 432-1234",
  celular: "(614) 555-8765",
  direccion: "Av. Tecnologico #4501",
  colonia: "Col. Nombre de Dios",
  ciudad: "Chihuahua",
  estado: "Chihuahua",
  codigoPostal: "31310",
  grupoSanguineo: "O+",
  contactoEmergencia: "Maria Lopez Hernandez",
  telefonoEmergencia: "(614) 432-5678",
  turno: "Matutino",
  modalidad: "Presencial",
  generacion: "2021-2023",
  fechaIngreso: "Septiembre 2021",
  estatus: "Activo",
  tutor: "Ing. Roberto Salazar Mendoza",
  emailTutor: "roberto.salazar@utch.edu.mx",
};

// ============================================================
// KARDEX - Calificaciones por cuatrimestre
// ============================================================

export interface Materia {
  clave: string;
  nombre: string;
  creditos: number;
  parcial1: number;
  parcial2: number;
  parcial3: number;
  final: number;
  estado: "aprobado" | "reprobado";
}

export interface Cuatrimestre {
  numero: number;
  periodo: string;
  materias: Materia[];
  promedio: number;
  creditosObtenidos: number;
}

export const kardexData: Cuatrimestre[] = [
  {
    numero: 1,
    periodo: "Sep 2021 - Dic 2021",
    promedio: 9.0,
    creditosObtenidos: 40,
    materias: [
      { clave: "TI-101", nombre: "Fundamentos de TI", creditos: 8, parcial1: 9.0, parcial2: 8.5, parcial3: 9.2, final: 8.9, estado: "aprobado" },
      { clave: "MA-101", nombre: "Matematicas I", creditos: 8, parcial1: 8.5, parcial2: 9.0, parcial3: 8.8, final: 8.8, estado: "aprobado" },
      { clave: "PR-101", nombre: "Fundamentos de Programacion", creditos: 8, parcial1: 9.5, parcial2: 9.8, parcial3: 9.5, final: 9.6, estado: "aprobado" },
      { clave: "IN-101", nombre: "Ingles I", creditos: 8, parcial1: 9.0, parcial2: 8.5, parcial3: 9.0, final: 8.8, estado: "aprobado" },
      { clave: "EX-101", nombre: "Expresion Oral y Escrita", creditos: 8, parcial1: 9.2, parcial2: 9.0, parcial3: 9.5, final: 9.2, estado: "aprobado" },
    ],
  },
  {
    numero: 2,
    periodo: "Ene 2022 - Abr 2022",
    promedio: 9.3,
    creditosObtenidos: 40,
    materias: [
      { clave: "BD-201", nombre: "Bases de Datos", creditos: 8, parcial1: 9.5, parcial2: 9.0, parcial3: 9.8, final: 9.4, estado: "aprobado" },
      { clave: "PR-201", nombre: "Programacion Orientada a Objetos", creditos: 8, parcial1: 9.8, parcial2: 9.5, parcial3: 9.2, final: 9.5, estado: "aprobado" },
      { clave: "MA-201", nombre: "Matematicas II", creditos: 8, parcial1: 9.0, parcial2: 8.8, parcial3: 9.5, final: 9.1, estado: "aprobado" },
      { clave: "RE-201", nombre: "Redes de Computadoras", creditos: 8, parcial1: 9.2, parcial2: 9.5, parcial3: 9.0, final: 9.2, estado: "aprobado" },
      { clave: "IN-201", nombre: "Ingles II", creditos: 8, parcial1: 9.5, parcial2: 9.2, parcial3: 9.0, final: 9.2, estado: "aprobado" },
    ],
  },
  {
    numero: 3,
    periodo: "May 2022 - Ago 2022",
    promedio: 9.1,
    creditosObtenidos: 40,
    materias: [
      { clave: "DW-301", nombre: "Desarrollo Web", creditos: 8, parcial1: 9.8, parcial2: 9.5, parcial3: 10.0, final: 9.8, estado: "aprobado" },
      { clave: "SO-301", nombre: "Sistemas Operativos", creditos: 8, parcial1: 8.5, parcial2: 9.0, parcial3: 8.8, final: 8.8, estado: "aprobado" },
      { clave: "BD-301", nombre: "Administracion de Bases de Datos", creditos: 8, parcial1: 9.0, parcial2: 9.2, parcial3: 9.0, final: 9.1, estado: "aprobado" },
      { clave: "IN-301", nombre: "Ingles III", creditos: 8, parcial1: 9.2, parcial2: 9.0, parcial3: 8.8, final: 9.0, estado: "aprobado" },
      { clave: "ET-301", nombre: "Etica Profesional", creditos: 8, parcial1: 9.5, parcial2: 9.0, parcial3: 9.2, final: 9.2, estado: "aprobado" },
    ],
  },
  {
    numero: 4,
    periodo: "Sep 2022 - Dic 2022",
    promedio: 9.4,
    creditosObtenidos: 40,
    materias: [
      { clave: "DM-401", nombre: "Desarrollo Movil", creditos: 8, parcial1: 9.5, parcial2: 9.8, parcial3: 9.5, final: 9.6, estado: "aprobado" },
      { clave: "SE-401", nombre: "Seguridad Informatica", creditos: 8, parcial1: 9.2, parcial2: 9.0, parcial3: 9.5, final: 9.2, estado: "aprobado" },
      { clave: "IS-401", nombre: "Ingenieria de Software", creditos: 8, parcial1: 9.5, parcial2: 9.8, parcial3: 9.2, final: 9.5, estado: "aprobado" },
      { clave: "IA-401", nombre: "Inteligencia Artificial", creditos: 8, parcial1: 9.0, parcial2: 9.5, parcial3: 9.8, final: 9.4, estado: "aprobado" },
      { clave: "IN-401", nombre: "Ingles IV", creditos: 8, parcial1: 9.5, parcial2: 9.2, parcial3: 9.5, final: 9.4, estado: "aprobado" },
    ],
  },
  {
    numero: 5,
    periodo: "Ene 2023 - Abr 2023",
    promedio: 9.2,
    creditosObtenidos: 27,
    materias: [
      { clave: "CL-501", nombre: "Cloud Computing", creditos: 9, parcial1: 9.5, parcial2: 9.2, parcial3: 9.0, final: 9.2, estado: "aprobado" },
      { clave: "DV-501", nombre: "DevOps y CI/CD", creditos: 9, parcial1: 9.0, parcial2: 9.5, parcial3: 9.2, final: 9.2, estado: "aprobado" },
      { clave: "GP-501", nombre: "Gestion de Proyectos", creditos: 9, parcial1: 9.5, parcial2: 9.0, parcial3: 9.0, final: 9.2, estado: "aprobado" },
    ],
  },
  {
    numero: 6,
    periodo: "May 2023 - Ago 2023",
    promedio: 0,
    creditosObtenidos: 0,
    materias: [
      { clave: "ES-601", nombre: "Estadia Profesional", creditos: 13, parcial1: 0, parcial2: 0, parcial3: 0, final: 0, estado: "aprobado" },
    ],
  },
];

// ============================================================
// HORARIOS
// ============================================================

export interface ClaseHorario {
  id: string;
  materia: string;
  profesor: string;
  salon: string;
  dia: "Lunes" | "Martes" | "Miercoles" | "Jueves" | "Viernes";
  horaInicio: number; // 7, 8, 9...
  horaFin: number;
  color: string; // gris tono para el bloque
}

export const horariosData: ClaseHorario[] = [
  { id: "1", materia: "Cloud Computing", profesor: "Ing. Roberto Salazar", salon: "Lab-A3", dia: "Lunes", horaInicio: 7, horaFin: 9, color: "bg-secondary" },
  { id: "2", materia: "DevOps y CI/CD", profesor: "Ing. Ana Rios", salon: "Lab-B1", dia: "Lunes", horaInicio: 11, horaFin: 13, color: "bg-muted" },
  { id: "3", materia: "Gestion de Proyectos", profesor: "Lic. Fernando Ortiz", salon: "A-205", dia: "Lunes", horaInicio: 15, horaFin: 17, color: "bg-secondary/70" },
  { id: "4", materia: "Cloud Computing", profesor: "Ing. Roberto Salazar", salon: "Lab-A3", dia: "Martes", horaInicio: 9, horaFin: 11, color: "bg-secondary" },
  { id: "5", materia: "DevOps y CI/CD", profesor: "Ing. Ana Rios", salon: "Lab-B1", dia: "Martes", horaInicio: 13, horaFin: 15, color: "bg-muted" },
  { id: "6", materia: "Cloud Computing", profesor: "Ing. Roberto Salazar", salon: "Lab-A3", dia: "Miercoles", horaInicio: 7, horaFin: 9, color: "bg-secondary" },
  { id: "7", materia: "Gestion de Proyectos", profesor: "Lic. Fernando Ortiz", salon: "A-205", dia: "Miercoles", horaInicio: 11, horaFin: 13, color: "bg-secondary/70" },
  { id: "8", materia: "DevOps y CI/CD", profesor: "Ing. Ana Rios", salon: "Lab-B1", dia: "Jueves", horaInicio: 9, horaFin: 11, color: "bg-muted" },
  { id: "9", materia: "Gestion de Proyectos", profesor: "Lic. Fernando Ortiz", salon: "A-205", dia: "Jueves", horaInicio: 13, horaFin: 15, color: "bg-secondary/70" },
  { id: "10", materia: "Cloud Computing", profesor: "Ing. Roberto Salazar", salon: "Lab-A3", dia: "Viernes", horaInicio: 7, horaFin: 9, color: "bg-secondary" },
  { id: "11", materia: "DevOps y CI/CD", profesor: "Ing. Ana Rios", salon: "Lab-B1", dia: "Viernes", horaInicio: 11, horaFin: 13, color: "bg-muted" },
];

// ============================================================
// BOLSA DE TRABAJO
// ============================================================

export interface OfertaTrabajo {
  id: string;
  titulo: string;
  empresa: string;
  ubicacion: string;
  tipo: "Empleo" | "Practicas" | "Servicio Social";
  area: string;
  fechaPublicacion: string;
  descripcion: string;
  requisitos: string[];
  contacto: string;
  salario?: string;
}

export const bolsaTrabajoData: OfertaTrabajo[] = [
  {
    id: "1",
    titulo: "Desarrollador Frontend Jr.",
    empresa: "Softtek Chihuahua",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Empleo",
    area: "Desarrollo de Software",
    fechaPublicacion: "2025-01-15",
    descripcion: "Buscamos desarrollador frontend con conocimientos en React y TypeScript para integrarse a nuestro equipo de desarrollo de aplicaciones web empresariales.",
    requisitos: ["React/Next.js", "TypeScript", "CSS/Tailwind", "Git", "Trabajo en equipo"],
    contacto: "rh@softtek.com",
    salario: "$12,000 - $18,000 MXN",
  },
  {
    id: "2",
    titulo: "Practicas Profesionales - Soporte TI",
    empresa: "Grupo Bafar",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Practicas",
    area: "Infraestructura",
    fechaPublicacion: "2025-01-12",
    descripcion: "Practicas profesionales en el area de soporte tecnico e infraestructura de TI. Oportunidad de crecimiento y aprendizaje en ambiente corporativo.",
    requisitos: ["Redes basicas", "Windows/Linux", "Buena actitud", "Disponibilidad medio tiempo"],
    contacto: "practicas@bafar.com",
  },
  {
    id: "3",
    titulo: "Analista de Datos",
    empresa: "Coppel",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Empleo",
    area: "Datos y Analytics",
    fechaPublicacion: "2025-01-10",
    descripcion: "Analisis de datos de ventas y comportamiento del consumidor utilizando herramientas de BI y Python para generar insights accionables.",
    requisitos: ["Python/SQL", "Power BI/Tableau", "Estadistica basica", "Excel avanzado"],
    contacto: "talento@coppel.com",
    salario: "$15,000 - $22,000 MXN",
  },
  {
    id: "4",
    titulo: "Servicio Social - Digitalizacion",
    empresa: "Gobierno del Estado de Chihuahua",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Servicio Social",
    area: "Gobierno Digital",
    fechaPublicacion: "2025-01-08",
    descripcion: "Apoyo en el programa de digitalizacion de tramites gubernamentales. Desarrollo de interfaces web y documentacion tecnica.",
    requisitos: ["HTML/CSS/JS", "Documentacion", "Responsabilidad", "480 horas minimo"],
    contacto: "servicio.social@chihuahua.gob.mx",
  },
  {
    id: "5",
    titulo: "QA Tester Jr.",
    empresa: "Delphi Technologies",
    ubicacion: "Cd. Juarez, Chih.",
    tipo: "Empleo",
    area: "Testing",
    fechaPublicacion: "2025-01-05",
    descripcion: "Testing manual y automatizado de aplicaciones internas. Elaboracion de planes de prueba y reportes de bugs.",
    requisitos: ["Testing manual", "Selenium basico", "SQL", "Ingles intermedio", "Atencion al detalle"],
    contacto: "careers@delphi.com",
    salario: "$14,000 - $20,000 MXN",
  },
  {
    id: "6",
    titulo: "Desarrollador Backend - Node.js",
    empresa: "Nearshore Technology",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Empleo",
    area: "Desarrollo de Software",
    fechaPublicacion: "2025-01-03",
    descripcion: "Desarrollo de APIs RESTful con Node.js y Express para clientes internacionales. Ambiente de trabajo agil con metodologias Scrum.",
    requisitos: ["Node.js/Express", "MongoDB/PostgreSQL", "Docker", "Ingles avanzado", "APIs REST"],
    contacto: "jobs@nearshore.mx",
    salario: "$20,000 - $30,000 MXN",
  },
  {
    id: "7",
    titulo: "Practicas - Ciberseguridad",
    empresa: "Deloitte Mexico",
    ubicacion: "Remoto",
    tipo: "Practicas",
    area: "Seguridad Informatica",
    fechaPublicacion: "2025-01-01",
    descripcion: "Practicas en el area de ciberseguridad, apoyando en auditorias de seguridad, pentesting y gestion de vulnerabilidades.",
    requisitos: ["Redes", "Linux", "Herramientas de seguridad", "Ingles intermedio"],
    contacto: "practicas@deloitte.com",
  },
  {
    id: "8",
    titulo: "Administrador de Sistemas Cloud",
    empresa: "UACH - Centro de Computo",
    ubicacion: "Chihuahua, Chih.",
    tipo: "Empleo",
    area: "Cloud/Infraestructura",
    fechaPublicacion: "2024-12-28",
    descripcion: "Administracion de infraestructura en la nube (AWS/Azure), gestion de servidores y soporte a la comunidad universitaria.",
    requisitos: ["AWS o Azure", "Linux", "Docker/K8s", "Networking", "Certificaciones deseables"],
    contacto: "rh@uach.mx",
    salario: "$18,000 - $25,000 MXN",
  },
];

// ============================================================
// TRAMITES
// ============================================================

export interface Tramite {
  id: string;
  nombre: string;
  descripcion: string;
  costo: string;
  tiempoEntrega: string;
  icono: string; // nombre del icono de lucide
}

export const tramitesDisponibles: Tramite[] = [
  { id: "1", nombre: "Constancia de Estudios", descripcion: "Documento oficial que acredita tu inscripcion activa en la universidad.", costo: "$150 MXN", tiempoEntrega: "3 dias habiles", icono: "FileText" },
  { id: "2", nombre: "Constancia de No Adeudo", descripcion: "Comprobante de que no tienes adeudos pendientes con la institucion.", costo: "Gratuito", tiempoEntrega: "2 dias habiles", icono: "CheckCircle" },
  { id: "3", nombre: "Credencial Vigente", descripcion: "Solicitud de credencial estudiantil nueva o reposicion.", costo: "$200 MXN", tiempoEntrega: "5 dias habiles", icono: "CreditCard" },
  { id: "4", nombre: "Carta de Pasante", descripcion: "Carta que acredita la finalizacion de tus estudios universitarios.", costo: "$300 MXN", tiempoEntrega: "10 dias habiles", icono: "Award" },
  { id: "5", nombre: "Historial Academico", descripcion: "Documento completo con tu historial de calificaciones de todos los cuatrimestres.", costo: "$180 MXN", tiempoEntrega: "5 dias habiles", icono: "ClipboardList" },
  { id: "6", nombre: "Ficha de Pago", descripcion: "Genera tu ficha de pago para colegiatura o servicios adicionales.", costo: "Gratuito", tiempoEntrega: "Inmediato", icono: "Receipt" },
];

export interface SolicitudTramite {
  id: string;
  tramiteNombre: string;
  fechaSolicitud: string;
  estado: "Pendiente" | "En proceso" | "Completado";
}

export const solicitudesHistorial: SolicitudTramite[] = [
  { id: "1", tramiteNombre: "Constancia de Estudios", fechaSolicitud: "2025-01-10", estado: "Completado" },
  { id: "2", tramiteNombre: "Ficha de Pago", fechaSolicitud: "2025-01-08", estado: "Completado" },
  { id: "3", tramiteNombre: "Credencial Vigente", fechaSolicitud: "2024-12-15", estado: "Completado" },
  { id: "4", tramiteNombre: "Historial Academico", fechaSolicitud: "2025-01-20", estado: "En proceso" },
];

// ============================================================
// INSCRIPCIONES
// ============================================================

export interface MateriaDisponible {
  id: string;
  clave: string;
  nombre: string;
  creditos: number;
  profesor: string;
  horario: string;
  cupo: number;
  cupoMax: number;
  salon: string;
}

export const materiasDisponibles: MateriaDisponible[] = [
  { id: "1", clave: "ES-601", nombre: "Estadia Profesional", creditos: 13, profesor: "Coordinacion de Estadias", horario: "Por definir", cupo: 12, cupoMax: 30, salon: "N/A" },
  { id: "2", clave: "OP-601", nombre: "Optativa: Blockchain", creditos: 6, profesor: "Ing. Luis Hernandez", horario: "Lun/Mie 9:00-11:00", cupo: 25, cupoMax: 30, salon: "Lab-C2" },
  { id: "3", clave: "OP-602", nombre: "Optativa: Machine Learning", creditos: 6, profesor: "Dr. Maria Gonzalez", horario: "Mar/Jue 11:00-13:00", cupo: 28, cupoMax: 30, salon: "Lab-A1" },
  { id: "4", clave: "OP-603", nombre: "Optativa: Desarrollo IoT", creditos: 6, profesor: "Ing. Pedro Nunez", horario: "Lun/Mie 13:00-15:00", cupo: 18, cupoMax: 25, salon: "Lab-D1" },
  { id: "5", clave: "SE-602", nombre: "Seminario de Titulacion", creditos: 4, profesor: "Lic. Carmen Ruiz", horario: "Vie 7:00-11:00", cupo: 20, cupoMax: 35, salon: "A-301" },
  { id: "6", clave: "IN-601", nombre: "Ingles VI", creditos: 5, profesor: "Lic. Sarah Johnson", horario: "Mar/Jue 7:00-9:00", cupo: 30, cupoMax: 35, salon: "B-102" },
];

// ============================================================
// AVISOS / NOTIFICACIONES
// ============================================================

export interface Aviso {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  prioridad: "alta" | "media" | "baja";
  tipo: "academico" | "administrativo" | "evento";
}

export const avisosData: Aviso[] = [
  { id: "1", titulo: "Periodo de Inscripciones Abierto", descripcion: "El periodo de inscripciones para el cuatrimestre Mayo-Agosto 2025 esta abierto. Realiza tu seleccion de materias antes del 31 de enero.", fecha: "2025-01-20", prioridad: "alta", tipo: "administrativo" },
  { id: "2", titulo: "Feria de Empleo UTCH 2025", descripcion: "Participa en la feria de empleo el proximo 15 de febrero en el auditorio principal. Mas de 30 empresas participantes.", fecha: "2025-01-18", prioridad: "media", tipo: "evento" },
  { id: "3", titulo: "Calificaciones Parcial 2 Disponibles", descripcion: "Las calificaciones del segundo parcial ya estan disponibles en tu kardex. Consulta con tu tutor si tienes dudas.", fecha: "2025-01-15", prioridad: "media", tipo: "academico" },
  { id: "4", titulo: "Mantenimiento del Sistema", descripcion: "El sistema estara en mantenimiento el sabado 25 de enero de 00:00 a 06:00 hrs.", fecha: "2025-01-12", prioridad: "baja", tipo: "administrativo" },
];

// ============================================================
// CALENDARIO
// ============================================================

export interface EventoCalendario {
  dia: number;
  mes: number;
  titulo: string;
  tipo: "examen" | "entrega" | "evento";
}

export const eventosCalendario: EventoCalendario[] = [
  { dia: 27, mes: 1, titulo: "Examen Parcial 3 - Cloud", tipo: "examen" },
  { dia: 28, mes: 1, titulo: "Entrega Proyecto DevOps", tipo: "entrega" },
  { dia: 30, mes: 1, titulo: "Examen Parcial 3 - GP", tipo: "examen" },
  { dia: 31, mes: 1, titulo: "Limite de Inscripciones", tipo: "evento" },
  { dia: 5, mes: 2, titulo: "Entrega Final Cloud", tipo: "entrega" },
  { dia: 15, mes: 2, titulo: "Feria de Empleo", tipo: "evento" },
];
