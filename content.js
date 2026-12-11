// Leo y Comprendo — contenido: 8 textos y 40 preguntas de nivel literal.
// Cada pregunta indica en "evidencia" el fragmento exacto del texto donde está la respuesta.
// "correcta" es el índice (0 a 3) de la opción correcta.
window.CONTENIDO = [
  {
    id: 'T1', titulo: 'La cometa de Samuel', tipo: 'Narrativo',
    parrafos: [
      'En agosto, Samuel y su abuelo Jorge decidieron hacer una cometa. Primero, buscaron tres varillas delgadas de guadua. Después, las amarraron con hilo en forma de estrella. Luego, cubrieron la estructura con papel seda de color verde y le pegaron una cola larga hecha con tiras de tela.',
      'El domingo fueron a la cancha del barrio. Samuel corrió con la cometa, pero esta cayó al suelo dos veces.',
      '—Tienes que correr contra el viento y soltar el hilo poco a poco —le explicó el abuelo.',
      'Samuel lo intentó de nuevo. Esta vez la cometa subió alto y se quedó flotando sobre los árboles. Sus amigos Luisa y Kevin se acercaron a mirarla y aplaudieron.',
      'Al final de la tarde, el hilo se enredó en un árbol. El abuelo lo desenredó con cuidado y la cometa volvió a sus manos sin romperse. Samuel decidió guardarla para elevarla otra vez el siguiente fin de semana.'
    ],
    preguntas: [
      { id: 'T1P1', tipo: 'Personajes', enunciado: '¿Con quién hizo Samuel la cometa?', opciones: ['Con su abuelo Jorge', 'Con su amiga Luisa', 'Con su amigo Kevin', 'Con su papá'], correcta: 0, evidencia: 'Samuel y su abuelo Jorge decidieron hacer una cometa' },
      { id: 'T1P2', tipo: 'Datos explícitos', enunciado: '¿De qué color era el papel de la cometa?', opciones: ['Rojo', 'Azul', 'Verde', 'Amarillo'], correcta: 2, evidencia: 'papel seda de color verde' },
      { id: 'T1P3', tipo: 'Datos explícitos', enunciado: '¿Cuántas veces cayó la cometa al suelo?', opciones: ['Una vez', 'Dos veces', 'Tres veces', 'Ninguna vez'], correcta: 1, evidencia: 'esta cayó al suelo dos veces' },
      { id: 'T1P4', tipo: 'Datos explícitos', enunciado: '¿Qué le explicó el abuelo a Samuel?', opciones: ['Que debía correr a favor del viento', 'Que debía correr contra el viento y soltar el hilo poco a poco', 'Que debía esperar a que no hubiera viento', 'Que debía cambiar la cola de la cometa'], correcta: 1, evidencia: 'Tienes que correr contra el viento y soltar el hilo poco a poco' },
      { id: 'T1P5', tipo: 'Secuencia', enunciado: '¿Qué pasó al final de la tarde?', opciones: ['La cometa se rompió', 'Luisa se llevó la cometa', 'El hilo se enredó en un árbol', 'Empezó a llover'], correcta: 2, evidencia: 'Al final de la tarde, el hilo se enredó en un árbol' }
    ]
  },
  {
    id: 'T2', titulo: 'El Puente del Humilladero', tipo: 'Informativo',
    parrafos: [
      'El Puente del Humilladero es uno de los lugares más conocidos de Popayán. Fue construido a finales del siglo XIX y lo diseñó el fraile italiano Serafín Barbetti con la ayuda de un ingeniero alemán.',
      'El puente tiene doce arcos de medio punto. Los arcos del centro son más anchos que los demás. Para construirlo se usaron ladrillos y calicanto, una mezcla de piedra y cal.',
      'Su nombre tiene una historia curiosa. Antes de que existiera el puente, el terreno tenía una falla que obligaba a las personas a subir inclinadas, casi de rodillas, como si se humillaran. Por eso el lugar se llamó Humilladero.',
      'Durante muchos años, el puente fue la entrada principal a la ciudad. Hoy ya no cumple esa función, pero sigue siendo un monumento histórico y un mirador desde donde se observa la ciudad.'
    ],
    preguntas: [
      { id: 'T2P1', tipo: 'Personajes', enunciado: '¿Quién diseñó el Puente del Humilladero?', opciones: ['Un alcalde de Popayán', 'El fraile italiano Serafín Barbetti', 'Un grupo de estudiantes', 'Un arquitecto español'], correcta: 1, evidencia: 'lo diseñó el fraile italiano Serafín Barbetti' },
      { id: 'T2P2', tipo: 'Datos explícitos', enunciado: '¿Cuántos arcos tiene el puente?', opciones: ['Seis', 'Ocho', 'Diez', 'Doce'], correcta: 3, evidencia: 'El puente tiene doce arcos de medio punto' },
      { id: 'T2P3', tipo: 'Datos explícitos', enunciado: '¿Con qué materiales se construyó el puente?', opciones: ['Con ladrillos y calicanto', 'Con madera y guadua', 'Con hierro y vidrio', 'Con cemento y acero'], correcta: 0, evidencia: 'se usaron ladrillos y calicanto' },
      { id: 'T2P4', tipo: 'Causa explícita', enunciado: 'Según el texto, ¿por qué el lugar se llamó Humilladero?', opciones: ['Porque allí vivía un hombre humilde', 'Porque el río pasaba por debajo', 'Porque las personas debían subir inclinadas, casi de rodillas', 'Porque el puente era muy bajo'], correcta: 2, evidencia: 'obligaba a las personas a subir inclinadas, casi de rodillas' },
      { id: 'T2P5', tipo: 'Datos explícitos', enunciado: '¿Para qué sirvió el puente durante muchos años?', opciones: ['Como mercado', 'Como entrada principal a la ciudad', 'Como escuela', 'Como estación de bus'], correcta: 1, evidencia: 'el puente fue la entrada principal a la ciudad' }
    ]
  },
  {
    id: 'T3', titulo: 'Un domingo en el Morro', tipo: 'Narrativo',
    parrafos: [
      'Tomás vive en Popayán, pero nunca había subido al Morro de Tulcán. Un domingo por la mañana, su papá le propuso caminar hasta allá. Tomás llevó una gorra y una botella de agua.',
      'Subieron despacio por el sendero. A mitad de la subida, Tomás se detuvo a descansar y vio a varios niños elevando cometas.',
      'Cuando llegaron a la cima, el papá le explicó: —Este morro no es una montaña cualquiera. Es una pirámide que construyeron los pueblos indígenas mucho antes de que existiera la ciudad.',
      'Tomás se quedó sorprendido. Desde arriba se veían los techos rojos, las iglesias blancas y las montañas verdes que rodean a Popayán. Con el dedo buscó la Torre del Reloj y, después de un rato, la encontró.',
      'Antes de bajar, se tomaron una foto juntos. En la tarde, Tomás le contó a su hermana Sara todo lo que había aprendido y le prometió llevarla el próximo domingo.'
    ],
    preguntas: [
      { id: 'T3P1', tipo: 'Personajes', enunciado: '¿Con quién subió Tomás al Morro?', opciones: ['Con su hermana Sara', 'Con su papá', 'Con su mamá', 'Con su profesor'], correcta: 1, evidencia: 'su papá le propuso caminar hasta allá' },
      { id: 'T3P2', tipo: 'Datos explícitos', enunciado: '¿Qué llevó Tomás?', opciones: ['Una cometa y una gorra', 'Una cámara y una sombrilla', 'Una gorra y una botella de agua', 'Un libro y una botella de agua'], correcta: 2, evidencia: 'Tomás llevó una gorra y una botella de agua' },
      { id: 'T3P3', tipo: 'Secuencia', enunciado: '¿Qué vio Tomás a mitad de la subida?', opciones: ['Varios niños elevando cometas', 'Un perro perdido', 'Un vendedor de helados', 'Una procesión'], correcta: 0, evidencia: 'vio a varios niños elevando cometas' },
      { id: 'T3P4', tipo: 'Datos explícitos', enunciado: 'Según el papá, ¿quiénes construyeron la pirámide?', opciones: ['Los españoles', 'Los abuelos de Tomás', 'Los pueblos indígenas', 'Los habitantes actuales de Popayán'], correcta: 2, evidencia: 'Es una pirámide que construyeron los pueblos indígenas' },
      { id: 'T3P5', tipo: 'Datos explícitos', enunciado: '¿Qué buscó Tomás con el dedo desde la cima?', opciones: ['Su casa', 'La Torre del Reloj', 'Su escuela', 'El río'], correcta: 1, evidencia: 'Con el dedo buscó la Torre del Reloj' }
    ]
  },
  {
    id: 'T4', titulo: 'La Semana Santa de Popayán', tipo: 'Informativo',
    parrafos: [
      'La Semana Santa de Popayán es una de las tradiciones más antiguas de Colombia. Se celebra desde la época colonial y cada año reúne a habitantes y visitantes de muchos lugares.',
      'Lo más conocido son las procesiones. Entre el martes y el sábado anteriores al Domingo de Pascua se realizan cinco procesiones en las noches, entre las ocho y las once. Cada una recorre cerca de dos kilómetros por las calles del centro histórico.',
      'En las procesiones desfilan los pasos, que son imágenes que representan la Pasión de Cristo. La mayoría son esculturas de madera de finales del siglo XVII. Los pasos van adornados con muchas flores y los llevan en hombros los cargueros. A su lado caminan filas de personas con velas encendidas, llamadas cirios.',
      'En 2009, la Unesco incluyó las procesiones de Semana Santa de Popayán en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad. Esto significa que son una tradición valiosa para todo el mundo y que se debe proteger.'
    ],
    preguntas: [
      { id: 'T4P1', tipo: 'Datos explícitos', enunciado: '¿Cuántas procesiones se realizan?', opciones: ['Tres', 'Cinco', 'Siete', 'Doce'], correcta: 1, evidencia: 'se realizan cinco procesiones' },
      { id: 'T4P2', tipo: 'Tiempo', enunciado: '¿Entre qué horas se realizan las procesiones?', opciones: ['Entre las seis y las ocho de la mañana', 'Entre las doce y las tres de la tarde', 'Entre las ocho y las once de la noche', 'Entre las diez y las doce de la noche'], correcta: 2, evidencia: 'en las noches, entre las ocho y las once' },
      { id: 'T4P3', tipo: 'Datos explícitos', enunciado: '¿Qué son los pasos?', opciones: ['Las personas que llevan velas', 'Imágenes que representan la Pasión de Cristo', 'Las calles del centro histórico', 'Los vestidos de los cargueros'], correcta: 1, evidencia: 'los pasos, que son imágenes que representan la Pasión de Cristo' },
      { id: 'T4P4', tipo: 'Datos explícitos', enunciado: '¿Cómo se llaman las velas encendidas que lleva la gente?', opciones: ['Cirios', 'Faroles', 'Pasos', 'Antorchas'], correcta: 0, evidencia: 'velas encendidas, llamadas cirios' },
      { id: 'T4P5', tipo: 'Tiempo', enunciado: '¿En qué año la Unesco incluyó las procesiones en su lista?', opciones: ['1961', '2005', '2009', '2019'], correcta: 2, evidencia: 'En 2009, la Unesco incluyó las procesiones' }
    ]
  },
  {
    id: 'T5', titulo: 'Martes de mercado en Silvia', tipo: 'Narrativo',
    parrafos: [
      'Mariana viajó con su tío Andrés al municipio de Silvia, en el Cauca. Salieron de Popayán muy temprano, en un bus que subía por la montaña. Después de un largo viaje, llegaron a la plaza.',
      'Era martes, el día de mercado. Mariana vio a muchas personas del pueblo misak que llegaban a vender sus productos. Le llamó la atención su ropa: las mujeres llevaban faldas negras y capas de color azul eléctrico, y los hombres usaban ponchos negros y faldas azules.',
      'El tío Andrés compró papas, cebollas y una mochila tejida para regalarle a la mamá de Mariana. Mariana, en cambio, escogió un collar de chaquiras de colores.',
      'Antes de regresar, se sentaron en la plaza a tomar aguapanela caliente, porque hacía mucho frío. En el bus de regreso, Mariana se quedó dormida abrazando su collar.'
    ],
    preguntas: [
      { id: 'T5P1', tipo: 'Personajes', enunciado: '¿Con quién viajó Mariana a Silvia?', opciones: ['Con su mamá', 'Con su tío Andrés', 'Con su abuela', 'Con su profesora'], correcta: 1, evidencia: 'Mariana viajó con su tío Andrés' },
      { id: 'T5P2', tipo: 'Tiempo', enunciado: '¿Qué día era el mercado?', opciones: ['Lunes', 'Martes', 'Sábado', 'Domingo'], correcta: 1, evidencia: 'Era martes, el día de mercado' },
      { id: 'T5P3', tipo: 'Datos explícitos', enunciado: '¿De qué color eran las capas de las mujeres misak?', opciones: ['Rojo', 'Negro', 'Verde', 'Azul eléctrico'], correcta: 3, evidencia: 'capas de color azul eléctrico' },
      { id: 'T5P4', tipo: 'Datos explícitos', enunciado: '¿Qué escogió Mariana en el mercado?', opciones: ['Una mochila tejida', 'Un collar de chaquiras de colores', 'Un poncho negro', 'Unas papas'], correcta: 1, evidencia: 'Mariana, en cambio, escogió un collar de chaquiras de colores' },
      { id: 'T5P5', tipo: 'Causa explícita', enunciado: '¿Por qué tomaron aguapanela caliente?', opciones: ['Porque tenían mucha sed', 'Porque era el desayuno', 'Porque hacía mucho frío', 'Porque se la regalaron'], correcta: 2, evidencia: 'porque hacía mucho frío' }
    ]
  },
  {
    id: 'T6', titulo: 'El Parque Nacional Natural Puracé', tipo: 'Informativo',
    parrafos: [
      'Al oriente de Popayán se encuentra el Parque Nacional Natural Puracé. Fue creado en 1961 y es el primer parque nacional del departamento del Cauca. Tiene una extensión de 830 kilómetros cuadrados.',
      'En el parque está el volcán Puracé, que mide más de 4500 metros de altura. Es un volcán activo; por eso, los científicos lo vigilan todo el tiempo.',
      'El parque es muy importante para el agua de Colombia. Allí nacen cuatro ríos: el Magdalena, el Cauca, el Caquetá y el Patía.',
      'En sus páramos vive el cóndor de los Andes, un ave enorme que vuela muy alto. En los años noventa, el cóndor fue reintroducido en el parque; es decir, se llevaron cóndores para que volvieran a vivir allí.',
      'Por todo esto, los visitantes deben cuidar el parque: no dejar basura, no hacer ruido y seguir los caminos señalados.'
    ],
    preguntas: [
      { id: 'T6P1', tipo: 'Tiempo', enunciado: '¿En qué año fue creado el parque?', opciones: ['1961', '1983', '2005', '2009'], correcta: 0, evidencia: 'Fue creado en 1961' },
      { id: 'T6P2', tipo: 'Datos explícitos', enunciado: '¿Cuánto mide el volcán Puracé?', opciones: ['Menos de 1000 metros', 'Unos 2000 metros', 'Más de 4500 metros', 'Exactamente 830 metros'], correcta: 2, evidencia: 'mide más de 4500 metros de altura' },
      { id: 'T6P3', tipo: 'Datos explícitos', enunciado: '¿Cuántos ríos nacen en el parque?', opciones: ['Dos', 'Tres', 'Cuatro', 'Cinco'], correcta: 2, evidencia: 'Allí nacen cuatro ríos' },
      { id: 'T6P4', tipo: 'Datos explícitos', enunciado: '¿Qué ave vive en los páramos del parque?', opciones: ['El colibrí', 'El cóndor de los Andes', 'El loro', 'La garza'], correcta: 1, evidencia: 'En sus páramos vive el cóndor de los Andes' },
      { id: 'T6P5', tipo: 'Causa explícita', enunciado: '¿Por qué los científicos vigilan el volcán todo el tiempo?', opciones: ['Porque es el más alto de Colombia', 'Porque es un volcán activo', 'Porque allí viven cóndores', 'Porque está cerca de un río'], correcta: 1, evidencia: 'Es un volcán activo; por eso, los científicos lo vigilan' }
    ]
  },
  {
    id: 'T7', titulo: 'Las empanadas de la abuela Rosa', tipo: 'Narrativo',
    parrafos: [
      'El sábado, Valentina se levantó temprano porque su abuela Rosa le iba a enseñar a preparar empanadas de pipián.',
      'Primero, la abuela cocinó las papas y las machacó con un tenedor. Después, mezcló la papa con el maní molido y el achiote, que le dio a la mezcla un color naranja. Así quedó listo el pipián.',
      'Luego, Valentina ayudó a amasar la masa de maíz y a formar pequeños círculos. En cada círculo puso una cucharada de pipián y lo cerró en forma de media luna. Por último, la abuela frió las empanadas en aceite caliente, porque ese paso era peligroso para una niña.',
      '—En Popayán comemos empanadas de pipián desde hace mucho tiempo —le contó la abuela—. En 2005, la Unesco nombró a Popayán Ciudad de la Gastronomía, por la riqueza de su cocina.',
      'Al mediodía, la familia se sentó a la mesa. Valentina sirvió las empanadas y se sintió orgullosa de su trabajo.'
    ],
    preguntas: [
      { id: 'T7P1', tipo: 'Personajes', enunciado: '¿Quién le enseñó a Valentina a preparar empanadas?', opciones: ['Su mamá', 'Su abuela Rosa', 'Su tía', 'Su profesora'], correcta: 1, evidencia: 'su abuela Rosa le iba a enseñar' },
      { id: 'T7P2', tipo: 'Datos explícitos', enunciado: '¿Con qué ingredientes se preparó el pipián?', opciones: ['Papa, maní y achiote', 'Maíz, queso y huevo', 'Arroz, carne y cebolla', 'Papa, pollo y tomate'], correcta: 0, evidencia: 'mezcló la papa con el maní molido y el achiote' },
      { id: 'T7P3', tipo: 'Secuencia', enunciado: '¿Qué hizo la abuela después de cocinar las papas?', opciones: ['Las frió en aceite', 'Las machacó con un tenedor', 'Las puso en la masa', 'Las sirvió en la mesa'], correcta: 1, evidencia: 'cocinó las papas y las machacó con un tenedor' },
      { id: 'T7P4', tipo: 'Causa explícita', enunciado: '¿Por qué la abuela frió las empanadas y no Valentina?', opciones: ['Porque Valentina estaba cansada', 'Porque ese paso era peligroso para una niña', 'Porque no había aceite', 'Porque la abuela tenía prisa'], correcta: 1, evidencia: 'porque ese paso era peligroso para una niña' },
      { id: 'T7P5', tipo: 'Tiempo', enunciado: '¿En qué año la Unesco nombró a Popayán Ciudad de la Gastronomía?', opciones: ['1961', '2005', '2009', '2015'], correcta: 1, evidencia: 'En 2005, la Unesco nombró a Popayán Ciudad de la Gastronomía' }
    ]
  },
  {
    id: 'T8', titulo: 'El río Cauca', tipo: 'Informativo',
    parrafos: [
      'El río Cauca es uno de los ríos más importantes de Colombia y le da su nombre al departamento del Cauca. Nace en el Macizo Colombiano, una zona de montañas del sur del país donde también nacen otros grandes ríos.',
      'Desde su nacimiento, el río Cauca recorre 965 kilómetros hasta unirse con el río Magdalena, cerca de Magangué, en el departamento de Bolívar. Juntos, los dos ríos llevan sus aguas hasta el mar Caribe.',
      'En su recorrido, el río Cauca atraviesa valles y montañas. Sus aguas se usan para regar cultivos, para abastecer a muchas poblaciones y para producir energía eléctrica.',
      'Sin embargo, el río tiene problemas. En algunos lugares recibe basuras y aguas sucias de las ciudades. Por eso es importante no arrojar desechos a los ríos y cuidar los nacimientos de agua.'
    ],
    preguntas: [
      { id: 'T8P1', tipo: 'Lugar', enunciado: '¿Dónde nace el río Cauca?', opciones: ['En el mar Caribe', 'En el Macizo Colombiano', 'En Magangué', 'En el volcán Puracé'], correcta: 1, evidencia: 'Nace en el Macizo Colombiano' },
      { id: 'T8P2', tipo: 'Datos explícitos', enunciado: '¿Cuántos kilómetros recorre el río Cauca hasta unirse con el Magdalena?', opciones: ['365', '830', '965', '4500'], correcta: 2, evidencia: 'recorre 965 kilómetros' },
      { id: 'T8P3', tipo: 'Datos explícitos', enunciado: '¿Con qué río se une el río Cauca?', opciones: ['Con el río Patía', 'Con el río Caquetá', 'Con el río Magdalena', 'Con el río Molino'], correcta: 2, evidencia: 'hasta unirse con el río Magdalena' },
      { id: 'T8P4', tipo: 'Lugar', enunciado: '¿Hasta dónde llevan sus aguas el río Cauca y el Magdalena juntos?', opciones: ['Hasta el océano Pacífico', 'Hasta el mar Caribe', 'Hasta un lago', 'Hasta Popayán'], correcta: 1, evidencia: 'llevan sus aguas hasta el mar Caribe' },
      { id: 'T8P5', tipo: 'Datos explícitos', enunciado: 'Según el texto, ¿para qué se usan las aguas del río Cauca?', opciones: ['Solo para pescar', 'Para regar cultivos, abastecer poblaciones y producir energía', 'Solo para nadar', 'Para hacer carreteras'], correcta: 1, evidencia: 'Sus aguas se usan para regar cultivos, para abastecer a muchas poblaciones y para producir energía eléctrica' }
    ]
  }
];

