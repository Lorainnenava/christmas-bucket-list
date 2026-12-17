const QUOTES = `Las mejores Navidades caben en momentos pequeños.
Una taza caliente también es un plan.
Guarda hoy algo que quieras recordar.
Los amigos son el adorno que no se guarda en enero.
Enciende una luz y quédate un ratito.
El olor a canela sabe contar historias.
No hay prisa: diciembre se saborea.
Un abrazo cabe en cualquier lista.
Escribe una nota a quien extrañas.
La magia suele llegar sin envoltorio.
Hornea, ríe y deja migas.
Un villancico bajito cambia la tarde.
Lo hecho a mano guarda cariño.
Mira las luces como si fuera la primera vez.
Compartir también es celebrar.
Hoy puede ser un buen recuerdo.
La casa se vuelve abrigo cuando hay risas.
Regala tiempo, que no se repite.
Una foto en la memoria vale mucho.
Que la calma también tenga su lugar.
Cada tradición empezó una primera vez.
Los detalles pequeños hacen ruido bonito.
Llama a alguien con quien quieras reír.
Esta noche huele a Navidad.
Que no falte ternura en la mesa.
Lo vivido es el mejor regalo.
Quédate con lo que te hizo sonreír.
Aún queda diciembre para sorprenderte.
Agradece una cosa sencilla.
Los recuerdos se cosen de a poquitos.
Cierra el año con el corazón tibio.`.split('\n');
const CHEERS = ['¡Un recuerdo más para tu diario! ♥', '¡Lo lograste! Qué bonito momento. 🎄', 'Sellado con cariño. 🎁'];

const pick = (list: string[], date: string) => list[(Number(date.slice(8)) - 1) % list.length] ?? '';
export const quoteFor = (date: string) => pick(QUOTES, date);
export const celebrate = (date: string) => pick(CHEERS, date);
export const greeting = (hour = new Date().getHours()) =>
  hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
