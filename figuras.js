// Los trazos se expresan en unidades del viewBox. La primera línea se destaca en violeta.
const FIGURAS = {
 g1: ['En el triángulo ABC, el ángulo exterior en C es de 120°, el interior en B de 80° y el exterior en A es α.',
 'M37 162H319L281 50 102 162M281 50L268 11',
 'M61 162A41 41 0 0 1 137 140M259 64A26 26 0 0 1 273 25M291 162A28 28 0 0 1 310 135',
 '51,123,α|226,42,120°|287,120,80°|102,183,A|322,183,B|299,50,C'],
 g2: ['Tres ángulos sobre una recta miden 80°, α igual a 5x + 40° y 3x + 20°, de izquierda a derecha.',
 'M12 159H348M152 159L127 27M152 159L336 96',
 'M141 102A58 58 0 0 1 207 140M115 159A37 37 0 0 1 145 123M238 159A86 86 0 0 0 233 131',
 '84,131,80°|171,133,α|205,76,5x + 40°|286,149,3x + 20°'],
 g3: ['Ángulo exterior de 5x + 20° adyacente a α. Los otros dos ángulos interiores miden 2x y 4x.',
 'M16 156H331L252 43 75 156',
 'M111 156A36 36 0 0 0 105 137M40 156A35 35 0 0 1 104.6 137M230 57Q248 80 267 64M301 156A30 30 0 0 1 314 131',
 '64,100,5x + 20°|131,145,α|249,89,2x|283,139,4x'],
 g4: ['Un segmento de longitud x es paralelo al lado de 15 m. Divide el lado izquierdo en 8 m desde la base y 3 m hasta el vértice.',
 'M29 159L217 32 325 159ZM165.73 66.64L244.27 159',
 'M165.73 66.64L244.27 159M190 104L202 109 200 96M255 91L267 91 267 79',
 '87,92,8 m|173,31,3 m|293,78,15 m|225,104,x'],
 g5: ['Una paralela a la base divide el lado vertical en x y 2 m y el lado inclinado en 8 y 6 m, de arriba hacia abajo.',
 'M69 18V171H321ZM69 105.43H213',
 'M69 105.43H213',
 '44,66,x|36,144,2 m|161,53,8 m|286,130,6 m'],
 g6: ['Bases horizontales de 17 m y 8 m alineadas a la derecha. Una diagonal de 25 m y el lado inclinado x comparten la altura punteada.',
 'M69 28H284V165H183ZM183 165L284 28M271 165V152H284',
 'M69 28L183 165',
 '177,19,17 m|235,186,8 m|261,105,25 m|103,100,x','M183 28V165'],
 g7: ['Triángulo rectángulo de altura 50 m y base de 15 m más 5 m. La hipotenusa interior x es paralela a la exterior y abarca 15 m de base.',
 'M112 13V158H291ZM112 49.25L246.25 158M112 146H124V158M83 13V158M78 13H88M78 158H88M246 158V162',
 'M112 49.25L246.25 158',
 '50,92,50 m|180,180,15 m|275,180,5 m|188,92,x'],
 g8: ['Triángulo rectángulo de altura x y ángulo derecho de la base de 20°. A 10 m del lado izquierdo hay una altura de 4 m.',
 'M42 25V145H330ZM179 82.08V145M42 132H55V145M179 132H192V145M42 169H179M42 163V175M179 163V175',
 'M42 25V145M279 145A51 51 0 0 1 283 125',
 '24,91,x|151,119,4 m|251,136,20°|111,189,10 m','M42 145V165M179 145V165'],
 g9: ['Triángulo isósceles con base de 15.8 m, ángulo superior de 67° y lados iguales de longitud x. La altura divide el triángulo en dos.',
 'M83 163L180 16 277 163ZM180 151H192V163M126 87L136 94M224 94L234 87',
 'M180 16L277 163M161 45Q180 58 199 45',
 '236,37,67°|248,84,x|180,185,15.8 m|74,25,Isósceles','M180 16V163'],
 g10: ['Los lados de 5 m y x forman un ángulo de 120°. El lado opuesto mide 10 m.',
 'M58 155H200L292 18Z',
 'M200 155L292 18M163 155A37 37 0 0 1 221 124',
 '129,177,5 m|146,76,10 m|264,95,x|170,112,120°'],
 g11: ['El ángulo de 45° está entre los lados de 10 m y 20 m. El lado de enfrente mide x.',
 'M91 17L150 160H293Z',
 'M91 17L150 160M254 160A39 39 0 0 1 261 137',
 '85,94,x|226,82,20 m|230,141,45°|220,181,10 m'],
 g12: ['Triángulo con ángulo superior de 60° y ángulo inferior derecho de 70°. El lado opuesto a 70° mide 10 m y el lado entre los dos ángulos es x.',
 'M70 166H260L207 18Z',
 'M207 18L260 166M184 43Q204 60 218.4 50M229 166A31 31 0 0 1 249.5 137',
 '102,85,10 m|251,92,x|200,73,60°|215,138,70°'],
 g13: ['Triángulo con base de 20 m, lado izquierdo de 12 m y lado derecho de 10 m. α está entre los lados de 20 m y 10 m.',
 'M33 141L197 56 327 141Z',
 'M277 141A50 50 0 0 1 285 114',
 '91,84,12 m|285,90,10 m|180,165,20 m|256,131,α'],

 g14: ['Paralelogramo de base 12 cm y lado de 10 cm, con ángulo interior inferior izquierdo de 36°.',
 'M38 150H241L322 91H119Z',
 'M70 150A32 32 0 0 0 64 131',
 '220,79,12 cm|294,137,10 cm|91,140,36°'],
 g15: ['Rectángulo de 60 cm de ancho. La mitad de la altura mide 13 cm; la región derecha tiene un ancho de 20 cm. A₁ es el rombo, A₂ el triángulo superior derecho y A₃ el trapecio inferior derecho.',
 'M62 45H322V157H62ZM62 101L148.67 45 235.33 101 148.67 157ZM235.33 101L322 45M235.33 101V157M62 175H322M62 170V180M322 170V180M235.33 143H322M235.33 139V147M322 139V147',
 'M62 101L148.67 45 235.33 101 148.67 157ZM235.33 101L322 45',
 '28,78,13 cm|149,107,A₁|241,69,A₂|284,125,A₃|279,139,20 cm|192,191,60 cm','M12 45H62M12 101H62M62 157V174M322 157V174'],
 g16: ['Dos poleas circulares iguales de radio 50 cm, unidas por una banda con dos segmentos rectos de 2 m.',
 'M14 98a48 48 0 1 0 96 0a48 48 0 1 0 -96 0M250 98a48 48 0 1 0 96 0a48 48 0 1 0 -96 0',
 'M62 50H298A48 48 0 0 1 298 146H62A48 48 0 0 1 62 50',
 '180,37,2 m|322,88,50 cm','M298 98H346']
};
function diagram(key) {
  const [title, outline, emphasis, labels, dashed] = FIGURAS[key];
  const mark = labels.split('|').map(entry => {
    const [x,y,value] = entry.split(',');
    return `<text x="${x}" y="${y}" class="${['α','x'].includes(value)?'unknown':''}">${value}</text>`;
  }).join('');
  return `<svg class="diagram" viewBox="0 0 360 196" role="img" aria-label="${title}">
    <title>${title}</title><g stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="2">
    <path d="${outline}" stroke="#283454"/>
    ${dashed?`<path d="${dashed}" stroke="#8186a7" stroke-width="1.6" stroke-dasharray="5 5"/>`:''}
    <path d="${emphasis}" stroke="#6244dc" stroke-width="2.6"/></g>
    <g text-anchor="middle" fill="#1e2749" font-size="16">${mark}</g></svg>`;
}

