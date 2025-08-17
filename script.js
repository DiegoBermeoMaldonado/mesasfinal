/*
 * script.js
 *
 * Este archivo controla la interactividad de la página: genera la lista de invitados,
 * permite arrastrarlos y soltarlos sobre el plano y guarda la posición de cada
 * invitado en el almacenamiento local del navegador para que la organización se
 * mantenga al recargar la página.
 */

// Lista predeterminada de invitados. Modifica esta lista para personalizar los nombres.
// Aunque la variable se declara como const, el contenido del array puede actualizarse
// en tiempo de ejecución cuando el usuario edita la lista desde la interfaz. El
// arreglo se utiliza como base para generar los IDs de invitados y se guarda
// en localStorage bajo la clave 'guestList'.
const defaultGuests = [
  "ALEGRIA CAMPUZANO",
  "ALEGRIA VELEZ",
  "ALEJANDRA RIVAS",
  "ALEJANDRA NUÑEZ",
  "ALEX KRATOCHVILE",
  "AMELIA GRANDA",
  "ANA GARCIA",
  "ANITA NARVAEZ",
  "ANA BELEN BERMEO",
  "ANA LUCIA BERMEO",
  "ANDREA SEGOVIA",
  "ANDREA MALDONADO",
  "ANDREA MANTILLA",
  "ANDRES IZURIETA",
  "ANTONIA CARRION",
  "ANTONIO VASCONEZ",
  "ARIANA GRILLO",
  "ARMANDO FLORES",
  "BEGOÑA LEIVA",
  "BERTHA BORJA",
  "BLANCA MANCERO",
  "CAMILA PAZMIÑO",
  "CAMILA PROCEL",
  "CAMILA CADENA",
  "CAMILA GUARDERAS",
  "CARIDAD BERMEO",
  "CARLOS MARTIN SARZOSA",
  "CARMEN CORAL",
  "CAROLINA BERMEO",
  "CAROLINA VELASCO",
  "CAYETANO BERMEO",
  "CLAUDIA SEGOVIA",
  "CRISTINA FLORES",
  "CRISTINA MANCERO",
  "DANIEL STREUBEL",
  "DANIEL VASQUEZ",
  "DANIEL PINTO",
  "DARIO GARCIA",
  "DAVID GARCIA",
  "DAVID BERGER",
  "DAVID MANCERO",
  "DAVID VITERI",
  "DIEGO BERMEO",
  "DOLORES FLORES",
  "DOMENICA RUEDA",
  "EDUARDO HERODIER",
  "ELENA ABASCAL",
  "ELIZABETH TERAN",
  "EMILIA ALVAREZ",
  "EMILIA FLORES",
  "EMILIO ARRIETA",
  "ENITA BERMEO",
  "ERIKA ROSALES",
  "ESTEBAN BERMEO",
  "ESTEBAN GARCIA",
  "ESTEBAN BERMEO SEVILLA",
  "FABIAN GARNIER",
  "ANA JULIA GUZMÁN",
  "FELIPE GARCIA",
  "FELIPE LARREA",
  "FERNANDO GARZA",
  "FRANCISCO CASILLAS",
  "FRANCISCO VILLACRESES",
  "GABRIEL GARCIA",
  "GABRIELA MURRAY",
  "GABRIELA ULLOA",
  "GABRIELA IZURIETA",
  "GABRIELA MALO",
  "GIL BERMEO",
  "GINA VILLAREAL",
  "GLORIA DORADO",
  "GONZALO COBA",
  "HERNANDO RICO",
  "HUBERT OLBRICH",
  "HUGO ERAZO",
  "ILEANA BRUNA",
  "IÑIGO CARRILLO",
  "ISABEL TABORGA",
  "IVAN BELTRAN",
  "JACOBO CAMPUZANO",
  "JAEL ALVAREZ",
  "JAIME BENITEZ",
  "JAVIER MONTERROSA",
  "JESSICA BOLAÑOS",
  "JIMENA DEL SOLAR",
  "JOAQUIN ARRIETA",
  "JORGE BERMEO",
  "JOSE ESTEFAN",
  "JOSE MALO",
  "JOSE GARCIA",
  "JOSE RAMIREZ",
  "JUAN CARLOS ESPINOSA",
  "JUAN DIEGO BERMEO",
  "JUAN FRANCISCO BERMEO",
  "JUAN JORGE VILLOTA",
  "JUAN JOSÉ JARRÍN",
  "JUAN MARTIN FLORES",
  "JUAN MIGUEL GARCIA",
  "JULIA ARGUIÑANO",
  "KAROLA BOLAÑOS",
  "KATRINA RAWSON-MACKENZIE",
  "KEVIN WRIGHT",
  "LUCAS OUTUMURO",
  "LUCAS BERMEO",
  "LUCIA LANDIVAR",
  "LUIS MIGUEL BERMEO",
  "LUISA CADENA",
  "MANUEL SANMARTIN",
  "MANUEL JARAMILLO",
  "MARGARITA ORMAZA",
  "MARO CHRONOPOULOU",
  "MARIA SORIA",
  "MARIA ALEJANDRA BAZANTE",
  "MARIA AUGUSTA ORMAZA",
  "MARIA CLARA GUZMAN",
  "MARIA DE LOURDES MANCERO",
  "MARIA ELENA HOLGUIN",
  "MARIA EMILIA MOYANO",
  "MARIA ESTHER VASCONEZ",
  "MARIA FERNANDA ORMAZA",
  "MARIA ISABEL SEVILLA",
  "MARIA MERCEDES MONTALVO",
  "MARIA PAULA CARRILLO",
  "MARIA ZULEMA PACHECO",
  "MARIELENA MACIAS",
  "MARINA PUIGVENTOS",
  "MARTA WROBLEWSKA",
  "MARTHA DE GUZMAN",
  "MARTIN LOOR",
  "MARTIN CORDOVEZ",
  "MARTIN SANCHEZ",
  "MARTIN GARCIA",
  "MATEO DAVILA",
  "MATIAS DIB",
  "MICHAEL ROGERS",
  "MIGUEL GARCIA",
  "MONICA JARRIN",
  "MONICA PAZ Y MIÑO",
  "MONICA BERMEO",
  "NICOLAS BERMEO",
  "NICOLE MUÑOZ",
  "NICOLE DEL ALCAZAR",
  "PALOMA PIERINI",
  "PAMELA SALAZAR",
  "PAOLA CHIRIBOGA",
  "PAULA CASTILLO",
  "PAZ BERMEO",
  "PEDRO BARROS",
  "PERLA SANCHEZ",
  "PIERRE ZAGDOUN",
  "RAFAEL BERMEO",
  "RAFAELA BERMEO",
  "REGINA FLORES",
  "RICARDO VIEJO",
  "RICARDO CORAL",
  "ROBERTO PARRA",
  "RODRIGO JIMENEZ",
  "ROSA SEVILLA",
  "RYDER SEAMONS",
  "SARA BERMEO",
  "SEBASTIAN BERMEO",
  "SEBASTIAN CORTEZ",
  "SILVANA ROMERO",
  "SOFIA SERRANO",
  "STEPHANIE SLOAN",
  "STEPHANIE CAÑAR",
  "TATI ALVAREZ",
  "TATIANA COSTA",
  "TREVOR HILTZ",
  "VERONICA BERMEO",
  "WENDY BUSTAMANTE",
  "XIMENA SANCHEZ",
  "DANIELA BELTRÁN",
  "FANNY ROMÁN",
  "IVÁN DARÍO BOTERO",
  "ASTRID SOLANO",
  "LAURA BOTERO Y NOVIO",
  "CAMILA CRUZ",
  "MARÍA PAULA DURÁN",
  "MAURICIO  BERMEO",
  "DAVID ZAMBRANO",
  "DIANA PONCE",
  "ALEXIS COSTA",
  "HIJA ALEXIS COSTA",
  "ALFONSO DARQUEA",
  "ESPOSA ALFONSO DARQUEA",
  "ANDRES AGUILAR",
  "ESPOSA ANDRÉS AGUILAR",
  "ANTONIO HOLGUIN",
  "PAREJA DE ANTONIO HOLGUIN",
  "FABIÃN MORA ALBAN",
  "PAREJA DE FABIÃN MORA ALBAN",
  "FERNANDO VILLACRESES",
  "PAREJA DE FERNANDO VILLACRESES",
  "FRANCISCO SALGADO E IVON PARDO",
  "PAREJA DE FRANCISCO SALGADO E IVON PARDO",
  "GONZALO LEON",
  "IVANA DACARETT",
  "JONNY SAA",
  "PAREJA DE JONNY SAA",
  "JOSE LUIS VITERI",
  "JUAN CARLOS BERMEO",
  "ARIEL MANTILLA",
  "PABLO RIVADENEIRA",
  "PAREJA DE PABLO RIVADENEIRA",
  "RAUL AULESTIA  EDDY AUZ",
  "PAREJA DE RAUL AULESTIA  EDDY AUZ",
  "SEBASTIAN PUENTE",
  "KAROL THOMPSON",
  "SEBASTIAN SUASNAVAS",
  "PAREJA DE SEBASTIAN SUASNAVAS",
  "ISABEL CALISTO",
  "PAREJA DE ISABEL CALISTO",
  "SOLEDAD CALISTO",
  "PAREJA DE SOLEDAD CALISTO",
  "ESTEBAN CANDO",
  "PAREJA DE ESTEBAN CANDO",
  "ESTEBAN BERMEO VALENCIA",
  "CAROLINA REYES",
  "JUAN JOSÉ MUÑOZ",
  "DANIELA CASTILLO",
  "MARIO SALVADOR",
  "ANA REDROBÁN",
  "SAMANTHA AGUILAR"
  , "Fernando Acosta"
  , "Esposa Fernando Acosta"
  , "Hernan Izurieta"
  , "Esposa Jorge Villota"
  , "Jonathan Nelson"
  , "Esposa Jonathan Nelson"
  , "Juan Sebastian Serrano"
  , "Daniela Sandoval"
  , "Judith Rosales"
];

