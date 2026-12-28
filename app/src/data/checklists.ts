// Checklists interactivas de la app (inspiradas en los capítulos 21 y 27 de la guía).
// Los ids de cada ítem incluyen el id de la checklist como prefijo ("<checklist>:<clave>")
// para poder reiniciarla por separado en el store.

export type Priority = 'must' | 'nice' | 'later'

export interface ChecklistItem {
  id: string
  label: string
  /** Ambiente o categoría (para agrupar visualmente). */
  group?: string
  /** Prioridad de compra (solo en la checklist de compras). */
  priority?: Priority
}

export interface Checklist {
  id: string
  title: string
  description: string
  items: ChecklistItem[]
}

const SEGURIDAD_HOGAR: Checklist = {
  id: 'seguridad-hogar',
  title: 'Seguridad del hogar',
  description:
    'Recorré cada ambiente pensando como un bebé: qué puede alcanzar, tirar, llevarse a la boca o usar para trepar.',
  items: [
    { id: 'seguridad-hogar:muebles', label: 'Anclar muebles, roperos y el televisor a la pared.', group: 'Dormitorio' },
    { id: 'seguridad-hogar:ventanas', label: 'Instalar rejas o seguros en ventanas y balcones.', group: 'Dormitorio' },
    { id: 'seguridad-hogar:cables', label: 'Dejar cables y prolongadores fuera del alcance del bebé.', group: 'Living' },
    { id: 'seguridad-hogar:esquinas', label: 'Proteger esquinas y bordes de mesas y muebles.', group: 'Living' },
    { id: 'seguridad-hogar:limpieza', label: 'Guardar productos de limpieza y medicamentos en altura y con traba.', group: 'Cocina' },
    { id: 'seguridad-hogar:ollas', label: 'Girar los mangos de las ollas hacia adentro de la cocina.', group: 'Cocina' },
    { id: 'seguridad-hogar:agua-caliente', label: 'Regular la temperatura del agua caliente del baño.', group: 'Baño' },
    { id: 'seguridad-hogar:banera', label: 'No dejar nunca al bebé solo en la bañera ni cerca del agua.', group: 'Baño' },
    { id: 'seguridad-hogar:alfombras', label: 'Usar alfombras antideslizantes en baño y escaleras.', group: 'Baño' },
    { id: 'seguridad-hogar:puertas', label: 'Colocar portones o trabas de seguridad en puertas y escaleras.', group: 'Escaleras/Pasillos' },
    { id: 'seguridad-hogar:pileta', label: 'Poner reja de seguridad en la pileta del patio.', group: 'Patio/Exterior' },
    { id: 'seguridad-hogar:silla-auto', label: 'Instalar la silla de auto a contramarcha en el asiento trasero.', group: 'Auto' },
    { id: 'seguridad-hogar:enchufes', label: 'Colocar protecciones o trabas en todos los enchufes.', group: 'General' },
    { id: 'seguridad-hogar:baldes', label: 'Nunca dejar baldes, piletas o recipientes con agua al alcance.', group: 'General' },
    { id: 'seguridad-hogar:objetos', label: 'Guardar objetos pequeños, pilas e imanes fuera de alcance.', group: 'General' },
    { id: 'seguridad-hogar:plasticos', label: 'Mantener bolsas plásticas y cordones de cortinas fuera de alcance.', group: 'General' },
    { id: 'seguridad-hogar:detectores', label: 'Colocar detectores de humo y tener un matafuegos a mano.', group: 'General' },
    { id: 'seguridad-hogar:emergencias', label: 'Dejar los números de emergencia a la vista (por ejemplo, en la heladera).', group: 'General' },
  ],
}

