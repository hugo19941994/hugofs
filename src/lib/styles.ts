// Overrides for the shadcn Card to match the original hugofs look
// (2px radius, material-style shadow, flat colour, 24px padding).
const base = 'block gap-0 rounded-[2px] text-[16px] shadow-elev ring-0'

export const brandCard = `${base} bg-brand p-6 py-6 text-brand-foreground`
export const paperCard = `${base} bg-paper p-3 py-3 text-paper-foreground`
export const mapCard = `${base} bg-map p-0 py-0 text-white`