/*
 * Mapeo de nombres de invitado a su grupo asignado. Este objeto se generó
 * a partir de la clasificación proporcionada por el usuario. Cualquier
 * nombre no presente en este mapa se incluirá en el grupo "Otro".
 */
const nameToGroup = {
  'ALEGRIA CAMPUZANO': 'VIP',
  'ALEGRIA VELEZ': 'BERMEO BERMEO',
  'ALEJANDRA RIVAS': 'TATUEROS',
  'ALEJANDRA NUÑEZ': 'IE',
  'ALEX KRATOCHVILE': 'MIGUEL',
  'ALEXIS COSTA E HIJA': 'MIGUEL',
  'ALFONSO DARQUEA Y SRA': 'MIGUEL',
  'AMELIA GRANDA': 'COTOPAXI',
  'ANA GARCIA': 'GARCIA COSTA',
  'ANITA NARVAEZ': 'MARIS',
  'ANA BELEN BERMEO': 'NOVIOS',
  'ANA LUCIA BERMEO': 'BERMEO BERMEO',
  'ANDREA SEGOVIA': 'SEGOVIA',
  'ANDREA MALDONADO': 'TATUEROS',
  'ANDREA MANTILLA': 'VIP',
  'ANDRES IZURIETA': 'VIP',
  'ANDRES AGUILAR Y SRA': 'METRORED',
  'ANTONIA CARRION': 'COTOPAXI',
  'ANTONIO VASCONEZ': 'TATUEROS',
  'ANTONIO HOLGUIN Y SRA.': 'MIGUEL',
  'ARIANA GRILLO': 'VIP',
  'ARMANDO FLORES': 'BERMEO BERMEO',
  'BEGOÑA LEIVA': 'TATUEROS',
  'BERTHA BORJA': 'BERMEO BERMEO',
  'BLANCA MANCERO': 'GARCIA COSTA',
  'CAMILA PAZMIÑO': 'TATUEROS',
  'CAMILA PROCEL': 'PRIMOS GARCIA',
  'CAMILA CADENA': 'TATUEROS',
  'CAMILA GUARDERAS': 'GARCIA COSTA',
  'CARIDAD BERMEO': 'NOVIOS',
  'CARLOS MARTIN SARZOSA': 'TATUEROS',
  'CARMEN CORAL': 'ALVAREZ',
  'CAROLINA BERMEO': 'VIP',
  'CAROLINA VELASCO': 'TATUEROS',
  'CAYETANO BERMEO': 'VIP',
  'CLAUDIA SEGOVIA': 'NOVIOS',
  'CRISTINA FLORES': 'BERMEO BERMEO',
  'CRISTINA MANCERO': 'GARCIA COSTA',
  'DANIEL STREUBEL': 'IE',
  'DANIEL VASQUEZ': 'TATUEROS',
  'DANIEL PINTO': 'VIP',
  'DARIO GARCIA': 'GARCIA COSTA',
  'DAVID GARCIA': 'NOVIOS',
  'DAVID BERGER': 'IE',
  'DAVID MANCERO': 'GARCIA COSTA',
  'DAVID VITERI': 'GARCIA COSTA',
  'DIEGO BERMEO': 'NOVIOS',
  'DOLORES FLORES': 'VIP',
  'DOMENICA RUEDA': 'COTOPAXI',
  'EDUARDO HERODIER': 'IE',
  'ELENA ABASCAL': 'BENTLEY',
  'ELIZABETH TERAN': 'MARIS',
  'EMILIA ALVAREZ': 'TATUEROS',
  'EMILIA FLORES': 'VIP',
  'EMILIO ARRIETA': 'VIP',
  'ENITA BERMEO': 'ORMAZA',
  'ERIKA ROSALES': 'GARCIA COSTA',
  'ESTEBAN BERMEO': 'VIP',
  'ESTEBAN GARCIA': 'GARCIA COSTA',
  'ESTEBAN BERMEO SEVILLA': 'SEVILLA',
  'FABIAN GARNIER': 'BENTLEY',
  'FABIÁN MORA ALBAN Y SRA.': 'MARIS',
  'FABIÁN JARAMILLO Y SRA.': 'TATUEROS',
  'FELIPE GARCIA': 'PRIMOS GARCIA',
  'FELIPE LARREA': 'AMERICANOS',
  'FERNANDO GARZA': 'BENTLEY',
  'FERNANDO VILLACRESES Y SRA.': 'MARIS',
  'FRANCISCO VILLACRESES': 'MARIS',
  'FRANCISCO SALGADO E IVON PARDO': 'MARIS',
  'GABRIEL GARCIA': 'GARCIA COSTA',
  'GABRIELA MURRAY': 'VIP',
  'GABRIELA ULLOA': 'TATUEROS',
  'GABRIELA IZURIETA': 'VIP',
  'GABRIELA MALO': 'SEVILLA',
  'GIL BERMEO': 'SEVILLA',
  'GINA VILLAREAL': 'GARCIA COSTA',
  'GLORIA DORADO': 'VIEJITAS',
  'GONZALO COBA': 'TATUEROS',
  'GONZALO LEON Y SRA.': 'AMERICANOS',
  'HERNANDO RICO': 'ALVAREZ',
  'HUBERT OLBRICH': 'ORMAZA',
  'HUGO ERAZO': 'GARCIA COSTA',
  'ILEANA BRUNA': 'COTOPAXI',
  'IÑIGO CARRILLO': 'ALVAREZ',
  'ISABEL TABORGA': 'COTOPAXI',
  'IVAN BELTRAN': 'VALENCIA',
  'JACOBO CAMPUZANO': 'VIP',
  'JAEL ALVAREZ': 'NOVIOS',
  'JAIME BENITEZ': 'TATUEROS',
  'JAVIER MONTERROSA': 'BENTLEY',
  'JESSICA BOLAÑOS': 'GARCIA COSTA',
  'JIMENA DEL SOLAR': 'BENTLEY',
  'JOAQUIN ARRIETA': 'TATUEROS',
  'JONNY SAA Y SRA': 'MIGUEL',
  'JORGE BERMEO': 'VALENCIA',
  'JOSE ESTEFAN': 'IE',
  'JOSE MALO': 'TATUEROS',
  'JOSE GARCIA': 'NOVIOS',
  'JOSE RAMIREZ': 'VIP',
  'JOSE LUIS VITERI Y SRA.': 'MARIS',
  'JUAN CARLOS ESPINOSA': 'NOVIOS',
  'JUAN CARLOS BERMEO': 'VALENCIA',
  'JUAN DIEGO BERMEO': 'VIP',
  'JUAN FRANCISCO BERMEO': 'BERMEO BERMEO',
  'JUAN JORGE VILLOTA': 'MIGUEL',
  'JUAN JOSÉ JARRÍN': 'VIP',
  'JUAN MARTIN FLORES': 'VIP',
  'JUAN MIGUEL GARCIA': 'NOVIOS',
  'JULIA ARGUIÑANO': 'IE',
  'KAROLA BOLAÑOS': 'GARCIA COSTA',
  'KATRINA RAWSON-MACKENZIE': 'COTOPAXI',
  'KEVIN WRIGHT': 'VIP',
  'LUCAS OUTUMURO': 'COTOPAXI',
  'LUCAS BERMEO': 'NOVIOS',
  'LUCIA LANDIVAR': 'BENTLEY',
  'LUIS MIGUEL BERMEO': 'BERMEO BERMEO',
  'LUISA CADENA': 'SEGOVIA',
  'MANUEL SANMARTIN': 'IE',
  'MANUEL JARAMILLO': 'AMERICANOS',
  'MARGARITA ORMAZA': 'BERMEO BERMEO',
  'MARÏ‰ CHRONOPOULOU': 'VIP',
  'MARIA SORIA': 'IE',
  'MARIA ALEJANDRA BAZANTE': 'BENTLEY',
  'MARIA AUGUSTA ORMAZA': 'ORMAZA',
  'MARIA CLARA GUZMAN': 'NOVIOS',
  'MARIA DE LOURDES MANCERO': 'NOVIOS',
  'MARIA ELENA HOLGUIN': 'MARIS',
  'MARIA EMILIA MOYANO': 'AMERICANOS',
  'MARIA ESTHER VASCONEZ': 'VIEJITAS',
  'MARIA FERNANDA ORMAZA': 'ORMAZA',
  'MARIA ISABEL SEVILLA': 'MARIS',
  'MARIA MERCEDES MONTALVO': 'MARIS',
  'MARIA PAULA CARRILLO': 'IE',
  'MARIA ZULEMA PACHECO': 'IE',
  'MARIELENA MACIAS': 'MARIS',
  'MARINA PUIGVENTOS': 'VIP',
  'MARTA WROBLEWSKA': 'VIP',
  'MARTHA DE GUZMAN': 'VIEJITAS',
  'MARTIN LOOR': 'JAEL',
  'MARTIN CORDOVEZ': 'BENTLEY',
  'MARTIN SANCHEZ': 'TATUEROS',
  'MARTIN GARCIA': 'PRIMOS GARCIA',
  'MATEO DAVILA': 'TATUEROS',
  'MATIAS DIB': 'IE',
  'MICHAEL ROGERS': 'GARCIA COSTA',
  'MIGUEL GARCIA': 'NOVIOS',
  'MONICA GALLO': 'JAEL',
  'MONICA JARRIN': 'SEVILLA',
  'MONICA PAZ Y MIÑO': 'VALENCIA',
  'MONICA BERMEO': 'VALENCIA',
  'NICOLAS BERMEO': 'VIP',
  'NICOLE MUÑOZ': 'PRIMOS GARCIA',
  'NICOLE DEL ALCAZAR': 'AMERICANOS',
  'PABLO RIVADENEIRA Y SRA.': 'MARIS',
  'PALOMA PIERINI': 'VIP',
  'PAMELA SALAZAR': 'BENTLEY',
  'PAOLA CHIRIBOGA': 'TATUEROS',
  'PAULA CASTILLO': 'TATUEROS',
  'PAZ BERMEO': 'NOVIOS',
  'PEDRO BARROS': 'IE',
  'PERLA SANCHEZ': 'COTOPAXI',
  'PIERRE ZAGDOUN': 'BENTLEY',
  'RAFAEL BERMEO': 'VIP',
  'RAFAELA BERMEO': 'VIP',
  'RAUL AULESTIA Y SRA EDDY AUZ': 'MARIS',
  'REGINA FLORES': 'BENTLEY',
  'RICARDO VIEJO': 'BENTLEY',
  'RICARDO CORAL': 'ALVAREZ',
  'ROBERTO PARRA': 'COTOPAXI',
  'RODRIGO JIMENEZ': 'IE',
  'ROSA SEVILLA': 'MARIS',
  'RYDER SEAMONS': 'BENTLEY',
  'SARA BERMEO': 'VIP',
  'SEBASTIAN BERMEO': 'VIP',
  'SEBASTIAN PUENTE Y SRA.': 'METRORED',
  'JUAN SEBASTIÁN SERRANO Y NOVIA': 'TATUEROS',
  'SEBASTIAN SUASNAVAS': 'SEGOVIA',
  'SEBASTIAN CORTEZ': 'SEGOVIA',
  'SILVANA ROMERO': 'COTOPAXI',
  'SOFIA SERRANO': 'AMERICANOS',
  'STEPHANIE SLOAN': 'COTOPAXI',
  'STEPHANIE CAÑAR': 'AMERICANOS',
  'TATI ALVAREZ': 'ALVAREZ',
  'TATIANA COSTA': 'MIGUEL',
  'TREVOR HILTZ': 'BENTLEY',
  'VERONICA BERMEO': 'SEVILLA',
  'WENDY BUSTAMANTE': 'METRORED',
  'XIMENA SANCHEZ': 'MARIS',
  'DANIELA BELTRÁN': 'VIP',
  'FANNY ROMÁN': 'VALENCIA',
  'IVÁN DARÍO BOTERO': 'JAEL',
  'ASTRID SOLANO': 'JAEL',
  'LAURA BOTERO Y NOVIO': 'JAEL',
  'CAMILA CRUZ': 'AMERICANOS',
  'ISABEL CALISTO Y ESPOSO': 'MALDONADOS',
  'SOLEDAD CALISTO Y ESPOSO': 'MALDONADOS',
  'MARÍA PAULA DURÁN': 'TATUEROS',
  'ESTEBAN CANDO Y SRA.': 'METRORED',
  'ESTEBAN BERMEO VALENCIA Y SRA': 'VALENCIA',
  'MAURICIO  BERMEO': 'BERMEO BERMEO',
  'CARLOS  BERMEO Y SRA': 'VALENCIA',
  'JUAN JOSÉ  MUÑOZ Y SRA.': 'JAEL',
  'MARIO SALVADOR Y SRA,': 'JAEL',
  'DAVID ZAMBRANO': 'TATUEROS',

  'DIANA PONCE': 'TATUEROS',
};