const COMPRAS_PREPARACION: Checklist = {
  id: 'compras-preparacion',
  title: 'Compras y preparación',
  description:
    'Todo lo esencial para la llegada, ordenado por prioridad: imprescindible ahora, conviene tener y se puede esperar.',
  items: [
    // Sueño
    { id: 'compras-preparacion:cuna', label: 'Cuna o moisés que cumpla las normas de seguridad.', group: 'Sueño', priority: 'must' },
    { id: 'compras-preparacion:colchon', label: 'Colchón firme, a medida de la cuna.', group: 'Sueño', priority: 'must' },
    { id: 'compras-preparacion:sabanas', label: 'Sábanas ajustables.', group: 'Sueño', priority: 'must' },
    { id: 'compras-preparacion:saco', label: 'Saco de dormir para abrigar sin mantas sueltas.', group: 'Sueño', priority: 'nice' },
    {
      id: 'compras-preparacion:no-almohada',
      label: 'Evitar almohada, chichonero y protectores de cuna: no son seguros.',
      group: 'Sueño',
      priority: 'must',
    },
    // Alimentación
    { id: 'compras-preparacion:manaderas', label: 'Mamaderas y escobillón (si vas a usar fórmula).', group: 'Alimentación', priority: 'nice' },
    { id: 'compras-preparacion:sacaleche', label: 'Sacaleches (si lo vas a necesitar).', group: 'Alimentación', priority: 'later' },
    { id: 'compras-preparacion:almohadon', label: 'Almohadón de lactancia.', group: 'Alimentación', priority: 'nice' },
    // Higiene y baño
    { id: 'compras-preparacion:banera', label: 'Bañera o tina de bebé.', group: 'Higiene y baño', priority: 'must' },
    { id: 'compras-preparacion:toallas', label: 'Toallas con capucha y gasas.', group: 'Higiene y baño', priority: 'must' },
    { id: 'compras-preparacion:jabon', label: 'Jabón y shampoo suaves para bebé.', group: 'Higiene y baño', priority: 'must' },
    { id: 'compras-preparacion:termometro-bano', label: 'Termómetro de baño.', group: 'Higiene y baño', priority: 'nice' },
    { id: 'compras-preparacion:cortaugas', label: 'Cortaúñas de bebé y cepillo de pelo.', group: 'Higiene y baño', priority: 'must' },
    // Pañales
    { id: 'compras-preparacion:panales', label: 'Pañales talle recién nacido y 0-3 meses.', group: 'Pañales', priority: 'must' },
    { id: 'compras-preparacion:toallitas', label: 'Toallitas o algodón y agua.', group: 'Pañales', priority: 'must' },
    { id: 'compras-preparacion:crema', label: 'Crema para la cola (óxido de zinc).', group: 'Pañales', priority: 'nice' },
    // Ropa
    { id: 'compras-preparacion:bodies', label: 'Bodies y pijamas (talle RN y 0-3 meses).', group: 'Ropa', priority: 'must' },
    { id: 'compras-preparacion:gorros', label: 'Gorritos, medias y manoplas.', group: 'Ropa', priority: 'nice' },
    { id: 'compras-preparacion:manta', label: 'Manta o fular.', group: 'Ropa', priority: 'nice' },
    // Transporte
    {
      id: 'compras-preparacion:silla-auto',
      label: 'Silla de auto a contramarcha (obligatoria para trasladarlo).',
      group: 'Transporte',
      priority: 'must',
    },
    { id: 'compras-preparacion:cochecito', label: 'Cochecito o huevito compatible con la silla de auto.', group: 'Transporte', priority: 'later' },
    { id: 'compras-preparacion:bolso', label: 'Bolso de bebé para salidas.', group: 'Transporte', priority: 'nice' },
    // Salud
    { id: 'compras-preparacion:termometro', label: 'Termómetro digital.', group: 'Salud', priority: 'must' },
    { id: 'compras-preparacion:aspirador', label: 'Aspirador nasal y solución fisiológica.', group: 'Salud', priority: 'must' },
    { id: 'compras-preparacion:botiquin', label: 'Botiquín básico (gasas, antiséptico según indique el equipo).', group: 'Salud', priority: 'nice' },
    { id: 'compras-preparacion:contactos', label: 'Contactos de emergencia y del pediatra anotados.', group: 'Salud', priority: 'must' },
  ],
}

export const CHECKLISTS: Checklist[] = [SEGURIDAD_HOGAR, COMPRAS_PREPARACION]

export const PRIORITY_LABELS: Record<Priority, string> = {
  must: 'Imprescindible ahora',
  nice: 'Conviene',
  later: 'Se puede esperar',
}
