// Crea elementos usando solo texto (nada de HTML escrito por otros)
export function el(tag: string, clases: string, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  e.className = clases;
  e.append(...hijos);
  return e;
}

export const fecha = (f: any) => (f ? f.toDate().toLocaleDateString("es-GT", { dateStyle: "long" }) : "");
