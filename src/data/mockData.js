// ===== USUARIOS =====
export const usuarios = [
  { id: 1, nombre: 'Ángel Ceballos', usuario: 'a.ceballos', email: 'angel@delbel.com', dni: '39.XXX.XXX', rol: 'Administrador', activo: true, iniciales: 'AC' },
  { id: 2, nombre: 'Federico Masin', usuario: 'f.masin', email: 'fede@delbel.com', dni: '38.XXX.XXX', rol: 'Programador', activo: true, iniciales: 'FM' },
  { id: 3, nombre: 'Carlos Pereyra', usuario: 'c.pereyra', email: 'carlos@delbel.com', dni: '35.XXX.XXX', rol: 'Operario', activo: true, iniciales: 'CP' },
  { id: 4, nombre: 'Luis Cepeda', usuario: 'l.cepeda', email: 'luis@delbel.com', dni: '41.XXX.XXX', rol: 'Operario', activo: true, iniciales: 'LC' },
];

// ===== CLIENTES =====
export const clientes = [
  { id: 1, razonSocial: 'MATRIMET SRL', cuit: '30-71234567-1', condicionIva: 'Resp. Inscripto', telefono: '351-411-1111', email: 'contacto@matrimet.com', pedidos: 8 },
  { id: 2, razonSocial: 'CORD MOLD S.A.', cuit: '30-71234567-2', condicionIva: 'Resp. Inscripto', telefono: '351-422-2222', email: 'info@cordmold.com', pedidos: 5 },
  { id: 3, razonSocial: 'GESTAMP ARG.', cuit: '30-71234567-3', condicionIva: 'Resp. Inscripto', telefono: '351-433-3333', email: 'gestamp@arg.com', pedidos: 12 },
  { id: 4, razonSocial: 'RUBOL S.A.', cuit: '30-71234567-4', condicionIva: 'Resp. Inscripto', telefono: '351-444-4444', email: 'rubol@sa.com', pedidos: 3 },
  { id: 5, razonSocial: 'TEKNIX S.R.L.', cuit: '30-71234567-5', condicionIva: 'Monotributista', telefono: '351-455-5555', email: 'teknix@srl.com', pedidos: 2 },
];

// ===== PIEZAS =====
export const piezas = [
  { id: 1, codigo: 'PIE-001', nombre: 'Buje Eje Delantero', material: 'Acero inox.', medidas: 'Ø45 x 80mm', cantidad: 12, clienteId: 1, plano: 'PDF' },
  { id: 2, codigo: 'PIE-002', nombre: 'Piñón CNC x12', material: 'Acero 1045', medidas: 'Ø72 x 30mm', cantidad: 6, clienteId: 4, plano: 'IMG' },
  { id: 3, codigo: 'PIE-003', nombre: 'Placa de sujeción', material: 'Aluminio 6061', medidas: '150 x 80 x 20mm', cantidad: 4, clienteId: 3, plano: null },
  { id: 4, codigo: 'PIE-004', nombre: 'Engranaje 32 dientes', material: 'Bronce', medidas: 'Ø90 x 25mm', cantidad: 2, clienteId: 1, plano: 'PDF' },
];

// ===== PRESUPUESTOS =====
export const presupuestos = [
  { id: 1, numero: 'P-024', clienteId: 2, piezaId: 1, horasEst: 24, costoHora: 7708, montoTotal: 185000, anticipo: 55500, saldo: 129500, fechaEntrega: '2026-04-30', estado: 'Aprobado' },
  { id: 2, numero: 'P-023', clienteId: 5, piezaId: 2, horasEst: 10, costoHora: 9250, montoTotal: 92500, anticipo: 0, saldo: 92500, fechaEntrega: '2026-05-05', estado: 'Pendiente' },
  { id: 3, numero: 'P-022', clienteId: 2, piezaId: 3, horasEst: 48, costoHora: 6458, montoTotal: 310000, anticipo: 93000, saldo: 217000, fechaEntrega: '2026-05-15', estado: 'Aprobado' },
  { id: 4, numero: 'P-021', clienteId: 1, piezaId: 4, horasEst: 8, costoHora: 8375, montoTotal: 67000, anticipo: 0, saldo: 67000, fechaEntrega: null, estado: 'Rechazado' },
];

// ===== MÁQUINAS =====
export const maquinas = [
  { id: 1, nombre: 'Torno CNC ROMI GL 240', tipo: 'Torno CNC', estado: 'Operativo', ultimoMant: '01/04/2026', obs: '' },
  { id: 2, nombre: 'Centro CNC ANAYAK', tipo: 'Centro mecanizado', estado: 'Operativo', ultimoMant: '28/03/2026', obs: '' },
  { id: 3, nombre: 'Rectificadora BOLLATI RUH 1000', tipo: 'Rectificadora univ.', estado: 'Mantenimiento', ultimoMant: '10/04/2026', obs: 'Cambio de correas pendiente. Est. 2 días.' },
  { id: 4, nombre: 'Fresadora Travis', tipo: 'Fresadora', estado: 'Operativo', ultimoMant: '15/03/2026', obs: '' },
  { id: 5, nombre: 'Rectificadora SHAUDT Angular', tipo: 'Rectificadora', estado: 'Fuera de servicio', ultimoMant: '01/02/2026', obs: 'Falla en cabezal. Requiere técnico externo.' },
  { id: 6, nombre: 'Torno Paralelo PARMO P100', tipo: 'Torno paralelo', estado: 'Operativo', ultimoMant: '10/04/2026', obs: '' },
];

// ===== ÓRDENES DE TRABAJO =====
export const ordenes = [
  { id: 1, numero: 'OT-041', presupuestoId: 1, clienteId: 1, piezaId: 1, operarioId: 3, maquinaId: 1, horasEst: 24, horasTrab: 14, estado: 'En proceso' },
  { id: 2, numero: 'OT-040', presupuestoId: 3, clienteId: 4, piezaId: 2, operarioId: 4, maquinaId: 2, horasEst: 10, horasTrab: 8,  estado: 'En proceso' },
  { id: 3, numero: 'OT-039', presupuestoId: 1, clienteId: 3, piezaId: 3, operarioId: 3, maquinaId: 4, horasEst: 20, horasTrab: 20, estado: 'Finalizado' },
  { id: 4, numero: 'OT-038', presupuestoId: 4, clienteId: 1, piezaId: 4, operarioId: null, maquinaId: null, horasEst: 8, horasTrab: 0, estado: 'Pendiente' },
];

// ===== RESIDUOS =====
export const residuos = [
  { id: 1, tipo: 'Viruta', clasificacion: 'Reciclable', material: 'Acero', pesoKg: 45, ordenId: 1, fecha: '14/04/26', estado: 'Almacenado' },
  { id: 2, tipo: 'Viruta', clasificacion: 'Reciclable', material: 'Aluminio', pesoKg: 12, ordenId: 2, fecha: '13/04/26', estado: 'Almacenado' },
  { id: 3, tipo: 'Retazo', clasificacion: 'Reutilizable', material: 'Bronce', pesoKg: 8, ordenId: 3, fecha: '10/04/26', estado: 'Vendido' },
  { id: 4, tipo: 'Viruta', clasificacion: 'Reciclable', material: 'Acero', pesoKg: 90, ordenId: 4, fecha: '08/04/26', estado: 'Reciclado' },
];