// ---------------------------------------------------------------------------
// Inicialización de lista de invitados
//
// La lista de invitados se carga desde localStorage si existe la clave
// 'guestList'. Si no existe (primera carga o datos borrados), se clona la
// lista predeterminada. La lista dinámica se almacena en guestList y se
// sincroniza con defaultGuests para mantener la correspondencia entre
// índices y nombres (las IDs de invitados son índices en este array).
let guestList;
try {
  const storedGuests = JSON.parse(localStorage.getItem('guestList'));
  if (Array.isArray(storedGuests) && storedGuests.length > 0) {
    guestList = [...storedGuests];
    // Ajusta defaultGuests para que coincida con la lista almacenada. Esto
    // garantiza que las asignaciones de asientos (IDs numéricas) sigan
    // apuntando a los nombres correctos.
    defaultGuests.length = 0;
    storedGuests.forEach((name) => defaultGuests.push(name));
  } else {
    guestList = [...defaultGuests];
  }
} catch (e) {
  guestList = [...defaultGuests];
}

// ---------------------------------------------------------------------------
// Configuración de mesas y asignaciones

// Constantes: número de mesas y número de asientos por mesa
const TABLE_COUNT = 23;
const SEATS_PER_TABLE = 10;

/*
 * Definición de la distribución de mesas por filas. Cada subarray representa
 * una fila en el plano y contiene los índices de las mesas (0‑basado) en
 * el orden en que se mostrará. Esta disposición sigue aproximadamente la
 * distribución del plano original para una visualización más intuitiva,
 * pero mantiene la misma distancia y tamaño para todas las mesas.  Las filas
 * contienen 4, 4, 5, 5 y 5 mesas respectivamente (4+4+5+5+5=23).
 */
//
// Disposición de las mesas en filas.
//
// Cada subarreglo representa una fila en el plano. Los valores son los índices
// de las mesas (0‑basado). El orden de estas filas y los índices de las mesas
// se han elegido para aproximar el plano original: hay dos filas de 4 mesas
// y tres filas de 5 mesas. La primera fila comienza en la parte superior del
// plano cerca de la pared, la segunda justo debajo, y así sucesivamente
// hasta la última fila.  Al renderizar, reservaremos un margen a la izquierda
// para representar el escenario y pista de baile.
// Disposición original de las mesas por filas. Esta estructura no se
// utiliza en la versión con posiciones absolutas, pero se mantiene
// documentada para referencia del orden deseado.
const layoutRows = [
  [4, 3, 2, 1, 0],        // Fila superior: mesas 5, 4, 3, 2 y mesa de novios (1)
  [5, 6, 7, 8],          // Segunda fila: mesas 6, 7, 8, 9
  [12, 11, 10, 9],       // Tercera fila: mesas 13, 12, 11, 10
  [13, 14, 15, 16, 17],  // Cuarta fila: mesas 14, 15, 16, 17, 18
  [22, 21, 20, 19, 18]   // Fila inferior: mesas 23, 22, 21, 20, 19
];

/*
 * Forma de cada mesa. Estas formas derivan directamente de los datos
 * proporcionados en venue_layout_preciso.json. Cada mesa utiliza su
 * forma real: 'oval' para la mesa de los novios, 'round' para mesas
 * circulares y 'rect' para mesas cuadradas/rectangulares. Si se
 * necesitan ajustes posteriores, modifique los valores de este array.
 */
const tableShapes = [
  'oval',  // Mesa 1 (Novios)
  'round', // Mesa 2
  'rect',  // Mesa 3
  'round', // Mesa 4
  'rect',  // Mesa 5
  'rect',  // Mesa 6
  'round', // Mesa 7
  'rect',  // Mesa 8
  'round', // Mesa 9
  'rect',  // Mesa 10
  'round', // Mesa 11
  'rect',  // Mesa 12
  'round', // Mesa 13
  'rect',  // Mesa 14
  'round', // Mesa 15
  'rect',  // Mesa 16
  'round', // Mesa 17
  'rect',  // Mesa 18
  'rect',  // Mesa 19
  'round', // Mesa 20
  'rect',  // Mesa 21
  'round', // Mesa 22
  'rect'   // Mesa 23
];

/*
 * Número de puestos por mesa. La mesa de los novios (índice 0) tiene
 * 18 asientos, y todas las demás mesas tienen 10 asientos. Este
 * array se genera a partir de venue_layout_preciso.json y debe
 * contener 23 valores (uno por cada mesa).
 */
const tableSeatCounts = [
  16,
  10, 10, 10, 10,  // Mesas 2–5
  10, 10, 10, 10,  // Mesas 6–9
  10, 10, 11, 10,  // Mesas 10–13 (mesa 12 ahora tiene 11 asientos)
  10, 12, 10, 10,  // Mesas 14–17 (mesa 14 ahora tiene 12 asientos)
  10, 10, 10, 10,  // Mesas 18–21
  10, 10           // Mesas 22–23
];

/*
 * Posiciones absolutas de cada mesa (en porcentajes). Cada entrada
 * especifica la coordenada izquierda (left) y superior (top) del
 * contenedor de la mesa en el plano. Estas posiciones están basadas
 * en el plano original proporcionado por el usuario. La mesa 1 (índice 0)
 * se coloca en la esquina superior derecha y tiene 18 puestos. El resto
 * de mesas siguen la distribución aproximada de la imagen: dos filas de
 * cuatro mesas y tres filas de cinco mesas. Si no se encuentra una
 * posición para un índice, la mesa no se renderizará.
 */