// ---------- v1.2: glosario y actividades adicionales del nivel literal ----------
// glosario: "palabra" debe aparecer tal cual en el texto (se marca la primera aparición).
// tocar: el estudiante toca la oración que contiene "objetivo".
// completar: frase con espacio en blanco; "evidencia" es el fragmento del texto que la respalda.
// ordenar: "pasos" están en el orden correcto; la aplicación los mezcla.
window.EXTRA = {
  T1: {
    glosario: [
      { palabra: 'varillas', def: 'Palos delgados y largos.' },
      { palabra: 'guadua', def: 'Planta parecida al bambú, de tallo duro, que se usa para construir.' },
      { palabra: 'papel seda', def: 'Papel muy delgado y liviano.' },
      { palabra: 'desenredó', def: 'Soltó los nudos o vueltas del hilo.' }
    ],
    actividades: [
      { id: 'T1A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice qué hicieron los amigos de Samuel cuando vieron la cometa.', objetivo: 'Sus amigos Luisa y Kevin se acercaron a mirarla y aplaudieron.' },
      { id: 'T1A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'Le pegaron una cola larga hecha con tiras de ____.', opciones: ['tela', 'papel', 'plástico'], correcta: 0, evidencia: 'una cola larga hecha con tiras de tela' },
      { id: 'T1A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena lo que pasó en la historia. Toca los hechos del primero al último.', pasos: ['Samuel y su abuelo hicieron la cometa.', 'La cometa cayó al suelo dos veces.', 'La cometa subió alto sobre los árboles.', 'El hilo se enredó en un árbol.'] }
    ]
  },
  T2: {
    glosario: [
      { palabra: 'fraile', def: 'Hombre que pertenece a una comunidad religiosa.' },
      { palabra: 'arcos de medio punto', def: 'Arcos con forma de media circunferencia.' },
      { palabra: 'calicanto', def: 'Mezcla de piedra y cal que se usaba para construir.' },
      { palabra: 'mirador', def: 'Lugar alto desde donde se ve un paisaje.' }
    ],
    actividades: [
      { id: 'T2A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice cómo son los arcos del centro.', objetivo: 'Los arcos del centro son más anchos que los demás.' },
      { id: 'T2A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'Hoy el puente sigue siendo un monumento histórico y un ____.', opciones: ['mirador', 'mercado', 'colegio'], correcta: 0, evidencia: 'un monumento histórico y un mirador' },
      { id: 'T2A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena los hechos del más antiguo al más reciente.', pasos: ['El terreno tenía una falla y la gente subía casi de rodillas.', 'Se construyó el puente a finales del siglo XIX.', 'El puente fue la entrada principal a la ciudad.', 'Hoy el puente es un monumento histórico y un mirador.'] }
    ]
  },
  T3: {
    glosario: [
      { palabra: 'sendero', def: 'Camino angosto.' },
      { palabra: 'cima', def: 'La parte más alta de un cerro o una montaña.' },
      { palabra: 'pirámide', def: 'Construcción de base ancha que se va haciendo más angosta hacia arriba.' }
    ],
    actividades: [
      { id: 'T3A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice qué le prometió Tomás a su hermana.', objetivo: 'En la tarde, Tomás le contó a su hermana Sara todo lo que había aprendido y le prometió llevarla el próximo domingo.' },
      { id: 'T3A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'Desde arriba se veían los techos ____.', opciones: ['rojos', 'azules', 'verdes'], correcta: 0, evidencia: 'se veían los techos rojos' },
      { id: 'T3A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena lo que pasó en la historia. Toca los hechos del primero al último.', pasos: ['El papá le propuso a Tomás subir al Morro.', 'Tomás vio a varios niños elevando cometas.', 'El papá le explicó que el Morro es una pirámide.', 'Tomás le contó todo a su hermana Sara.'] }
    ]
  },
  T4: {
    glosario: [
      { palabra: 'colonial', def: 'De la época en que España gobernaba el territorio que hoy es Colombia.' },
      { palabra: 'procesiones', def: 'Desfiles religiosos en los que las personas caminan en orden por las calles.' },
      { palabra: 'cargueros', def: 'Personas que llevan los pasos sobre sus hombros.' },
      { palabra: 'Patrimonio', def: 'Bien o tradición valiosa que se hereda y se debe cuidar.' }
    ],
    actividades: [
      { id: 'T4A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice cuánto recorre cada procesión.', objetivo: 'Cada una recorre cerca de dos kilómetros por las calles del centro histórico.' },
      { id: 'T4A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'Los pasos van adornados con muchas ____.', opciones: ['flores', 'luces', 'cintas'], correcta: 0, evidencia: 'Los pasos van adornados con muchas flores' },
      { id: 'T4A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena las ideas en el mismo orden en que aparecen en el texto.', pasos: ['La Semana Santa se celebra desde la época colonial.', 'Se realizan cinco procesiones en las noches.', 'Los pasos son llevados en hombros por los cargueros.', 'En 2009, la Unesco incluyó las procesiones en su lista.'] }
    ]
  },
  T5: {
    glosario: [
      { palabra: 'municipio', def: 'Pueblo o ciudad que tiene su propio alcalde.' },
      { palabra: 'misak', def: 'Pueblo indígena que vive en el Cauca, sobre todo en Silvia.' },
      { palabra: 'chaquiras', def: 'Bolitas pequeñas de colores, con un hueco, que se usan para hacer collares.' },
      { palabra: 'aguapanela', def: 'Bebida hecha con panela y agua.' }
    ],
    actividades: [
      { id: 'T5A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice qué compró el tío Andrés.', objetivo: 'El tío Andrés compró papas, cebollas y una mochila tejida para regalarle a la mamá de Mariana.' },
      { id: 'T5A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'Los hombres usaban ponchos negros y faldas ____.', opciones: ['azules', 'rojas', 'blancas'], correcta: 0, evidencia: 'los hombres usaban ponchos negros y faldas azules' },
      { id: 'T5A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena lo que pasó en la historia. Toca los hechos del primero al último.', pasos: ['Mariana y su tío salieron de Popayán en bus.', 'Llegaron a la plaza de Silvia.', 'Mariana escogió un collar de chaquiras.', 'Mariana se quedó dormida en el bus de regreso.'] }
    ]
  },
  T6: {
    glosario: [
      { palabra: 'extensión', def: 'Tamaño de un terreno.' },
      { palabra: 'volcán activo', def: 'Volcán que todavía puede hacer erupción.' },
      { palabra: 'páramos', def: 'Zonas altas y frías de las montañas, donde nace mucha agua.' },
      { palabra: 'reintroducido', def: 'Llevado de nuevo a un lugar donde antes vivía.' }
    ],
    actividades: [
      { id: 'T6A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice qué deben hacer los visitantes para cuidar el parque.', objetivo: 'Por todo esto, los visitantes deben cuidar el parque: no dejar basura, no hacer ruido y seguir los caminos señalados.' },
      { id: 'T6A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'El cóndor de los Andes es un ave enorme que vuela muy ____.', opciones: ['alto', 'bajo', 'despacio'], correcta: 0, evidencia: 'un ave enorme que vuela muy alto' },
      { id: 'T6A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena las ideas en el mismo orden en que aparecen en el texto.', pasos: ['El parque fue creado en 1961.', 'En el parque está el volcán Puracé.', 'En el parque nacen cuatro ríos.', 'En sus páramos vive el cóndor de los Andes.'] }
    ]
  },
  T7: {
    glosario: [
      { palabra: 'pipián', def: 'Guiso de papa con maní, típico de Popayán.' },
      { palabra: 'machacó', def: 'Aplastó con fuerza hasta deshacer.' },
      { palabra: 'achiote', def: 'Semilla que les da color rojo o naranja a las comidas.' },
      { palabra: 'Gastronomía', def: 'El arte de preparar comidas.' }
    ],
    actividades: [
      { id: 'T7A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice cómo cerró Valentina cada círculo de masa.', objetivo: 'En cada círculo puso una cucharada de pipián y lo cerró en forma de media luna.' },
      { id: 'T7A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'El achiote le dio a la mezcla un color ____.', opciones: ['naranja', 'verde', 'morado'], correcta: 0, evidencia: 'le dio a la mezcla un color naranja' },
      { id: 'T7A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena los pasos de la receta. Toca del primero al último.', pasos: ['La abuela cocinó las papas y las machacó.', 'La abuela mezcló la papa con el maní y el achiote.', 'Valentina formó círculos de masa y puso el pipián.', 'La abuela frió las empanadas en aceite caliente.'] }
    ]
  },
  T8: {
    glosario: [
      { palabra: 'Macizo Colombiano', def: 'Grupo de montañas del sur de Colombia donde nacen grandes ríos.' },
      { palabra: 'valles', def: 'Tierras planas entre montañas.' },
      { palabra: 'abastecer', def: 'Darle a alguien lo que necesita, como agua o comida.' },
      { palabra: 'desechos', def: 'Basura o restos que se botan.' }
    ],
    actividades: [
      { id: 'T8A1', tipo: 'Localizar en el texto', modo: 'tocar', enunciado: 'Toca la oración que dice qué recibe el río en algunos lugares.', objetivo: 'En algunos lugares recibe basuras y aguas sucias de las ciudades.' },
      { id: 'T8A2', tipo: 'Completar', modo: 'completar', enunciado: 'Completa la oración con la palabra del texto.', frase: 'El río Cauca le da su nombre al ____ del Cauca.', opciones: ['departamento', 'municipio', 'parque'], correcta: 0, evidencia: 'le da su nombre al departamento del Cauca' },
      { id: 'T8A3', tipo: 'Secuencia', modo: 'ordenar', enunciado: 'Ordena el recorrido del río, desde donde nace hasta donde llega.', pasos: ['Nace en el Macizo Colombiano.', 'Atraviesa valles y montañas.', 'Se une con el río Magdalena cerca de Magangué.', 'Sus aguas llegan al mar Caribe.'] }
    ]
  }
};

// Segundo en que empieza cada oración en audio/Tn.mp3 (título + oraciones), tomado de los tiempos de palabra que entrega la voz.
window.TIEMPOS = {"T1": [0.05, 2.25, 7.5, 12.0, 16.5, 24.15, 27.33, 32.45, 38.21, 40.71, 45.72, 50.43, 54.8, 60.45], "T2": [0.05, 2.26, 6.65, 13.8, 17.11, 20.67, 26.08, 28.82, 37.72, 40.3, 45.03], "T3": [0.05, 2.31, 7.42, 12.5, 16.16, 19.15, 25.55, 32.16, 38.4, 40.91, 48.78, 54.73, 58.85], "T4": [0.05, 2.57, 7.55, 13.74, 16.76, 25.07, 29.92, 35.93, 40.59, 45.43, 50.7, 59.68], "T5": [0.05, 2.76, 8.35, 13.6, 17.63, 20.97, 26.63, 37.63, 44.96, 50.47, 57.95], "T6": [0.05, 2.99, 7.5, 13.73, 17.88, 23.55, 28.69, 32.1, 38.21, 43.29, 51.24], "T7": [0.05, 2.97, 10.53, 15.74, 23.07, 25.66, 31.95, 37.48, 45.22, 51.35, 58.77, 62.79], "T8": [0.05, 1.97, 8.03, 14.75, 25.41, 29.64, 34.35, 41.31, 44.72, 49.23]};

// Crucigrama opcional de cada texto: palabras del texto con pistas literales (posiciones precalculadas).
window.CRUCIGRAMAS = {"T1": {"filas": 8, "columnas": 6, "palabras": [{"palabra": "VERDE", "fila": 5, "col": 1, "dir": "H", "num": 4, "pista": "¿De qué color era el papel seda de la cometa?"}, {"palabra": "ABUELO", "fila": 2, "col": 2, "dir": "V", "num": 2, "pista": "¿Quién ayudó a Samuel a hacer la cometa? Su ..."}, {"palabra": "AGOSTO", "fila": 7, "col": 0, "dir": "H", "num": 5, "pista": "¿En qué mes decidieron hacer la cometa?"}, {"palabra": "ARBOL", "fila": 3, "col": 0, "dir": "H", "num": 3, "pista": "¿En qué se enredó el hilo al final de la tarde?"}, {"palabra": "TELA", "fila": 0, "col": 0, "dir": "V", "num": 1, "pista": "¿Con qué tiras hicieron la cola de la cometa?"}]}, "T2": {"filas": 8, "columnas": 9, "palabras": [{"palabra": "DOCE", "fila": 7, "col": 0, "dir": "H", "num": 5, "pista": "¿Cuántos arcos tiene el puente?"}, {"palabra": "ITALIANO", "fila": 0, "col": 1, "dir": "V", "num": 2, "pista": "¿De qué país era el fraile que diseñó el puente?"}, {"palabra": "MIRADOR", "fila": 0, "col": 0, "dir": "H", "num": 1, "pista": "Hoy el puente es un monumento histórico y un ..."}, {"palabra": "ALEMAN", "fila": 2, "col": 1, "dir": "H", "num": 3, "pista": "¿De qué país era el ingeniero que ayudó al fraile?"}, {"palabra": "LADRILLOS", "fila": 5, "col": 0, "dir": "H", "num": 4, "pista": "Además de calicanto, ¿qué se usó para construir el puente?"}]}, "T3": {"filas": 7, "columnas": 8, "palabras": [{"palabra": "DOMINGO", "fila": 1, "col": 1, "dir": "H", "num": 3, "pista": "¿Qué día subieron Tomás y su papá al Morro?"}, {"palabra": "GORRA", "fila": 0, "col": 2, "dir": "V", "num": 1, "pista": "Además de una botella de agua, ¿qué llevó Tomás?"}, {"palabra": "PIRAMIDE", "fila": 3, "col": 0, "dir": "H", "num": 4, "pista": "Según el papá, el Morro es una ..."}, {"palabra": "COMETAS", "fila": 0, "col": 7, "dir": "V", "num": 2, "pista": "¿Qué elevaban los niños a mitad de la subida?"}, {"palabra": "SARA", "fila": 5, "col": 4, "dir": "H", "num": 5, "pista": "¿Cómo se llama la hermana de Tomás?"}]}, "T4": {"filas": 7, "columnas": 9, "palabras": [{"palabra": "CARGUEROS", "fila": 4, "col": 0, "dir": "H", "num": 5, "pista": "¿Quiénes llevan los pasos en hombros?"}, {"palabra": "FLORES", "fila": 1, "col": 2, "dir": "V", "num": 3, "pista": "¿Con qué van adornados los pasos?"}, {"palabra": "CINCO", "fila": 1, "col": 0, "dir": "V", "num": 2, "pista": "¿Cuántas procesiones se realizan?"}, {"palabra": "MADERA", "fila": 1, "col": 5, "dir": "V", "num": 4, "pista": "¿De qué material son la mayoría de los pasos?"}, {"palabra": "CIRIOS", "fila": 0, "col": 7, "dir": "V", "num": 1, "pista": "¿Cómo se llaman las velas encendidas que lleva la gente?"}]}, "T5": {"filas": 10, "columnas": 7, "palabras": [{"palabra": "MARTES", "fila": 7, "col": 1, "dir": "H", "num": 5, "pista": "¿Qué día era el mercado?"}, {"palabra": "COLLAR", "fila": 3, "col": 2, "dir": "V", "num": 3, "pista": "¿Qué escogió Mariana en el mercado? Un ... de chaquiras"}, {"palabra": "SILVIA", "fila": 5, "col": 0, "dir": "H", "num": 4, "pista": "¿A qué municipio viajó Mariana?"}, {"palabra": "ANDRES", "fila": 0, "col": 0, "dir": "V", "num": 1, "pista": "¿Cómo se llama el tío de Mariana?"}, {"palabra": "AGUAPANELA", "fila": 0, "col": 5, "dir": "V", "num": 2, "pista": "¿Qué bebida caliente tomaron porque hacía frío?"}]}, "T6": {"filas": 8, "columnas": 7, "palabras": [{"palabra": "CONDOR", "fila": 0, "col": 1, "dir": "H", "num": 1, "pista": "¿Qué ave vive en los páramos del parque?"}, {"palabra": "CUATRO", "fila": 0, "col": 1, "dir": "V", "num": 1, "pista": "¿Cuántos ríos nacen en el parque?"}, {"palabra": "BASURA", "fila": 2, "col": 0, "dir": "H", "num": 2, "pista": "¿Qué no deben dejar los visitantes en el parque?"}, {"palabra": "ACTIVO", "fila": 2, "col": 5, "dir": "V", "num": 3, "pista": "El Puracé es un volcán ..."}, {"palabra": "PARAMOS", "fila": 7, "col": 0, "dir": "H", "num": 4, "pista": "¿En qué zonas del parque vive el cóndor?"}]}, "T7": {"filas": 8, "columnas": 7, "palabras": [{"palabra": "ROSA", "fila": 5, "col": 0, "dir": "H", "num": 4, "pista": "¿Cómo se llama la abuela de Valentina?"}, {"palabra": "ACHIOTE", "fila": 1, "col": 1, "dir": "V", "num": 3, "pista": "¿Qué le dio a la mezcla un color naranja?"}, {"palabra": "TENEDOR", "fila": 7, "col": 0, "dir": "H", "num": 5, "pista": "¿Con qué machacó la abuela las papas?"}, {"palabra": "NARANJA", "fila": 1, "col": 0, "dir": "H", "num": 2, "pista": "¿De qué color quedó la mezcla del pipián?"}, {"palabra": "SABADO", "fila": 0, "col": 6, "dir": "V", "num": 1, "pista": "¿Qué día preparó Valentina las empanadas?"}]}, "T8": {"filas": 9, "columnas": 7, "palabras": [{"palabra": "BOLIVAR", "fila": 5, "col": 0, "dir": "H", "num": 4, "pista": "¿En qué departamento está Magangué?"}, {"palabra": "MAGDALENA", "fila": 0, "col": 2, "dir": "V", "num": 1, "pista": "¿Con qué río se une el río Cauca?"}, {"palabra": "CARIBE", "fila": 1, "col": 0, "dir": "V", "num": 3, "pista": "¿A qué mar llegan las aguas de los dos ríos?"}, {"palabra": "MACIZO", "fila": 8, "col": 1, "dir": "H", "num": 5, "pista": "El río Cauca nace en el ... Colombiano"}, {"palabra": "BASURAS", "fila": 0, "col": 5, "dir": "V", "num": 2, "pista": "Además de aguas sucias, ¿qué recibe el río en algunos lugares?"}]}};