/*
 * Posiciones de cada mesa expresadas en porcentaje. Estas coordenadas se
 * calculan directamente a partir de venue_layout_preciso.json. Cada
 * entrada especifica la posición del vértice superior izquierdo del
 * contenedor de la mesa en relación al tamaño total del plano (2047×1445 px).
 * No se realiza ningún ajuste manual sobre estas posiciones.
 */
const tablePositions = {
  0: { left: 79.87298485588667, top: 23.18339100346021 },
  1: { left: 71.323888617489, top: 24.91349480968858 },
  2: { left: 64.04494382022472, top: 24.91349480968858 },
  3: { left: 53.981436248168045, top: 24.91349480968858 },
  4: { left: 45.96971177332682, top: 24.91349480968858 },
  5: { left: 52.80898876404494, top: 36.67820069204152 },
  6: { left: 60.087933561309235, top: 36.67820069204152 },
  7: { left: 69.41866145578895, top: 36.67820069204152 },
  // Ajuste manual solicitado por el usuario: la mesa 9 se superponía con la mesa 10.
  // Se desplaza ligeramente a la derecha incrementando su coordenada left en 2 puntos porcentuales.
  8: { left: 82.1172447484123, top: 42.21453287197232 },
  9: { left: 76.74645823155838, top: 47.75086505190311 },
  10: { left: 67.41573033707866, top: 47.75086505190311 },
  11: { left: 60.13678553981436, top: 47.75086505190311 },
  12: { left: 51.294577430385935, top: 47.75086505190311 },
  13: { left: 52.80898876404494, top: 59.515570934256054 },
  14: { left: 60.087933561309235, top: 59.515570934256054 },
  15: { left: 69.41866145578895, top: 59.515570934256054 },
  16: { left: 76.69760625305325, top: 59.515570934256054 },
  17: { left: 86.02833414753297, top: 59.515570934256054 },
  18: { left: 80.16609672691743, top: 71.97231833910035 },
  19: { left: 70.83536883243772, top: 71.97231833910035 },
  20: { left: 63.55642403517342, top: 71.97231833910035 },
  21: { left: 53.737176355642404, top: 71.97231833910035 },
  22: { left: 45.96971177332682, top: 71.97231833910035 }
};

// -------------------------------------------------------------------------
// Ajuste de posiciones de las mesas para reflejar el plano original y
// evitar superposiciones. Este objeto redefine las coordenadas de cada
// mesa tras la declaración inicial de tablePositions. Las posiciones
// están expresadas en porcentajes relativos al plano y siguen la
// distribución observada en la imagen de referencia: la fila superior
// contiene las mesas 5, 4, 3, 2 y la mesa de novios (mesa 1) en la
// esquina superior derecha; la segunda fila tiene tres mesas (6, 7 y 8);
// las siguientes filas contienen cinco mesas cada una. Si se necesita
// ajustar más las coordenadas, modifique los valores de left y top
// correspondientes a cada índice.
// updatedPositions y Object.assign se eliminan porque las posiciones de
// las mesas se obtienen directamente de venue_layout_preciso.json.

/*
 * Tamaños de cada mesa. Por defecto las mesas ocupan un 10 % de ancho y alto
 * del plano. Se puede especificar un tamaño distinto para una mesa
 * concreta añadiendo una entrada en este objeto. Por ejemplo, la mesa
 * de los novios (índice 0) es algo más grande.
 */
/*
 * Sobrescribe los tamaños por defecto de las mesas. Estas dimensiones
 * se han calculado a partir de los valores de width_px y height_px del
 * JSON original. El índice 0 corresponde a la mesa ovalada de los novios,
 * que es notablemente más ancha, mientras que el resto de mesas comparten
 * un tamaño común (6.8393 % de ancho y 9.6886 % de alto).
 */
const tableSizeOverrides = {
  0: { width: 14.655593551538837, height: 15.22491349480969 },
  1: { width: 6.839276990718124,  height: 9.688581314878892 },
  2: { width: 4.7874938935026865, height: 9.688581314878892 },
  3: { width: 6.839276990718124,  height: 9.688581314878892 },
  4: { width: 4.7874938935026865, height: 9.688581314878892 },
  5: { width: 4.7874938935026865, height: 9.688581314878892 },
  6: { width: 6.839276990718124,  height: 9.688581314878892 },
  7: { width: 4.7874938935026865, height: 9.688581314878892 },
  8: { width: 6.839276990718124,  height: 9.688581314878892 },
  9: { width: 4.7874938935026865, height: 9.688581314878892 },
  10: { width: 6.839276990718124,  height: 9.688581314878892 },
  11: { width: 4.7874938935026865, height: 9.688581314878892 },
  12: { width: 6.839276990718124,  height: 9.688581314878892 },
  13: { width: 4.7874938935026865, height: 9.688581314878892 },
  14: { width: 6.839276990718124,  height: 9.688581314878892 },
  15: { width: 4.7874938935026865, height: 9.688581314878892 },
  16: { width: 6.839276990718124,  height: 9.688581314878892 },
  17: { width: 4.7874938935026865, height: 9.688581314878892 },
  18: { width: 4.7874938935026865, height: 9.688581314878892 },
  19: { width: 6.839276990718124,  height: 9.688581314878892 },
  20: { width: 4.7874938935026865, height: 9.688581314878892 },
  21: { width: 6.839276990718124,  height: 9.688581314878892 },
  22: { width: 4.7874938935026865, height: 9.688581314878892 }
};

/*
 * Elementos estáticos del plano (tarima, pista de baile y bar).
 * Las posiciones y tamaños se expresan en porcentaje y fueron
 * calculados a partir de venue_layout_preciso.json. La tarima y la
 * pista de baile ocupan la parte superior izquierda del plano y el
 * bar se sitúa en el tercio inferior izquierdo.
 */
/*
 * Elementos estáticos del plano (tarima, pista de baile y bar). Las
 * coordenadas y dimensiones se obtienen del archivo JSON original y
 * se expresan en porcentaje respecto al tamaño total del plano. No se
 * aplican desplazamientos ni redimensiones adicionales para mantener la
 * fidelidad con el plano de referencia.
 */
const staticElements = {
  stage: {
    left: 6.106497313141182,
    top: 27.68166089965398,
    width: 12.212994626282365,
    height: 27.68166089965398,
    label: 'Tarima'
  },
  'dance-floor': {
    left: 13.434294088910601,
    top: 27.68166089965398,
    width: 23.937469467513434,
    height: 27.68166089965398,
    label: 'Pista de baile'
  },
  bar: {
    left: 17.586712261846603,
    top: 18.685121107266436,
    width: 14.655593551538837,
    height: 4.844290657439446,
    label: 'Bar'
  }
};

/*
 * Asignaciones iniciales de invitados a mesas.
 * Este objeto se construye a partir de la lista proporcionada por el usuario
 * para restaurar las asignaciones predeterminadas cuando se carga la página.
 * Las claves corresponden al índice de la mesa (0‑basado) y los valores son
 * arrays con los nombres completos de los invitados en el orden en que
 * ocuparán las sillas. Si un nombre no existe en la lista de invitados,
 * simplemente se ignorará. Las mesas que no aparezcan aquí quedarán
 * vacías inicialmente.
 */
const initialAssignments = {
  0: [
    'JAEL ALVAREZ', 'DIEGO BERMEO', 'CLAUDIA SEGOVIA', 'JOSE GARCIA',
    'JUAN MIGUEL GARCIA', 'MIGUEL GARCIA', 'MARIA DE LOURDES MANCERO',
    'MARIA CLARA GUZMAN', 'DAVID GARCIA', 'LUCAS BERMEO', 'PAZ BERMEO',
    'ANA BELEN BERMEO', 'JUAN CARLOS ESPINOSA', 'CARIDAD BERMEO'
  ],
  1: [
    'ILEANA BRUNA', 'ROBERTO PARRA', 'SILVANA ROMERO', 'DOMENICA RUEDA',
    'AMELIA GRANDA', 'LUCAS OUTUMURO', 'PIERRE ZAGDOUN', 'LUCIA LANDIVAR',
    'ISABEL TABORGA'
  ],
  2: [
    'MARIA ESTHER VASCONEZ', 'ISABEL CALISTO', 'SOLEDAD CALISTO',
    'PAREJA DE SOLEDAD CALISTO', 'PAREJA DE ISABEL CALISTO',
    'CAMILA CADENA', 'LAURA BOTERO Y NOVIO', 'Judith Rosales'
  ],
  3: [
    'JOSE RAMIREZ', 'SAMANTHA AGUILAR', 'ALEGRIA CAMPUZANO',
    'JUAN JOSÉ JARRÍN', 'JUAN DIEGO BERMEO', 'ARIANA GRILLO',
    'KEVIN WRIGHT', 'PALOMA PIERINI', 'NICOLAS BERMEO',
    'MARO CHRONOPOULOU'
  ],
  4: [
    'EMILIO ARRIETA', 'ANDREA MANTILLA', 'CAYETANO BERMEO',
    'GABRIELA MURRAY', 'CAROLINA BERMEO', 'DANIELA BELTRÁN',
    'RAFAELA BERMEO', 'DANIEL PINTO', 'SEBASTIAN BERMEO', 'SARA BERMEO'
  ],
  5: [
    'ESTEBAN BERMEO', 'MARINA PUIGVENTOS', 'RAFAEL BERMEO',
    'MARTA WROBLEWSKA', 'EMILIA FLORES', 'JACOBO CAMPUZANO',
    'DOLORES FLORES', 'JUAN MARTIN FLORES', 'ANDRES IZURIETA',
    'GABRIELA IZURIETA'
  ],
  6: [
    'JONNY SAA', 'PAREJA DE JONNY SAA', 'MARIA ELENA HOLGUIN',
    'ROSA SEVILLA', 'MARIA ISABEL SEVILLA', 'MARTHA DE GUZMAN',
    'JOSE LUIS VITERI', 'Fernando Acosta', 'Esposa Fernando Acosta',
    'Hernan Izurieta'
  ],
  7: [
    'ANITA NARVAEZ', 'ELIZABETH TERAN', 'XIMENA SANCHEZ',
    'MARIA MERCEDES MONTALVO', 'PAREJA DE ANTONIO HOLGUIN',
    'ANTONIO HOLGUIN', 'FRANCISCO SALGADO E IVON PARDO',
    'PAREJA DE FRANCISCO SALGADO E IVON PARDO', 'FABIÁN MORA ALBAN',
    'PAREJA DE FABIÁN MORA ALBAN'
  ],
  8: [
    'ALEGRIA VELEZ', 'JUAN FRANCISCO BERMEO', 'LUIS MIGUEL BERMEO',
    'ANA LUCIA BERMEO', 'ANA JULIA GUZMÁN', 'MARIA AUGUSTA ORMAZA',
    'ENITA BERMEO', 'GLORIA DORADO', 'RICARDO CORAL', 'VERONICA BERMEO'
  ],
  9: [
    'FERNANDO VILLACRESES', 'PAREJA DE FERNANDO VILLACRESES',
    'ANA GARCIA', 'HUGO ERAZO', 'TATIANA COSTA', 'BLANCA MANCERO',
    'DARIO GARCIA', 'CAMILA GUARDERAS', 'ERIKA ROSALES',
    'GABRIEL GARCIA'
  ],
  10: [
    'DAVID MANCERO', 'JESSICA BOLAÑOS', 'MICHAEL ROGERS',
    'ANDREA SEGOVIA', 'LUISA CADENA', 'SEBASTIAN CORTEZ',
    'SEBASTIAN SUASNAVAS', 'PAREJA DE SEBASTIAN SUASNAVAS',
    'CRISTINA MANCERO', 'DAVID VITERI'
  ],
  11: [
    'KAROLA BOLAÑOS', 'JUAN CARLOS BERMEO', 'ARIEL MANTILLA',
    'ESTEBAN GARCIA', 'GINA VILLAREAL', 'MARTIN GARCIA',
    'CAMILA PROCEL', 'FELIPE GARCIA', 'NICOLE MUÑOZ',
    'Jonathan Nelson', 'Esposa Jonathan Nelson'
  ],
  12: [
    'GONZALO COBA', 'ANDREA MALDONADO', 'MARTIN SANCHEZ',
    'CAROLINA VELASCO', 'ANTONIO VASCONEZ', 'GABRIELA ULLOA',
    'BEGOÑA LEIVA', 'MATEO DAVILA', 'ALEJANDRA RIVAS',
    'MARÍA PAULA DURÁN'
  ],
  13: [
    'DANIEL VASQUEZ', 'PAULA CASTILLO', 'JOAQUIN ARRIETA',
    'JOSE MALO', 'PAOLA CHIRIBOGA', 'CARLOS MARTIN SARZOSA',
    'EMILIA ALVAREZ', 'EDUARDO HERODIER', 'MARIA ZULEMA PACHECO',
    'RODRIGO JIMENEZ', 'Juan Sebastian Serrano', 'Daniela Sandoval'
  ],
  14: [
    'ESTEBAN CANDO', 'PAREJA DE ESTEBAN CANDO', 'SEBASTIAN PUENTE',
    'KAROL THOMPSON', 'ANDRES AGUILAR', 'ESPOSA ANDRÉS AGUILAR',
    'WENDY BUSTAMANTE'
  ],
  15: [
    'ESTEBAN BERMEO VALENCIA', 'CAROLINA REYES', 'MONICA BERMEO',
    'IVAN BELTRAN', 'MONICA PAZ Y MIÑO', 'JORGE BERMEO', 'FANNY ROMÁN',
    'MAURICIO  BERMEO', 'ESTEBAN BERMEO SEVILLA', 'MONICA JARRIN'
  ],
  16: [
    'JUAN JORGE VILLOTA', 'ALFONSO DARQUEA', 'ESPOSA ALFONSO DARQUEA',
    'ALEX KRATOCHVILE', 'MARIELENA MACIAS', 'RAUL AULESTIA  EDDY AUZ',
    'PAREJA DE RAUL AULESTIA  EDDY AUZ', 'ALEXIS COSTA',
    'HIJA ALEXIS COSTA', 'Esposa Jorge Villota'
  ],
  17: [
    'GIL BERMEO', 'GABRIELA MALO', 'HERNANDO RICO', 'TATI ALVAREZ',
    'ARMANDO FLORES', 'MARGARITA ORMAZA', 'MARIA FERNANDA ORMAZA',
    'HUBERT OLBRICH', 'CRISTINA FLORES', 'BERTHA BORJA'
  ],
  18: [
    'IVÁN DARÍO BOTERO', 'ASTRID SOLANO', 'MARTIN LOOR', 'CARMEN CORAL',
    'IÑIGO CARRILLO', 'DANIELA CASTILLO', 'JUAN JOSÉ MUÑOZ',
    'MARIO SALVADOR', 'ANA REDROBÁN', 'MONICA GALLO'
  ],
  19: [
    'RICARDO VIEJO', 'MARIA ALEJANDRA BAZANTE', 'STEPHANIE SLOAN',
    'RYDER SEAMONS', 'KATRINA RAWSON-MACKENZIE', 'PERLA SANCHEZ',
    'ANTONIA CARRION', 'MARTIN CORDOVEZ', 'DAVID ZAMBRANO',
    'DIANA PONCE'
  ],
  20: [
    'FABIAN GARNIER', 'REGINA FLORES', 'FERNANDO GARZA',
    'JIMENA DEL SOLAR', 'PAMELA SALAZAR', 'JAVIER MONTERROSA',
    'TREVOR HILTZ', 'ELENA ABASCAL'
  ],
  21: [
    'ALEJANDRA NUÑEZ', 'DANIEL STREUBEL', 'DAVID BERGER',
    'MARIA PAULA CARRILLO', 'MARIA SORIA', 'MANUEL SANMARTIN',
    'PEDRO BARROS', 'MATIAS DIB', 'JULIA ARGUIÑANO', 'JOSE ESTEFAN'
  ],
  22: [
    'NICOLE DEL ALCAZAR', 'FELIPE LARREA', 'GONZALO LEON',
    'IVANA DACARETT', 'STEPHANIE CAÑAR', 'MANUEL JARAMILLO',
    'SOFIA SERRANO', 'CAMILA CRUZ', 'JAIME BENITEZ',
    'MARIA EMILIA MOYANO'
  ]
};

/**
 * Aplica las asignaciones iniciales especificadas en initialAssignments. Esta
 * función limpia cualquier asignación existente y coloca a los invitados
 * indicados en sus mesas correspondientes utilizando assignGuestToTable.
 * Después de aplicarlas, actualiza el almacenamiento local para que se
 * conserven al recargar la página.
 */
function applyInitialAssignments() {
  // Reinicia las estructuras de asignación
  tableAssignments = {};
  guestAssignment = {};
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    tableAssignments[i] = new Array(seatCount).fill(null);
  }
  // Asigna invitados según el mapa initialAssignments
  Object.keys(initialAssignments).forEach((key) => {
    const tableIndex = parseInt(key, 10);
    const names = initialAssignments[key];
    names.forEach((name) => {
      const guestId = defaultGuests.indexOf(name);
      if (guestId !== -1) {
        // Convierte a cadena porque assignGuestToTable espera un string
        assignGuestToTable(guestId.toString(), tableIndex);
      }
    });
  });
  // Guarda en el almacenamiento local
  updateLocalStorage();
}

// Colores pastel para las mesas. Cada mesa obtendrá un color distinto de esta
// lista para dar una apariencia más divertida y fácil de distinguir. Si
// hubiera más mesas que colores disponibles, los colores se reutilizarán.
const tableColors = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#C4DEF6', '#F6BDF6', '#F6EABF', '#BFF6BF', '#F6BFDA',
  '#D9E2F3', '#E6C1F8', '#FDE6B6', '#D5F5E3', '#F6D2DB',
  '#CDEAF6', '#F3CCE7', '#FFF0B3', '#B3FFF5', '#F4C4C4',
  '#C4F4D9', '#C4D9F4', '#EFD5F2'
];

// Posiciones de las mesas en el plano. En esta nueva versión calculamos
// dinámicamente las posiciones para distribuir las mesas en una cuadrícula
// regular. La cantidad de columnas se puede ajustar modificando
// LAYOUT_COLUMNS. El tamaño y los márgenes se calculan de forma que
// todas las mesas se repartan equitativamente en el espacio disponible.
const LAYOUT_COLUMNS = 5;

// Estructura de asignaciones por mesa: cada clave es el índice de mesa y el
// valor es un array de longitud SEATS_PER_TABLE con los ids de los invitados
// o null si el asiento está libre.
let tableAssignments = {};
// Mapeo de invitados a su mesa y asiento actual, para evitar duplicados al
// mover a un invitado de una mesa a otra.
let guestAssignment = {};

// Inválido: ID del invitado que se está arrastrando actualmente.
// Utilizado para permitir asignar haciendo clic en un asiento o mesa cuando
// el evento de soltar no se activa correctamente. Se actualiza en
// handleGuestDragStart y handleSeatDragStart y se restablece al finalizar
// el arrastre.
let currentDraggedGuestId = null;

// Carga las asignaciones desde localStorage
// Si el script se actualiza (p. ej. se cambia la cantidad de puestos por mesa o la distribución
// de las mesas), asignamos un número de versión para limpiar las asignaciones almacenadas.
const CURRENT_VERSION = '4';
try {
  if (localStorage.getItem('tableAssignmentsVersion') !== CURRENT_VERSION) {
    localStorage.removeItem('tableAssignments');
    localStorage.setItem('tableAssignmentsVersion', CURRENT_VERSION);
  }
} catch (e) {
  // Si el acceso a localStorage falla, simplemente ignoramos la versión
}
try {
  tableAssignments = JSON.parse(localStorage.getItem('tableAssignments')) || {};
  guestAssignment = {};
  // Asegura que todas las mesas existan y tengan el número correcto de asientos
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    if (!Array.isArray(tableAssignments[i])) {
      tableAssignments[i] = new Array(seatCount).fill(null);
    } else {
      // Completa con nulls si faltan asientos; recorta si hay de más
      if (tableAssignments[i].length < seatCount) {
        while (tableAssignments[i].length < seatCount) {
          tableAssignments[i].push(null);
        }
      } else if (tableAssignments[i].length > seatCount) {
        tableAssignments[i] = tableAssignments[i].slice(0, seatCount);
      }
    }
    // Construye guestAssignment inverso
    tableAssignments[i].forEach((guestId, seatIndex) => {
      if (guestId !== null && guestId !== undefined) {
        guestAssignment[guestId] = { table: i, seat: seatIndex };
      }
    });
  }
} catch (err) {
  // Inicializa estructuras vacías en caso de error
  tableAssignments = {};
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    tableAssignments[i] = new Array(seatCount).fill(null);
  }
  guestAssignment = {};
}

// Elimina las asignaciones antiguas basadas en cuadrícula, si existen
try {
  localStorage.removeItem('seatAssignments');
} catch (e) {
  // ignorar errores
}

// Al cargar el DOM construimos la interfaz
document.addEventListener('DOMContentLoaded', () => {
  const guestsContainer = document.getElementById('guests');
  // El contenedor de mesas ya no existe, ya que las mesas se dibujan sobre el plano
  const assignmentTableBody = document.querySelector('#assignment-table tbody');
  const exportButton = document.getElementById('export-button');
  const exportImageButton = document.getElementById('export-image-button');
  const floorPlan = document.getElementById('floor-plan');
  const floorPlanWrapper = document.getElementById('floor-plan-wrapper');
  const zoomRange = document.getElementById('zoom-range');
  const guestPanel = document.getElementById('guest-panel');

  // Configurar zoom inicial del plano
  if (zoomRange) {
    floorPlan.style.transform = 'scale(' + parseFloat(zoomRange.value) + ')';
    zoomRange.addEventListener('input', (e) => {
      const zoomValue = parseFloat(e.target.value);
      floorPlan.style.transform = 'scale(' + zoomValue + ')';
    });
  }

  // Panning mediante arrastre con el mouse
  let isPanning = false;
  let startX, startY, scrollLeft, scrollTop;
  floorPlanWrapper.addEventListener('mousedown', (e) => {
    // sólo drag izquierdo
    if (e.button !== 0) return;
    isPanning = true;
    floorPlanWrapper.classList.add('panning');
    startX = e.clientX;
    startY = e.clientY;
    scrollLeft = floorPlanWrapper.scrollLeft;
    scrollTop = floorPlanWrapper.scrollTop;
  });
  document.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    floorPlanWrapper.scrollLeft = scrollLeft - dx;
    floorPlanWrapper.scrollTop = scrollTop - dy;
  });
  document.addEventListener('mouseup', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });
  floorPlanWrapper.addEventListener('mouseleave', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });

  // Permitir que los eventos de arrastre pasen al interior del plano
  // Si no se llama preventDefault en dragover sobre el plano, el drop
  // no se activará en los elementos hijos (mesas o asientos). Esta
  // función garantiza que se pueda soltar un invitado en cualquier
  // punto del plano.
  if (floorPlan) {
    floorPlan.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
  }

  // Construye la lista de invitados disponibles (no asignados).
  // Se genera dinámicamente a partir de guestList para reflejar
  // cualquier cambio en la lista (altas/bajas) y mantener la
  // correspondencia entre IDs (índices) y nombres.
  function renderGuests() {
    // Vacía el contenedor de invitados
    guestsContainer.innerHTML = '';
    // Mapeo de grupos a invitados no asignados
    const groups = {};
    guestList.forEach((name, index) => {
      const id = index.toString();
      // Si el invitado ya está asignado a una mesa, no lo mostramos
      if (guestAssignment[id] !== undefined) return;
      const group = nameToGroup[name] || 'Otro';
      if (!groups[group]) groups[group] = [];
      groups[group].push({ id, name });
    });
    // Ordena los nombres de grupos alfabéticamente
    const groupNames = Object.keys(groups).sort();
    groupNames.forEach((group) => {
      // Añade encabezado
      const headerLi = document.createElement('li');
      headerLi.textContent = group;
      headerLi.classList.add('group-header');
      guestsContainer.appendChild(headerLi);
      // Añade cada invitado del grupo
      groups[group].forEach((guest) => {
        const li = document.createElement('li');
        li.textContent = guest.name;
        li.classList.add('guest');
        li.setAttribute('draggable', 'true');
        li.dataset.id = guest.id;
        li.addEventListener('dragstart', handleGuestDragStart);
        li.addEventListener('dragend', handleDragEnd);
        guestsContainer.appendChild(li);
      });
    });
  }

  // Construye las mesas con sus asientos
  function renderTables() {
    // Referencia al plano donde se insertarán las mesas, el escenario y la pista
    const floorPlanEl = document.getElementById('floor-plan');
    if (!floorPlanEl) return;
    // Elimina mesas, escenario y pista previas
    floorPlanEl.querySelectorAll('.table').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.stage').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.dance-floor').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.bar').forEach((el) => el.remove());
    // ------------------------------------------------------------------
    // Añadimos los elementos estáticos (tarima, pista de baile, bar) según
    // las posiciones normalizadas en staticElements. Cada elemento se
    // representa como un div con su propia clase para poder aplicar
    // estilos específicos. La etiqueta se inserta como texto.
    Object.keys(staticElements).forEach((key) => {
      const elDef = staticElements[key];
      const el = document.createElement('div');
      el.classList.add(key);
      el.style.left = elDef.left + '%';
      el.style.top = elDef.top + '%';
      el.style.width = elDef.width + '%';
      el.style.height = elDef.height + '%';
      el.textContent = elDef.label;
      floorPlanEl.appendChild(el);
    });
    // ------------------------------------------------------------------
    // Recorre la lista de mesas y crea cada una según sus posiciones y tamaños
    for (let i = 0; i < TABLE_COUNT; i++) {
      const pos = tablePositions[i];
      if (!pos) continue; // si no hay posición definida, no se renderiza la mesa
      // Crea el contenedor de la mesa
      const tableEl = document.createElement('div');
      tableEl.classList.add('table');
      tableEl.dataset.tableIndex = i.toString();
      // Determina la forma a partir de tableShapes
      tableEl.dataset.shape = tableShapes[i] || 'round';
      // Aplica las coordenadas
      tableEl.style.left = pos.left + '%';
      tableEl.style.top = pos.top + '%';
      // Obtiene el tamaño de la mesa (por defecto 10x10, con overrides)
      const sizeOverride = tableSizeOverrides[i];
      const width = sizeOverride && sizeOverride.width ? sizeOverride.width : 10;
      const height = sizeOverride && sizeOverride.height ? sizeOverride.height : 10;
      tableEl.style.width = width + '%';
      tableEl.style.height = height + '%';
      // Eventos para arrastrar y soltar
      tableEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      tableEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const guestId = e.dataTransfer.getData('guest-id');
        if (!guestId) return;
        assignGuestToTable(guestId, i);
      });
      tableEl.addEventListener('click', (e) => {
        if (e.target.classList && e.target.classList.contains('seat')) return;
        if (currentDraggedGuestId) {
          assignGuestToTable(currentDraggedGuestId, i);
          currentDraggedGuestId = null;
        }
      });
      // Crea el círculo o rectángulo central y el número de mesa
      const circleEl = document.createElement('div');
      circleEl.classList.add('table-circle');
      const color = tableColors[i % tableColors.length];
      circleEl.style.borderColor = color;
      circleEl.style.backgroundColor = hexToRGBA(color, 0.15);
      tableEl.appendChild(circleEl);
      const numberEl = document.createElement('div');
      numberEl.classList.add('table-number');
      numberEl.textContent = (i + 1).toString();
      numberEl.style.color = color;
      tableEl.appendChild(numberEl);
      // Crea los asientos de la mesa
      createSeatsForTable(tableEl, i);
      // Agrega la mesa al plano
      floorPlanEl.appendChild(tableEl);
    }
  }

  /**
   * Crea y posiciona los asientos para una mesa concreta de forma circular.
   * @param {HTMLElement} seatsContainer - contenedor (.seats-grid) donde se insertan los asientos
   * @param {number} tableIndex - índice de la mesa
   */
  function createSeatsForTable(overlayEl, tableIndex) {
    // El contenedor de la mesa se pasa como overlayEl (en la nueva versión
    // overlayEl es el propio elemento .table). Se limpia cualquier asiento
    // existente para volver a generarlos.
    overlayEl.querySelectorAll('.seat').forEach((el) => el.remove());
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Determina la forma de la mesa (round o rect)
    const shape = tableShapes[tableIndex] || 'round';
    // Selecciona el color de la mesa para aplicar a sus asientos
    const color = tableColors[tableIndex % tableColors.length];
    // Función auxiliar para crear un asiento y configurar sus eventos y estilo
    const createSeat = (seatIndex, leftPercent, topPercent, seatSize) => {
      const seatEl = document.createElement('div');
      seatEl.classList.add('seat');
      seatEl.dataset.tableIndex = tableIndex.toString();
      seatEl.dataset.seatIndex = seatIndex.toString();
      seatEl.style.width = seatSize + '%';
      seatEl.style.height = seatSize + '%';
      seatEl.style.left = leftPercent + '%';
      seatEl.style.top = topPercent + '%';
      // Establecer color de borde y fondo con transparencia según ocupación
      seatEl.style.borderColor = color;
      const occupied = tableAssignments[tableIndex][seatIndex] !== null && tableAssignments[tableIndex][seatIndex] !== undefined;
      const occupancyAlpha = occupied ? 0.35 : 0.12;
      seatEl.style.backgroundColor = hexToRGBA(color, occupancyAlpha);
      const guestId = tableAssignments[tableIndex][seatIndex];
      if (guestId !== null && guestId !== undefined) {
        seatEl.classList.add('occupied');
        seatEl.dataset.guestId = guestId;
        // Agrega el nombre abreviado del invitado
        const seatNameEl = document.createElement('span');
        seatNameEl.classList.add('seat-name');
        const fullName = guestList[parseInt(guestId, 10)];
        seatNameEl.textContent = getInitials(fullName);
        seatNameEl.title = fullName;
        seatEl.appendChild(seatNameEl);
        // Permitir arrastrar la silla para mover al invitado
        seatEl.setAttribute('draggable', 'true');
        seatEl.addEventListener('dragstart', handleSeatDragStart);
      }
      // Permitir soltar invitados en asientos específicos
      seatEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      seatEl.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const newGuestId = e.dataTransfer.getData('guest-id');
        if (!newGuestId) return;
        assignGuestToSeat(newGuestId, tableIndex, seatIndex);
      });
      // Permitir asignar mediante clic cuando se arrastra un invitado
      seatEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (seatEl.classList.contains('occupied')) {
          if (!currentDraggedGuestId) {
            // Elimina al invitado de la mesa y lo devuelve a la lista
            const gid = tableAssignments[tableIndex][seatIndex];
            if (gid !== null && gid !== undefined) {
              removeGuestFromTable(tableIndex, seatIndex, gid);
            }
          } else {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        } else {
          if (currentDraggedGuestId) {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        }
      });
      overlayEl.appendChild(seatEl);
    };

    // Asignación especial para la mesa de los novios (índice 0). La mesa de los
    // novios tiene 18 puestos y se representa como un óvalo inclinado para
    // imitar el diseño original. Calculamos las coordenadas de cada
    // asiento sobre una elipse rotada. Ajusta radioX, radioY y el ángulo de
    // rotación para cambiar la forma u orientación del óvalo.
    if (tableIndex === 0) {
      // La mesa de los novios es ovalada y está orientada en diagonal
      // apuntando hacia la esquina superior derecha del plano. Para que
      // las sillas queden pegadas al borde del óvalo usamos un radio
      // horizontal que ocupa prácticamente todo el ancho del contenedor
      // (50 % menos la mitad del tamaño de la silla) y un radio vertical
      // proporcional a las dimensiones reales de la mesa (relación altura/ancho
      // ≈ 0.708). La rotación negativa (−45°) alinea el eje mayor del
      // óvalo con la diagonal hacia la esquina superior derecha.
      const seats = seatCount;
      // Tamaño del asiento expresado en porcentaje relativo al contenedor.
      // Se mantiene en 10 % para que las iniciales sean legibles y los
      // asientos queden pegados al borde de la mesa.
      const seatSizePercent = 10;
      // Radio horizontal y vertical de la elipse. Se utilizan valores
      // ligeramente menores de 50 % para que las sillas se sitúen justo
      // fuera del borde de la mesa y no queden demasiado separadas.
      const radiusX = 40;
      const radiusY = 40 * (tableSizeOverrides[0].height / tableSizeOverrides[0].width);
      const rotation = -Math.PI / 4; // -45 grados (diagonal hacia la esquina)
      for (let j = 0; j < seats; j++) {
        const angle = (2 * Math.PI * j) / seats;
        const x = radiusX * Math.cos(angle);
        const y = radiusY * Math.sin(angle);
        // Rotar la elipse para alinear el eje mayor con la diagonal
        const rotatedX = x * Math.cos(rotation) - y * Math.sin(rotation);
        const rotatedY = x * Math.sin(rotation) + y * Math.cos(rotation);
        const leftPercent = 50 + rotatedX - seatSizePercent / 2;
        const topPercent = 50 + rotatedY - seatSizePercent / 2;
        createSeat(j, leftPercent, topPercent, seatSizePercent);
      }
      return;
    }

    // Lógica para mesas rectangulares: posiciones predefinidas a lo largo del perímetro
    if (shape === 'rect') {
      const seatSize = 14;
      const positions = [
        { left: 15, top: 0 },   // asiento 0 (arriba)
        { left: 50, top: 0 },   // asiento 1 (arriba)
        { left: 85, top: 0 },   // asiento 2 (arriba)
        { left: 100, top: 25 }, // asiento 3 (derecha)
        { left: 100, top: 75 }, // asiento 4 (derecha)
        { left: 85, top: 100 }, // asiento 5 (abajo)
        { left: 50, top: 100 }, // asiento 6 (abajo)
        { left: 15, top: 100 }, // asiento 7 (abajo)
        { left: 0, top: 75 },   // asiento 8 (izquierda)
        { left: 0, top: 25 }    // asiento 9 (izquierda)
      ];
      // Si el número de asientos es mayor que las posiciones predefinidas,
      // delega en la lógica circular para evitar superposiciones.
      if (seatCount <= positions.length) {
        for (let j = 0; j < seatCount; j++) {
          const pos = positions[j % positions.length];
          const leftPercent = pos.left - seatSize / 2;
          const topPercent = pos.top - seatSize / 2;
          createSeat(j, leftPercent, topPercent, seatSize);
        }
        return;
      }
      // Si hay más asientos de los previstos, no retornamos aquí y se
      // continuará con la lógica circular genérica al final de la función.
    }
    // Mesas redondas (u otras formas): distribución circular
    let seatSizePercent;
    let radiusPercent;
    if (seatCount >= 13) {
      seatSizePercent = 10; // mesas grandes tienen sillas pequeñas
      radiusPercent = 45;
    } else {
      seatSizePercent = 14; // mesas de 10 tienen sillas más grandes
      radiusPercent = 42;
    }
    for (let j = 0; j < seatCount; j++) {
      const angle = (2 * Math.PI * j) / seatCount - Math.PI / 2;
      const leftPercent = 50 + radiusPercent * Math.cos(angle) - seatSizePercent / 2;
      const topPercent = 50 + radiusPercent * Math.sin(angle) - seatSizePercent / 2;
      createSeat(j, leftPercent, topPercent, seatSizePercent);
    }
  }

  // Actualiza la tabla de asignaciones a la derecha
  function updateAssignmentTable() {
    if (!assignmentTableBody) return;
    assignmentTableBody.innerHTML = '';
    for (let i = 0; i < TABLE_COUNT; i++) {
      const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
      for (let j = 0; j < seatCount; j++) {
        const guestId = tableAssignments[i][j];
        if (guestId !== null && guestId !== undefined) {
          const tr = document.createElement('tr');
          const tdTable = document.createElement('td');
          tdTable.textContent = i + 1;
          const tdName = document.createElement('td');
          tdName.textContent = guestList[parseInt(guestId, 10)];
          tr.appendChild(tdTable);
          tr.appendChild(tdName);
          assignmentTableBody.appendChild(tr);
        }
      }
    }
  }

  // Exporta un archivo CSV con las asignaciones actuales
  if (exportButton) {
    exportButton.addEventListener('click', () => {
      let csvContent = 'Mesa,Invitado\n';
      for (let i = 0; i < TABLE_COUNT; i++) {
        const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
        for (let j = 0; j < seatCount; j++) {
          const guestId = tableAssignments[i][j];
          if (guestId !== null && guestId !== undefined) {
            const name = guestList[parseInt(guestId, 10)];
            csvContent += `${i + 1},${name}\n`;
          }
        }
      }
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asignaciones.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Exporta la imagen del seating chart utilizando html2canvas
  if (exportImageButton) {
    exportImageButton.addEventListener('click', () => {
      const target = document.getElementById('floor-plan');
      if (!target || typeof html2canvas === 'undefined') return;
      // Genera una captura con mayor escala para mejor resolución
      html2canvas(target, { scale: 3, useCORS: true, backgroundColor: null }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'seating-chart.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  }

  // Función para asignar un invitado a la primera silla libre de una mesa
  function assignGuestToTable(guestId, tableIndex) {
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Busca la primera silla vacía
    for (let seatIndex = 0; seatIndex < seatCount; seatIndex++) {
      if (tableAssignments[tableIndex][seatIndex] === null || tableAssignments[tableIndex][seatIndex] === undefined) {
        assignGuestToSeat(guestId, tableIndex, seatIndex);
        // Limpiar la referencia actual de arrastre tras la asignación
        currentDraggedGuestId = null;
        return;
      }
    }
    // Si no hay sillas libres, no se realiza la asignación
  }

  // Función para asignar un invitado a una silla específica de una mesa
  function assignGuestToSeat(guestId, tableIndex, seatIndex) {
    // Si el invitado ya está asignado a otra silla, lo removemos primero
    if (guestAssignment[guestId]) {
      const prevTable = guestAssignment[guestId].table;
      const prevSeat = guestAssignment[guestId].seat;
      if (prevTable !== tableIndex || prevSeat !== seatIndex) {
        // Elimina de la mesa anterior
        tableAssignments[prevTable][prevSeat] = null;
      }
    }
    // Si la silla objetivo está ocupada por otro invitado, lo eliminamos
    const existingGuestId = tableAssignments[tableIndex][seatIndex];
    if (existingGuestId !== null && existingGuestId !== undefined && existingGuestId !== guestId) {
      tableAssignments[tableIndex][seatIndex] = null;
      delete guestAssignment[existingGuestId];
    }
    // Actualiza la estructura de asignaciones
    tableAssignments[tableIndex][seatIndex] = guestId;
    guestAssignment[guestId] = { table: tableIndex, seat: seatIndex };
    // Actualiza el almacenamiento local
    updateLocalStorage();
    // Vuelve a pintar la interfaz
    renderGuests();
    renderTables();
    updateAssignmentTable();
    // Limpia la referencia del invitado arrastrado
    currentDraggedGuestId = null;
  }

  // Elimina a un invitado de una mesa específica
  function removeGuestFromTable(tableIndex, seatIndex, guestId) {
    tableAssignments[tableIndex][seatIndex] = null;
    delete guestAssignment[guestId];
    updateLocalStorage();
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  // Maneja el inicio del arrastre desde la lista de invitados
  function handleGuestDragStart(e) {
    const id = e.currentTarget.dataset.id;
    currentDraggedGuestId = id;
    e.dataTransfer.setData('guest-id', id);
  }

  // Maneja el inicio del arrastre desde un asiento ocupado
  function handleSeatDragStart(e) {
    const guestId = e.currentTarget.dataset.guestId;
    const tableIndex = e.currentTarget.dataset.tableIndex;
    const seatIndex = e.currentTarget.dataset.seatIndex;
    currentDraggedGuestId = guestId;
    e.dataTransfer.setData('guest-id', guestId);
    e.dataTransfer.setData('from-table-index', tableIndex);
    e.dataTransfer.setData('from-seat-index', seatIndex);
  }

  // Maneja el fin del arrastre (para resetear estilos si se necesitara)
  function handleDragEnd(e) {
    // No limpiamos currentDraggedGuestId aquí para permitir asignar con un clic
    // El valor se restablecerá en assignGuestToSeat/assignGuestToTable
  }

  // Permitir eliminar un asiento soltándolo de vuelta en el panel de invitados
  guestPanel.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  guestPanel.addEventListener('drop', (e) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guest-id');
    const fromTable = e.dataTransfer.getData('from-table-index');
    const fromSeat = e.dataTransfer.getData('from-seat-index');
    if (guestId && fromTable !== '' && fromSeat !== '') {
      // Elimina la asignación de la mesa y devuelve al invitado
      removeGuestFromTable(parseInt(fromTable, 10), parseInt(fromSeat, 10), guestId);
    }
  });

  // --------------------------------------------------------------------
  // Editor de lista de invitados
  //
  // Permite al usuario añadir o eliminar invitados directamente desde
  // la interfaz. Al guardar los cambios, se recalculan los índices (IDs)
  // de los invitados, se actualizan las asignaciones existentes para
  // reflejar los nuevos índices y se persisten los cambios en localStorage.

  const editButton = document.getElementById('edit-guests-button');
  const editModal = document.getElementById('edit-guests-modal');
  const editListContainer = document.getElementById('edit-guests-list');
  const newGuestInput = document.getElementById('new-guest-name');
  const addGuestButton = document.getElementById('add-guest-button');
  const saveGuestsButton = document.getElementById('save-guests-button');
  const cancelEditButton = document.getElementById('cancel-edit-button');

  let workingGuestList = [];
  let oldGuestList = [];

  function populateEditList() {
    // Limpia la lista editable
    editListContainer.innerHTML = '';
    workingGuestList.forEach((name, index) => {
      const li = document.createElement('li');
      li.textContent = name;
      // Botón eliminar
      const removeBtn = document.createElement('button');
      removeBtn.textContent = '×';
      removeBtn.classList.add('remove-guest');
      removeBtn.addEventListener('click', () => {
        // Elimina el nombre de la lista de trabajo
        workingGuestList.splice(index, 1);
        populateEditList();
      });
      li.appendChild(removeBtn);
      editListContainer.appendChild(li);
    });
  }

  function openEditModal() {
    // Copia la lista actual para trabajar con ella sin modificarla directamente
    oldGuestList = [...guestList];
    workingGuestList = [...guestList];
    populateEditList();
    // Limpia el campo de entrada
    newGuestInput.value = '';
    // Muestra el modal
    editModal.style.display = 'flex';
  }

  function closeEditModal() {
    editModal.style.display = 'none';
  }

  // Añade un nuevo invitado a la lista de trabajo
  if (addGuestButton) {
    addGuestButton.addEventListener('click', () => {
      const name = newGuestInput.value.trim();
      if (!name) return;
      // Evita duplicados (ignorando diferencias en mayúsculas/minúsculas)
      const exists = workingGuestList.some(
        (existing) => existing.toLowerCase() === name.toLowerCase()
      );
      if (exists) {
        newGuestInput.value = '';
        return;
      }
      workingGuestList.push(name);
      newGuestInput.value = '';
      populateEditList();
    });
  }

  // Guarda la lista editada y actualiza las asignaciones
  function saveGuestListChanges() {
    // Construye un mapa de antiguo índice a nuevo índice para los nombres que permanecen
    const idMap = {};
    const newList = workingGuestList;
    newList.forEach((name, newIndex) => {
      const oldIndex = oldGuestList.indexOf(name);
      if (oldIndex !== -1) {
        idMap[oldIndex] = newIndex;
      }
    });
    // Actualiza tableAssignments y guestAssignment
    const newGuestAssignment = {};
    for (let t = 0; t < TABLE_COUNT; t++) {
      const seatCount = tableSeatCounts[t] || SEATS_PER_TABLE;
      for (let s = 0; s < seatCount; s++) {
        const guestId = tableAssignments[t][s];
        if (guestId !== null && guestId !== undefined) {
          const oldIndex = parseInt(guestId, 10);
          const newIndex = idMap[oldIndex];
          if (newIndex !== undefined) {
            // Actualiza con el nuevo índice
            tableAssignments[t][s] = newIndex.toString();
            newGuestAssignment[newIndex.toString()] = { table: t, seat: s };
          } else {
            // Si el invitado se eliminó, libera la silla
            tableAssignments[t][s] = null;
          }
        }
      }
    }
    guestAssignment = newGuestAssignment;
    // Actualiza las listas globales
    guestList = [...newList];
    // Actualiza el array defaultGuests para que coincida con la nueva lista
    defaultGuests.length = 0;
    guestList.forEach((name) => defaultGuests.push(name));
    // Persiste cambios en localStorage
    updateLocalStorage();
    // Vuelve a renderizar
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  if (editButton) {
    editButton.addEventListener('click', openEditModal);
  }
  if (cancelEditButton) {
    cancelEditButton.addEventListener('click', () => {
      closeEditModal();
    });
  }
  if (saveGuestsButton) {
    saveGuestsButton.addEventListener('click', () => {
      saveGuestListChanges();
      closeEditModal();
    });
  }

  // Aplica las asignaciones iniciales antes de renderizar
  applyInitialAssignments();
  // Al cargar la página renderiza todo
  renderGuests();
  renderTables();
  updateAssignmentTable();
});

// Guarda las asignaciones en localStorage
function updateLocalStorage() {
  try {
    localStorage.setItem('tableAssignments', JSON.stringify(tableAssignments));
    // Guarda también la lista de invitados actual para que persista
    localStorage.setItem('guestList', JSON.stringify(guestList));
  } catch (e) {
    // En entornos donde localStorage no esté disponible no hacemos nada
  }
}

// Asegura que las asignaciones se guarden cuando el usuario abandone la página.
try {
  window.addEventListener('beforeunload', () => {
    updateLocalStorage();
  });
} catch (e) {
  // En entornos donde window no está disponible (por ejemplo, pruebas de servidor), no hacemos nada.
}

// Obtiene las iniciales o primeras palabras de un nombre completo para mostrar en el asiento
function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return parts[0] + ' ' + parts[1][0] + '.';
  }
  return parts[0];
}

// Convierte un color hexadecimal a una representación rgba con opacidad.
// hex debe tener el formato "#RRGGBB". El parámetro alpha es un número
// entre 0 y 1 que indica la transparencia (0 = transparente, 1 = opaco).
function hexToRGBA(hex, alpha) {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
}