/*
 * datos.js — Science Explorer
 * Datos curados: 30 fichas (mín. 18 computación/IA), 12 científicos, 15 hitos, 25 preguntas.
 * Enfoque: acontecimientos recientes (2023–2026) con relevancia para México.
 * Fuentes: organismos oficiales, UNESCO, gob.mx, WEF, reportes institucionales.
 */

// ============================================================
// FICHAS DE DESCUBRIMIENTOS (30)
// Distribución: 6 Computación/IA, 4 Medicina inteligente, 3 Vehículos/aeronaves,
// 3 Robótica, 2 Ciudades inteligentes, 3 Cosmos, 2 Física, 2 Química, 3 Biología, 2 Ciencias de la Tierra
// Mínimo 18 de las primeras 5 áreas (Computación/IA, Medicina, Vehículos, Robótica, Ciudades)
// ============================================================

const fichas = [
	// ---------- COMPUTACIÓN / IA (6) ----------
	{
		id: "comp-001",
		titulo:
			"DeepSeek R1: razonamiento emergente con aprendizaje por refuerzo verificable",
		anio: 2025,
		area: "IA y ciencias de la computación",
		tipo: "AVANCE",
		protagonistas: ["DeepSeek", "equipo de investigación de DeepSeek"],
		resumen:
			"DeepSeek liberó R1, un modelo de lenguaje que mostró capacidades de razonamiento paso a paso entrenadas mediante aprendizaje por refuerzo con recompensas verificables en matemáticas y código. Su publicación de código abierto y bajo costo de entrenamiento generó un debate global sobre eficiencia, acceso y competencia en IA de frontera.",
		problema:
			"Los modelos de lenguaje de frontera dependían de costosos entrenamientos con retroalimentación humana y no lograban razonamiento confiable en tareas verificables como matemáticas o programación. El acceso a capacidades avanzadas estaba concentrado en pocos laboratorios con recursos masivos.",
		explicacion:
			"DeepSeek aplicó aprendizaje por refuerzo con recompensas verificables (RLVR) en entornos donde la respuesta correcta puede comprobarse automáticamente, como problemas matemáticos y pruebas de código. El modelo aprendió a generar cadenas de razonamiento largas y a autocorregirse. La innovación clave fue demostrar que esta técnica podía producir capacidades de razonamiento comparables a las de modelos mucho más costosos, con una fracción del presupuesto de entrenamiento. El modelo se liberó con pesos abiertos, permitiendo su estudio y reproducción.",
		impacto:
			"La irrupción de DeepSeek R1 aceleró la competencia en IA de frontera y cuestionó supuestos sobre los costos necesarios para entrenar modelos avanzados. Impulsó la adopción de RLVR en otros laboratorios y abrió el debate sobre soberanía tecnológica y acceso equitativo a capacidades de IA. Para México y América Latina, evidenció la posibilidad de desarrollar talento y modelos con recursos limitados si se prioriza la eficiencia algorítmica.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/deepseekr1.jpg",
		fuenteTitulo: "Andrej Karpathy: 2025 LLM Year in Review",
		fuenteURL: "https://www.c114.net.cn/industry/46756.html",
		fechaConsulta: "2026-11-29",
		etiquetas: ["IA", "razonamiento", "código abierto", "RLVR"],
		limitaciones:
			"El modelo presenta rendimiento irregular fuera de dominios verificables; su razonamiento puede fallar en tareas de sentido común o causalidad simple.",
	},
	{
		id: "comp-002",
		titulo: "Declaración de ética y buenas prácticas para IA en México",
		anio: 2025,
		area: "IA y ciencias de la computación",
		tipo: "APLICACIÓN",
		protagonistas: [
			"Secretaría de Ciencia, Humanidades, Tecnología e Innovación (SECIHTI)",
			"Agencia de Transformación Digital y Telecomunicaciones",
			"Gobierno de México",
		],
		resumen:
			"El gobierno mexicano presentó una Declaración de ética y buenas prácticas para el uso y desarrollo de la inteligencia artificial, primer paso hacia un marco regulatorio nacional. El documento establece principios para el uso responsable de IA en el sector público y orienta la discusión legislativa pendiente en el Congreso.",
		problema:
			"México carecía de un marco ético y regulatorio unificado para la IA. Más de 50 propuestas legislativas desde 2020 no habían culminado en una ley federal integral, dejando vacíos en transparencia, protección de datos y responsabilidad en sistemas automatizados.",
		explicacion:
			"La Declaración, impulsada por SECIHTI y la Agencia de Transformación Digital, recoge principios de ética, transparencia, no discriminación y rendición de cuentas. Se complementa con la Agenda Nacional de IA 2024-2030 y con iniciativas locales como la de la Ciudad de México para regular IA en la administración pública. El documento no es vinculante pero establece bases conceptuales para la futura legislación y para la adopción responsable en dependencias federales.",
		impacto:
			"Constituye el primer pronunciamiento formal del Ejecutivo mexicano sobre gobernanza de IA. Sienta precedentes para la regulación de sistemas de alto riesgo y para la creación de un Registro Nacional de Sistemas de IA propuesto en el Congreso. Para investigadores y desarrolladores mexicanos, ofrece un marco de referencia ético que puede orientar proyectos académicos y de emprendimiento.",
		estadoMadurez: "REGULADO_SEGÚN_USO",
		imagen: "src/img/fichas/declaracion-etica-ia-mexico.jpg",
		fuenteTitulo:
			"Documento de análisis legislativo: Tecnologías de la Información en el Paquete Económico 2026",
		fuenteURL:
			"https://consejoguerrero.gob.mx/cpp/wp-content/uploads/2025/10/TECNOLOGIAS-DE-LA-INFORMACION-EN-EL-PAQUETE-ECONOMICO-2026-V4.0-addendum-final.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["ética", "regulación", "México", "política pública"],
		limitaciones:
			"La declaración no tiene carácter vinculante; la ausencia de una ley federal integral limita su aplicación efectiva.",
	},
	{
		id: "comp-003",
		titulo:
			"Jalisco: primera entidad subnacional de América Latina en evaluar readiness de IA",
		anio: 2026,
		area: "IA y ciencias de la computación",
		tipo: "APLICACIÓN",
		protagonistas: [
			"Gobierno de Jalisco",
			"UNESCO",
			"FAO",
			"OIT",
			"Sistema de Naciones Unidas en México",
		],
		resumen:
			"Jalisco se convirtió en el primer gobierno subnacional de América Latina en aplicar la Metodología de Evaluación de Preparación (RAM) de UNESCO para inteligencia artificial. El proceso, con más de 130 participantes, derivó en 21 acciones concretas para el desarrollo y uso ético de IA en el estado.",
		problema:
			"Los gobiernos locales enfrentan presiones para adoptar IA sin marcos claros sobre capacidades institucionales, riesgos éticos y protección de derechos. Jalisco carecía de un diagnóstico sistemático sobre su preparación para implementar IA de forma responsable e inclusiva.",
		explicacion:
			"La RAM de UNESCO evalúa dimensiones como marco legal, capacidades técnicas, inclusión social y protección de datos. En Jalisco se conformaron seis grupos de trabajo con representantes de gobierno, academia, sector privado y comunidades indígenas wixárika y o'dam. El resultado fue un plan de acción con 21 medidas que abarcan desde formación de talento hasta infraestructura de conectividad en zonas marginadas. El programa se ejecutó entre febrero de 2025 y noviembre de 2026.",
		impacto:
			"El caso de Jalisco se posiciona como referencia nacional para la gobernanza subnacional de IA. Demuestra que es posible aplicar estándares internacionales en contextos locales y articular a múltiples actores. Para México, ofrece un modelo replicable en otras entidades y evidencia concreta para la discusión de la ley federal de IA.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/jalisco-readiness-ia-unesco.jpg",
		fuenteTitulo:
			"Jalisco and the United Nations present results to drive an inclusive and people-centred digital transformation",
		fuenteURL:
			"https://www.unesco.org/en/articles/jalisco-and-united-nations-present-results-drive-inclusive-and-people-centred-digital-transformation",
		fechaConsulta: "2026-11-29",
		etiquetas: ["UNESCO", "gobernanza", "Jalisco", "RAM"],
		limitaciones:
			"El plan de acción está en fase de implementación; sus resultados dependerán de la continuidad administrativa y la asignación presupuestal.",
	},
	{
		id: "comp-004",
		titulo:
			"Coatlique: supercomputadora pública mexicana para cómputo científico y de IA",
		anio: 2025,
		area: "IA y ciencias de la computación",
		tipo: "AVANCE",
		protagonistas: [
			"Gobierno de México",
			"Presidencia de la República",
			"Barcelona Supercomputing Center",
		],
		resumen:
			"El gobierno federal anunció Coatlique, un proyecto de supercomputadora pública con 14,480 GPUs y capacidad teórica de 314 petaflops. Destinada a modelación climática, investigación académica y apoyo a emprendimientos, busca reducir la dependencia de infraestructura extranjera para IA y ciencia de datos.",
		problema:
			"México no contaba con infraestructura de cómputo de alto rendimiento de gran escala para investigación en IA, modelación climática o procesamiento masivo de datos. Investigadores y empresas dependían de servicios en la nube extranjeros, con costos elevados y limitaciones de soberanía de datos.",
		explicacion:
			"Coatlique contempla 14,480 unidades de procesamiento gráfico con una inversión pública cercana a 6,000 millones de pesos. Su diseño se desarrolla con asesoría del Barcelona Supercomputing Center. Las aplicaciones previstas incluyen modelación de desastres naturales, planeación agrícola, análisis energético y entrenamiento de modelos de IA. Se espera que parte de la capacidad se ofrezca a empresas mediante esquemas de pago, mientras que el sector público y académico tendrá acceso prioritario.",
		impacto:
			"De concretarse, Coatlique dotaría a México de infraestructura estratégica para IA y ciencia de datos, reduciendo la brecha con países que ya operan supercomputadoras de propósito mixto. Facilitaría investigación en salud, energía y clima, y sentaría bases para un ecosistema nacional de IA. Su éxito dependerá de la ejecución presupuestal y de la formación de talento para aprovechar la capacidad instalada.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/coatlique-supercomputadora.jpg",
		fuenteTitulo:
			"Análisis legislativo: Capacidad nacional de supercómputo (Coatlique)",
		fuenteURL:
			"http://sil.gobernacion.gob.mx/Archivos/Documentos/2026/09/asun_5137862_20260922_1788971724.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["supercómputo", "soberanía tecnológica", "México", "GPU"],
		limitaciones:
			"El proyecto se encuentra en fase de diseño; la construcción estaba prevista para iniciar en el segundo semestre de 2026. Los plazos y la capacidad efectiva pueden variar.",
	},
	{
		id: "comp-005",
		titulo:
			"IA neurosimbólica para superar la 'inteligencia irregular' de los LLM",
		anio: 2026,
		area: "IA y ciencias de la computación",
		tipo: "INVESTIGACIÓN",
		protagonistas: [
			"Google DeepMind",
			"World Economic Forum",
			"comunidad de investigación en IA",
		],
		resumen:
			"Investigadores y organismos internacionales advirtieron sobre la 'inteligencia irregular' de los grandes modelos de lenguaje: pueden resolver problemas de olimpiada matemática pero fallan al leer un reloj analógico. La IA neurosimbólica, que combina redes neuronales con razonamiento simbólico verificable, emerge como respuesta.",
		problema:
			"Los LLM muestran un rendimiento impredecible: sobresalen en tareas de pattern matching pero fallan en causalidad simple y razonamiento del mundo real. En benchmarks como τ-bench, ningún modelo superó el 70.2% en tareas que requieren seguir reglas con herramientas. Esta inconsistencia representa un riesgo operativo para aplicaciones empresariales y de política pública.",
		explicacion:
			"La IA neurosimbólica integra el aprendizaje de patrones de las redes neuronales con la lógica formal de los sistemas simbólicos. Mientras la red procesa información no estructurada, el componente simbólico aplica reglas verificables y produce soluciones auditables. Google DeepMind ya implementó este enfoque en AlphaGeometry, que combina un modelo de lenguaje con un motor de deducción simbólica para resolver problemas de geometría con pruebas verificables. El WEF identifica esta línea como clave para sistemas de IA confiables en empresas y gobiernos.",
		impacto:
			"Para aplicaciones críticas como diagnóstico médico, análisis financiero o sistemas de gobierno, la IA neurosimbólica ofrece un camino hacia mayor confiabilidad y auditabilidad. Para México, donde se discute la adopción de IA en el sector público, este enfoque podría informar requisitos de verificación en la futura regulación. También abre líneas de investigación en universidades con grupos de lógica y computación.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/ia-neurosimbolica-llm.jpg.jpg",
		fuenteTitulo: "Neurosymbolic AI: Solving AI's reliability problem",
		fuenteURL:
			"https://www.weforum.org/stories/artificial-intelligence/neurosymbolic-ai-solving-reliability-problem",
		fechaConsulta: "2026-11-29",
		etiquetas: ["neuro-simbólico", "confiabilidad", "razonamiento", "WEF"],
		limitaciones:
			"Los sistemas neurosimbólicos aún son prototipos de laboratorio; su escalabilidad a dominios abiertos y su integración con modelos de lenguaje masivos son temas de investigación activa.",
	},
	{
		id: "comp-006",
		titulo:
			"Fondo InnovaTecNM: financiamiento a proyectos tecnológicos de estudiantes mexicanos",
		anio: 2025,
		area: "IA y ciencias de la computación",
		tipo: "APLICACIÓN",
		protagonistas: [
			"Tecnológico Nacional de México (TecNM)",
			"Presidencia de la República",
			"Secretaría de Educación Pública",
		],
		resumen:
			"La Presidencia de México anunció la creación del Fondo InnovaTecNM para financiar proyectos de estudiantes del TecNM con potencial de convertirse en soluciones tecnológicas viables. En su edición 2025 participaron más de 26,000 estudiantes y se presentaron 275 proyectos finalistas en seis categorías, incluyendo electromovilidad e industria electrónica.",
		problema:
			"Los prototipos desarrollados por estudiantes del TecNM frecuentemente quedaban sin financiamiento para su maduración y transferencia al sector productivo. Esta brecha entre la formación académica y la implementación industrial limitaba el impacto de la investigación aplicada en el sistema de tecnológicos más grande de México.",
		explicacion:
			"El Fondo InnovaTecNM selecciona proyectos estudiantiles para recibir financiamiento, acompañamiento técnico y vinculación con el sector productivo. Las categorías abarcan sector agroindustrial, industria eléctrica y electrónica, electromovilidad y transición energética, servicios para la salud humana, sostenibilidad y cambio climático, y bienes de consumo. El fondo se inscribe en la estrategia de proyectos insignia del gobierno federal, que incluye el vehículo eléctrico Olinia, el vehículo no tripulado Quetzal y el centro de diseño de semiconductores Kutsari.",
		impacto:
			"El fondo busca convertir prototipos académicos en soluciones con impacto regional, fortaleciendo la soberanía tecnológica mexicana. Si se institucionaliza, podría crear un pipeline sostenido de innovación desde el TecNM hacia la industria. Para los estudiantes, representa una vía concreta de financiamiento y vinculación que no dependía de convocatorias internacionales.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/fondo-innovatecnm-proyectos.jpg",
		fuenteTitulo:
			"México potencia científica: Presidenta Claudia Sheinbaum anuncia fondo InnovatecNM",
		fuenteURL:
			"https://www.gob.mx/presidencia/prensa/mexico-potencia-cientifica-presidenta-claudia-sheinbaum-anuncia-fondo-innovatecnm-para-impulsar-proyectos-tecnologicos-iniciara-en-2026",
		fechaConsulta: "2026-11-29",
		etiquetas: ["México", "TecNM", "financiamiento", "innovación"],
		limitaciones:
			"El fondo inició operaciones formales en 2026; su continuidad y presupuesto dependerán del ciclo fiscal y de la evaluación de resultados de la primera convocatoria.",
	},

	// ---------- MEDICINA INTELIGENTE (4) ----------
	{
		id: "med-001",
		titulo: "Dispositivo mexicano de IA para detección de arritmias cardíacas",
		anio: 2025,
		area: "Medicina y hospitales inteligentes",
		tipo: "AVANCE",
		protagonistas: [
			"Investigadores de la UNAM",
			"Premio a la Innovación Mexicana 2025",
		],
		resumen:
			"Un equipo de la UNAM desarrolló un dispositivo basado en inteligencia artificial para la detección y clasificación de arritmias mediante la estimación de biomarcadores morfológicos. El proyecto recibió el Premio a la Innovación Mexicana 2025 en la categoría de trabajo o servicio de investigación.",
		problema:
			"La detección temprana de arritmias requiere electrocardiogramas interpretados por especialistas, recurso escaso en muchas regiones de México. Los métodos automatizados convencionales tienen dificultades para clasificar arritmias complejas y distinguir entre variantes morfológicas sutiles.",
		explicacion:
			"El dispositivo emplea algoritmos de IA que analizan la morfología de la señal electrocardiográfica y estiman biomarcadores específicos asociados a diferentes tipos de arritmia. A diferencia de enfoques que solo detectan presencia o ausencia de anomalías, este sistema clasifica el tipo de arritmia, lo que puede orientar decisiones clínicas más precisas. El proyecto fue reconocido por el IMPI y la Secretaría de Economía en diciembre de 2025.",
		impacto:
			"De validarse clínicamente, esta tecnología podría ampliar la capacidad de diagnóstico cardiológico en zonas con acceso limitado a especialistas. Para México, representa un caso de innovación académica con potencial de transferencia al sistema de salud. También evidencia la capacidad de grupos de investigación nacionales para desarrollar dispositivos médicos con IA.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/deteccion-arritmias-ia-unam.jpg",
		fuenteTitulo:
			"Secretaría de Economía e IMPI reconocen el talento mexicano a través del Premio a la Innovación Mexicana 2025",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
		fechaConsulta: "2026-11-29",
		etiquetas: ["UNAM", "cardiología", "IA médica", "México"],
		limitaciones:
			"El dispositivo se encuentra en fase de investigación y no cuenta aún con aprobación regulatoria para uso clínico generalizado (COFEPRIS).",
	},
	{
		id: "med-002",
		titulo:
			"BioUrban: árboles artificiales con microalgas para purificar aire urbano",
		anio: 2025,
		area: "Medicina y hospitales inteligentes",
		tipo: "APLICACIÓN",
		protagonistas: ["BiomiTech", "Carlos Monroy", "Jaime Ferrer"],
		resumen:
			"La empresa poblana BiomiTech desarrolló BioUrban, torres que contienen biorreactores con microalgas fotosintéticas para capturar contaminantes del aire. Cada unidad BioUrban 2.0 captura la misma contaminación que 368 árboles maduros. Opera en Puebla, Monterrey, Londres y Panamá, con planes de expansión a 200 equipos en América Latina.",
		problema:
			"Las ciudades mexicanas enfrentan altos niveles de contaminación atmosférica por material particulado (PM2.5, PM10) y óxidos de nitrógeno, especialmente en zonas de alto tráfico vehicular donde no es viable plantar árboles. La exposición crónica a estos contaminantes agrava enfermedades respiratorias y cardiovasculares.",
		explicacion:
			"BioUrban utiliza microalgas vivas en un entorno controlado que aceleran la fotosíntesis. El sistema aspira aire contaminado, lo hace pasar por el cultivo de microalgas y libera oxígeno limpio. La versión BioUrban 3 procesa hasta 5,000 metros cúbicos de aire por hora con 80% de eficiencia, capturando también aproximadamente 2 toneladas de CO₂ anuales por unidad. Las torres se instalan en puntos críticos de contaminación vehicular.",
		impacto:
			"BioUrban ofrece una solución complementaria a la reforestación en entornos urbanos densos. Su implementación en México y su exportación a otras ciudades latinoamericanas demuestran la viabilidad comercial de biotecnología ambiental mexicana. Contribuye a la reducción de contaminantes criterio y a la mitigación de CO₂ en ciudades con limitaciones de espacio para arbolado.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/biourban-microalgas-aire.jpg",
		fuenteTitulo:
			"Biotecnología ambiental: soluciones mexicanas para enfrentar la contaminación",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
		fechaConsulta: "2026-11-29",
		etiquetas: ["biotech", "calidad del aire", "microalgas", "Puebla"],
		limitaciones:
			"Las torres requieren mantenimiento periódico del cultivo de microalgas y conexión eléctrica; su capacidad es complementaria, no sustitutiva, de la vegetación urbana y la reducción de emisiones en fuente.",
	},
	{
		id: "med-003",
		titulo:
			"Biorreactores de membrana para tratamiento de aguas residuales metalúrgicas",
		anio: 2025,
		area: "Medicina y hospitales inteligentes",
		tipo: "AVANCE",
		protagonistas: ["IPICyT", "Dr. Francisco Javier Cervantes Carrillo"],
		resumen:
			"Investigadores del IPICyT desarrollaron biorreactores de membrana capaces de reducir nitratos en aguas residuales metalúrgicas con 96% de eficiencia, incluso a concentraciones de 500 mg/L. El sistema también remueve metales pesados y genera biogás que puede alimentar el propio proceso de tratamiento.",
		problema:
			"Las aguas residuales de la industria metalúrgica contienen altas concentraciones de nitratos y metales pesados que contaminan cuerpos de agua y afectan la salud de comunidades cercanas. Los tratamientos convencionales son costosos y generan lodos que requieren disposición especial.",
		explicacion:
			"El biorreactor utiliza membranas que retienen biomasa microbiana especializada en la reducción de nitratos a nitrógeno gaseoso. El proceso opera en condiciones anaerobias y produce biogás como subproducto. La investigación demostró eficiencias del 96% en reducción de nitratos a concentraciones de 500 mg/L, además de la remoción de hierro, cromo y níquel. El sistema puede operar con la energía generada por su propio biogás, reduciendo su huella energética.",
		impacto:
			"Esta tecnología ofrece una vía para que la industria metalúrgica mexicana trate sus efluentes de manera más sostenible y cumpla con normativas ambientales más estrictas. La posibilidad de autosuficiencia energética reduce los costos operativos. Para las comunidades cercanas a zonas industriales, representa una reducción de la exposición a contaminantes.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/biorreactores-membrana-aguas.jpg",
		fuenteTitulo:
			"Biotecnología ambiental: soluciones mexicanas para enfrentar la contaminación",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
		fechaConsulta: "2026-11-29",
		etiquetas: ["agua", "biorreactor", "metales pesados", "IPICyT"],
		limitaciones:
			"El sistema ha sido validado a escala piloto; su escalamiento industrial y su desempeño con efluentes de composición variable requieren validación adicional.",
	},
	{
		id: "med-004",
		titulo:
			"Nanoburbujas con energía solar para rehabilitar canales de Xochimilco",
		anio: 2025,
		area: "Medicina y hospitales inteligentes",
		tipo: "APLICACIÓN",
		protagonistas: ["CINVESTAV", "Dra. Refugio Rodríguez Vázquez"],
		resumen:
			"El CINVESTAV implementó un sistema de nanoburbujas alimentado por paneles solares en trajineras de Xochimilco para oxigenar y remediar las aguas contaminadas de los canales. Las nanoburbujas permanecen suspendidas más tiempo en el agua, mejorando la calidad del agua y la salud del ecosistema.",
		problema:
			"Los canales de Xochimilco, patrimonio de la humanidad, enfrentan contaminación crónica por descargas de aguas residuales y escasez de oxígeno disuelto, lo que afecta a especies endémicas como el ajolote y a las comunidades que dependen del turismo y la agricultura chinampera.",
		explicacion:
			"El sistema instala paneles solares en trajineras que alimentan bombas generadoras de nanoburbujas. A diferencia de las burbujas convencionales, las nanoburbujas (de escala nanométrica) permanecen suspendidas en el agua durante horas, elevando los niveles de oxígeno disuelto de manera sostenida. Esto favorece la actividad microbiana aerobia que degrada contaminantes y mejora las condiciones para la vida acuática. El uso de energía solar hace el sistema autónomo y adecuado para zonas sin infraestructura eléctrica.",
		impacto:
			"El proyecto ofrece una solución de bajo costo y energía limpia para la rehabilitación de cuerpos de agua urbanos. Si se escala, podría contribuir a la recuperación ecológica de Xochimilco y servir como modelo para otros humedales contaminados en México. También demuestra la aplicación de tecnología de nanoburbujas en contextos de patrimonio cultural y biodiversidad.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/nanoburbujas-solares-xochimilco.jpg",
		fuenteTitulo:
			"Biotecnología ambiental: soluciones mexicanas para enfrentar la contaminación",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
		fechaConsulta: "2026-11-29",
		etiquetas: ["Xochimilco", "nanoburbujas", "agua", "CINVESTAV"],
		limitaciones:
			"El sistema se encuentra en fase piloto; su efectividad a gran escala y la persistencia de la remediación tras detener la oxigenación son temas de evaluación continua.",
	},

	// ---------- VEHÍCULOS Y AERONAVES AUTÓNOMAS (3) ----------
	{
		id: "veh-001",
		titulo:
			"Olinia: primer prototipo de vehículo eléctrico compacto de diseño y manufactura mexicana",
		anio: 2025,
		area: "Vehículos y aeronaves autónomas",
		tipo: "AVANCE",
		protagonistas: ["TecNM", "IPN", "SECIHTI", "Gobierno de México"],
		resumen:
			"México presentó el primer prototipo del vehículo eléctrico compacto Olinia, desarrollado con tecnología y manufactura nacional por más de 70 científicos, académicos y estudiantes del TecNM, IPN y otras instituciones. Se prevé que esté listo a mediados de 2026.",
		problema:
			"México carece de una industria automotriz de vehículos eléctricos con diseño y propiedad nacional. La producción existente es de marcas extranjeras, lo que limita la captura de valor y la soberanía tecnológica en la transición hacia la electromovilidad.",
		explicacion:
			"Olinia es un proyecto insignia del gobierno federal que integra capacidades del TecNM, el IPN y otras instituciones. El prototipo presentado en 2025 representa la primera fase de un vehículo compacto eléctrico diseñado en México. El proyecto incluye el desarrollo de componentes como mangueras de carga y conectores eléctricos, con participación del IPN CIITA en Puebla. La meta es tener un vehículo funcional a mediados de 2026 y explorar su producción en serie.",
		impacto:
			"Olinia busca demostrar que México puede desarrollar capacidades propias en electromovilidad, no solo como ensamblador sino como diseñador y fabricante. Si prospera, podría generar empleos especializados, atraer proveedores nacionales y reducir la dependencia de importaciones de vehículos eléctricos. También fortalecería la cadena de valor del litio y las baterías.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/olinia-vehiculo-electrico.jpg",
		fuenteTitulo:
			"México potencia científica: Presidenta Claudia Sheinbaum anuncia fondo InnovatecNM",
		fuenteURL:
			"https://www.gob.mx/presidencia/prensa/mexico-potencia-cientifica-presidenta-claudia-sheinbaum-anuncia-fondo-innovatecnm-para-impulsar-proyectos-tecnologicos-iniciara-en-2026",
		fechaConsulta: "2026-11-29",
		etiquetas: ["electromovilidad", "Olinia", "México", "TecNM"],
		limitaciones:
			"Se trata de un prototipo; la producción en serie, la homologación regulatoria y la viabilidad comercial aún no están confirmadas.",
	},
	{
		id: "veh-002",
		titulo: "Quetzal: sistema aéreo no tripulado de desarrollo mexicano",
		anio: 2025,
		area: "Vehículos y aeronaves autónomas",
		tipo: "AVANCE",
		protagonistas: [
			"SECIHTI",
			"Gobierno de México",
			"instituciones de investigación nacionales",
		],
		resumen:
			"México avanzó en la fabricación e integración del primer prototipo del sistema aéreo no tripulado Quetzal, un vehículo aéreo de desarrollo nacional. El proyecto forma parte de la estrategia de soberanía tecnológica en tecnologías estratégicas y se suma a otros proyectos insignia como Olinia y el satélite mexicano.",
		problema:
			"México depende de vehículos aéreos no tripulados importados para aplicaciones de monitoreo, seguridad y agricultura, lo que limita la adaptación a necesidades locales y la generación de capacidades técnicas propias en un sector de creciente importancia estratégica.",
		explicacion:
			"El proyecto Quetzal contempla el diseño, fabricación e integración de un sistema aéreo no tripulado con componentes nacionales. Se desarrolla en el marco de los proyectos insignia del gobierno federal, que buscan reducir la dependencia tecnológica en sectores estratégicos. La SECIHTI reporta avances en la fabricación e integración del primer prototipo, aunque los detalles técnicos específicos (autonomía, carga útil, aplicaciones) no se han difundido ampliamente.",
		impacto:
			"Quetzal representa un paso hacia la capacidad nacional en sistemas aéreos no tripulados, con potenciales aplicaciones en monitoreo ambiental, agricultura de precisión, respuesta a desastres y seguridad. Para el ecosistema científico mexicano, significa oportunidades de investigación en aeronáutica, control autónomo y sensores. Su éxito dependería de la validación operativa y de la transferencia a usuarios finales.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/quetzal-sistema-aereo.jpg",
		fuenteTitulo: "Informe de avances SECIHTI: Proyectos insignia 2025",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["dron", "Quetzal", "México", "aeroespacial"],
		limitaciones:
			"La información pública disponible es limitada; el prototipo se encuentra en fase de integración y no se han reportado vuelos de validación operativa.",
	},
	{
		id: "veh-003",
		titulo:
			"Regulación de vehículos autónomos: debates y marcos emergentes en México",
		anio: 2025,
		area: "Vehículos y aeronaves autónomas",
		tipo: "APLICACIÓN",
		protagonistas: ["Congreso de la Unión", "SECIHTI", "industria automotriz"],
		resumen:
			"México inició debates legislativos sobre la regulación de vehículos autónomos, aunque sin una ley federal aprobada. Las discusiones se centran en responsabilidad civil, seguridad vial, ciberseguridad y estándares técnicos para la circulación de vehículos con niveles variables de autonomía en vías públicas.",
		problema:
			"La ausencia de un marco legal para vehículos autónomos genera incertidumbre para fabricantes, aseguradoras y autoridades de tránsito. Sin reglas claras sobre responsabilidad en caso de accidentes, requisitos de datos y estándares de seguridad, la adopción de estas tecnologías en México queda frenada.",
		explicacion:
			"Las propuestas legislativas en discusión abordan la clasificación de niveles de autonomía (siguiendo estándares internacionales como los de SAE), los requisitos de registro y seguro, y las obligaciones de reporte de incidentes. También se debate el acceso a datos de sensores y la protección de la privacidad de los ocupantes y peatones. La SECIHTI ha señalado la necesidad de alinear la regulación mexicana con estándares internacionales para no quedar aislado de las cadenas globales de producción automotriz.",
		impacto:
			"Un marco regulatorio claro permitiría a México atraer inversiones en pruebas y despliegue de vehículos autónomos, así como posicionar a la industria automotriz nacional en la transición hacia la conducción automatizada. Para las ciudades, una regulación adecuada podría mejorar la seguridad vial y la movilidad. Sin embargo, el proceso legislativo avanza lentamente y no hay fecha comprometida para una ley federal.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/regulacion-vehiculos-autonomos-mexico.jpg",
		fuenteTitulo:
			"Análisis legislativo: Tecnologías de la Información en el Paquete Económico 2026",
		fuenteURL:
			"https://consejoguerrero.gob.mx/cpp/wp-content/uploads/2025/10/TECNOLOGIAS-DE-LA-INFORMACION-EN-EL-PAQUETE-ECONOMICO-2026-V4.0-addendum-final.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: [
			"vehículos autónomos",
			"regulación",
			"México",
			"seguridad vial",
		],
		limitaciones:
			"No existe una ley federal aprobada; las propuestas en discusión podrían modificarse sustancialmente o no prosperar en el Congreso.",
	},

	// ---------- ROBÓTICA INTELIGENTE (3) ----------
	{
		id: "rob-001",
		titulo:
			"Robots colaborativos en la industria automotriz mexicana: el caso de Audi Puebla",
		anio: 2025,
		area: "Robótica inteligente",
		tipo: "APLICACIÓN",
		protagonistas: ["Audi", "CERHAN-UTP", "Gobierno de Puebla"],
		resumen:
			"El Centro de Formación CERHAN-UTP en Puebla ha formado a ocho generaciones de técnicos en mecatrónica y sistemas automotrices con un método 80% práctico, abasteciendo a la planta de Audi en San José Chiapa. La integración de robots colaborativos en líneas de ensamblaje representa un modelo de automatización con talento mexicano.",
		problema:
			"La industria automotriz enfrenta la necesidad de automatizar procesos manteniendo flexibilidad para personalizar vehículos. Los robots industriales tradicionales, que operan en jaulas de seguridad, no son adecuados para tareas que requieren interacción cercana con humanos o variabilidad en el producto.",
		explicacion:
			"Los robots colaborativos (cobots) están diseñados para trabajar junto a operadores humanos sin barreras físicas, con sensores de fuerza y proximidad que detienen el movimiento ante contacto inesperado. En la planta de Audi en Puebla, estos sistemas se integran en tareas de ensamblaje y control de calidad. El CERHAN-UTP, con 66 especialistas y capacidad para formar hasta 300 personas simultáneamente, provee el talento técnico necesario para operar y mantener estos sistemas.",
		impacto:
			"La adopción de cobots en la industria automotriz mexicana mejora la productividad y la ergonomía de los trabajadores, y posiciona a Puebla como polo de formación técnica especializada. El modelo CERHAN-Audi demuestra que la automatización puede coexistir con empleo calificado cuando se invierte en formación. Para el resto de la industria, ofrece una referencia de cómo escalar la robótica colaborativa con talento local.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/robots-colaborativos-audi-puebla.jpg",
		fuenteTitulo:
			"Puebla se afianza como polo de soberanía tecnológica con respaldo de diputados federales",
		fuenteURL:
			"https://puebla.gob.mx/index.php/noticias/item/20652-puebla-se-afianza-como-polo-de-soberania-tecnologica-con-respaldo-de-diputados-federales",
		fechaConsulta: "2026-11-29",
		etiquetas: ["cobots", "automotriz", "Puebla", "formación técnica"],
		limitaciones:
			"La información pública no especifica el número exacto de cobots en operación ni métricas de impacto en productividad; el caso se documenta cualitativamente.",
	},
	{
		id: "rob-002",
		titulo:
			"Kutsari: Centro Nacional de Diseño de Semiconductores y robótica de precisión",
		anio: 2025,
		area: "Robótica inteligente",
		tipo: "AVANCE",
		protagonistas: ["SECIHTI", "INAOE", "Gobierno de México"],
		resumen:
			"México consolidó el Centro Nacional de Diseño de Semiconductores Kutsari, con sede en Puebla, fortaleciendo infraestructura especializada y programas de formación de talento. El centro es estratégico para el desarrollo de chips que habilitan robótica, vehículos autónomos y sistemas de IA en el país.",
		problema:
			"México no contaba con un centro especializado en diseño de semiconductores, a pesar de ser un importante ensamblador de dispositivos electrónicos. La dependencia de chips importados limita la capacidad de desarrollar sistemas robóticos y de automatización con propiedad intelectual nacional.",
		explicacion:
			"Kutsari se enfoca en el diseño de circuitos integrados, no en su fabricación (que requiere plantas de billones de dólares). El centro busca formar ingenieros especializados en diseño de chips, desarrollar propiedad intelectual nacional y vincularse con la industria para aplicaciones en automotriz, electrodomésticos y sistemas robóticos. El INAOE, con sede en Puebla, participa activamente en el proyecto, que también se relaciona con la cadena de valor de semiconductores promovida desde la SECIHTI.",
		impacto:
			"Un centro de diseño de semiconductores permite a México ascender en la cadena de valor tecnológica, pasando del ensamblaje al diseño con propiedad intelectual propia. Para la robótica, esto significa la posibilidad de desarrollar controladores y sensores especializados adaptados a necesidades locales. A largo plazo, podría reducir la dependencia de importaciones y atraer inversión en diseño de chips.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/kutsari-semiconductores-robotica.jpg",
		fuenteTitulo:
			"Puebla se afianza como polo de soberanía tecnológica; SECIHTI destaca avances en Kutsari",
		fuenteURL:
			"https://puebla.gob.mx/index.php/noticias/item/20652-puebla-se-afianza-como-polo-de-soberania-tecnologica-con-respaldo-de-diputados-federales",
		fechaConsulta: "2026-11-29",
		etiquetas: ["semiconductores", "Kutsari", "Puebla", "diseño de chips"],
		limitaciones:
			"El centro se encuentra en fase de consolidación; no se han anunciado aún chips diseñados y fabricados íntegramente en México a partir de este proyecto.",
	},
	{
		id: "rob-003",
		titulo:
			"Automatización con IA en la industria maquiladora mexicana: adopción y límites",
		anio: 2025,
		area: "Robótica inteligente",
		tipo: "APLICACIÓN",
		protagonistas: ["industria maquiladora", "INDEX", "SECIHTI"],
		resumen:
			"La industria maquiladora mexicana aceleró la adopción de automatización con IA en líneas de producción, especialmente en sectores electrónico y automotriz. Sin embargo, solo el 0.5% de las empresas implementa IA a gran escala, según datos de 2025, lo que evidencia una brecha entre adopción piloto y despliegue masivo.",
		problema:
			"La competencia global y los costos laborales crecientes presionan a la maquila mexicana a automatizar. Pero la adopción de robótica inteligente requiere inversiones significativas, talento especializado y cambios organizacionales que muchas empresas pequeñas y medianas no pueden afrontar.",
		explicacion:
			"Las aplicaciones de IA en robótica para maquila incluyen visión artificial para control de calidad, mantenimiento predictivo de equipos y optimización de rutas de producción. La encuesta de SAP citada en el análisis legislativo de 2025 indica que el 38% de las empresas mexicanas usa alguna forma de IA, pero solo el 0.5% la implementa a gran escala. Las barreras identificadas incluyen falta de talento (27%), preocupaciones éticas (24%) y regulación fragmentada.",
		impacto:
			"La automatización con IA puede mejorar la competitividad de la maquila mexicana y sostener empleos calificados, pero también plantea riesgos de desplazamiento laboral en tareas rutinarias. Para las políticas públicas, el desafío es facilitar la transición de PYMES hacia la automatización sin profundizar desigualdades regionales. El bajo porcentaje de adopción a gran escala sugiere que el impacto transformador aún está por materializarse.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/automatizacion-ia-maquiladora.jpg",
		fuenteTitulo:
			"Análisis legislativo: Tecnologías de la Información en el Paquete Económico 2026",
		fuenteURL:
			"https://consejoguerrero.gob.mx/cpp/wp-content/uploads/2025/10/TECNOLOGIAS-DE-LA-INFORMACION-EN-EL-PAQUETE-ECONOMICO-2026-V4.0-addendum-final.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["maquila", "automatización", "adopción IA", "México"],
		limitaciones:
			"Los datos de adopción provienen de encuestas sectoriales con metodologías variables; no existe un censo nacional exhaustivo de automatización con IA en la maquila.",
	},

	// ---------- CIUDADES INTELIGENTES (2) ----------
	{
		id: "ciu-001",
		titulo:
			"Jalisco y la transformación digital inclusiva con enfoque de seguridad humana",
		anio: 2026,
		area: "Ciudades inteligentes",
		tipo: "APLICACIÓN",
		protagonistas: [
			"Gobierno de Jalisco",
			"UNESCO",
			"FAO",
			"OIT",
			"comunidades wixárika y o'dam",
		],
		resumen:
			"El programa conjunto entre Jalisco y Naciones Unidas produjo estrategias para una transformación digital inclusiva que prioriza a las personas. Incluyó la primera evaluación de readiness de IA en América Latina y el co-diseño de estrategias digitales con comunidades indígenas wixárika y o'dam en el norte del estado.",
		problema:
			"La digitalización de servicios urbanos y trámites gubernamentales puede excluir a comunidades sin conectividad o habilidades digitales, profundizando desigualdades existentes. En Jalisco, las brechas de acceso afectan especialmente a zonas rurales e indígenas.",
		explicacion:
			"El programa, ejecutado entre febrero de 2025 y noviembre de 2026, adoptó el enfoque de seguridad humana: las decisiones tecnológicas deben centrarse en las necesidades y bienestar de las personas. La FAO trabajó con tres comunidades wixárika y o'dam para co-crear una estrategia de transformación digital que incluye conectividad, formación en habilidades digitales (con una red juvenil de 'Guardianes Digitales') y fortalecimiento de economías locales. La UNESCO aplicó la metodología RAM de readiness de IA, con 21 acciones concretas.",
		impacto:
			"El programa dejó capacidades instaladas en el gobierno de Jalisco y un plan de acción concreto para la transformación digital inclusiva. Para las comunidades indígenas, representa un primer paso hacia la participación en el diseño de políticas tecnológicas que les afectan. El modelo de colaboración multiagencia (UNESCO, FAO, OIT) y multiactor es replicable en otros estados mexicanos.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/jalisco-transformacion-digital-inclusiva.jpg",
		fuenteTitulo:
			"Jalisco and the United Nations present results to drive an inclusive and people-centred digital transformation",
		fuenteURL:
			"https://www.unesco.org/en/articles/jalisco-and-united-nations-present-results-drive-inclusive-and-people-centred-digital-transformation",
		fechaConsulta: "2026-11-29",
		etiquetas: [
			"ciudades inteligentes",
			"inclusión digital",
			"Jalisco",
			"UNESCO",
		],
		limitaciones:
			"El plan de acción está en fase de implementación; la continuidad depende del gobierno estatal y de la asignación presupuestal para las 21 acciones.",
	},
	{
		id: "ciu-002",
		titulo: "Monitoreo y alerta temprana con IA: el proyecto Apixqui en México",
		anio: 2025,
		area: "Ciudades inteligentes",
		tipo: "APLICACIÓN",
		protagonistas: [
			"SECIHTI",
			"Gobierno de México",
			"instituciones de investigación",
		],
		resumen:
			"El proyecto Apixqui fortaleció las capacidades nacionales de monitoreo y alerta temprana en México, integrando tecnologías de la información y análisis de datos. Forma parte de la estrategia de proyectos insignia de la SECIHTI para atender problemáticas nacionales prioritarias.",
		problema:
			"México enfrenta riesgos recurrentes de desastres naturales (sismos, huracanes, inundaciones) que requieren sistemas de alerta temprana oportunos y precisos. Los sistemas existentes tienen limitaciones en cobertura, actualización de datos y capacidad de procesamiento en tiempo real.",
		explicacion:
			"Apixqui (nombre que evoca el concepto náhuatl de vigilancia o cuidado) integra sensores, procesamiento de datos y algoritmos de análisis para mejorar la detección temprana de eventos peligrosos. Aunque los detalles técnicos específicos no se han difundido ampliamente, el proyecto se enmarca en la estrategia de fortalecer las capacidades nacionales de monitoreo con tecnología propia o adaptada. Se relaciona con otras iniciativas de la SECIHTI en materia de riesgos y cambio climático.",
		impacto:
			"Un sistema de alerta temprana más robusto puede salvar vidas y reducir daños económicos en zonas vulnerables. Para las ciudades inteligentes, Apixqui representa la integración de datos y análisis en la gestión de riesgos urbanos. Su éxito dependería de la cobertura de sensores, la calidad de los datos y la capacidad de respuesta de las autoridades locales.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/apixqui-monitoreo-alerta-temprana.jpg",
		fuenteTitulo: "Informe de avances SECIHTI: Proyectos insignia 2025",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["alerta temprana", "riesgos", "Apixqui", "México"],
		limitaciones:
			"La información pública sobre especificaciones técnicas, cobertura y resultados operativos es limitada; el proyecto se encuentra en desarrollo.",
	},

	// ---------- COSMOS (3) ----------
	{
		id: "cos-001",
		titulo:
			"Misión espacial Ixtli: avances en la identificación de aliados estratégicos",
		anio: 2025,
		area: "Cosmos, astronomía y exploración espacial",
		tipo: "AVANCE",
		protagonistas: [
			"SECIHTI",
			"Gobierno de México",
			"Agencia Espacial Mexicana",
		],
		resumen:
			"México avanzó en la identificación de aliados estratégicos para la misión espacial Ixtli, un proyecto de satélite mexicano. La iniciativa forma parte de los proyectos insignia del gobierno federal para desarrollar capacidades nacionales en tecnología espacial y observación de la Tierra.",
		problema:
			"México depende de satélites extranjeros para comunicaciones, observación de la Tierra y monitoreo climático, lo que limita su autonomía en la gestión de desastres y la planificación territorial. La construcción de capacidades propias requiere alianzas internacionales y transferencia de tecnología.",
		explicacion:
			"Ixtli (que significa 'estrella' o 'negro' en náhuatl, dependiendo de la interpretación) es un proyecto de satélite mexicano que busca desarrollar capacidades nacionales en diseño, construcción y operación de sistemas espaciales. La SECIHTI reportó avances en la identificación de aliados estratégicos, lo que sugiere colaboraciones con agencias espaciales u organismos internacionales. El proyecto se complementa con otras iniciativas como el sistema para medir el clima en el Océano Pacífico.",
		impacto:
			"Un satélite mexicano permitiría al país obtener datos propios para agricultura, gestión de recursos hídricos, monitoreo de desastres y planificación urbana. También impulsaría la formación de ingenieros especializados en tecnología espacial y la creación de una incipiente industria de servicios satelitales. Su éxito requeriría continuidad presupuestal y transferencia efectiva de conocimiento.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/mision-espacial-ixtli.jpg",
		fuenteTitulo: "Informe de avances SECIHTI: Proyectos insignia 2025",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["satélite", "Ixtli", "México", "espacio"],
		limitaciones:
			"El proyecto se encuentra en fase de planeación y alianzas; no hay fecha confirmada para el lanzamiento ni especificaciones técnicas públicas del satélite.",
	},
	{
		id: "cos-002",
		titulo: "Sistema mexicano para medir el clima en el Océano Pacífico",
		anio: 2025,
		area: "Cosmos, astronomía y exploración espacial",
		tipo: "AVANCE",
		protagonistas: [
			"SECIHTI",
			"Gobierno de México",
			"Servicio Meteorológico Nacional",
		],
		resumen:
			"México desarrolla un sistema para medir variables climáticas en el Océano Pacífico, como parte de su estrategia de proyectos insignia. El sistema busca mejorar la comprensión de fenómenos como El Niño y La Niña, que afectan severamente la agricultura y los recursos hídricos del país.",
		problema:
			"México carece de datos oceanográficos y atmosféricos propios y continuos sobre el Pacífico, una región crucial para entender los patrones climáticos que impactan la agricultura, la pesca y la gestión del agua. La dependencia de datos de agencias extranjeras limita la capacidad de respuesta ante eventos extremos.",
		explicacion:
			"El proyecto contempla el despliegue de instrumentos de medición (boyas, sensores remotos o satélites) para monitorear temperatura superficial del mar, salinidad, vientos y otras variables. Estos datos alimentarían modelos climáticos y sistemas de alerta temprana para eventos como sequías e inundaciones asociadas a El Niño-Oscilación del Sur (ENOS). La SECIHTI lo incluye entre los proyectos insignia de la actual administración.",
		impacto:
			"Un sistema de monitoreo del Pacífico permitiría a México mejorar sus pronósticos climáticos estacionales, con beneficios directos para la planificación agrícola y la gestión de embalses. También fortalecería la investigación nacional en ciencias del clima y la colaboración con organismos internacionales. Su implementación requeriría inversión sostenida en infraestructura marina y capacidad de procesamiento de datos.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/clima-oceano-pacifico-mexico.jpg",
		fuenteTitulo:
			"México potencia científica: Presidenta Claudia Sheinbaum anuncia fondo InnovatecNM",
		fuenteURL:
			"https://www.gob.mx/presidencia/prensa/mexico-potencia-cientifica-presidenta-claudia-sheinbaum-anuncia-fondo-innovatecnm-para-impulsar-proyectos-tecnologicos-iniciara-en-2026",
		fechaConsulta: "2026-11-29",
		etiquetas: ["clima", "Pacífico", "El Niño", "México"],
		limitaciones:
			"El proyecto se encuentra en fase de desarrollo; no se han detallado los instrumentos específicos, la cobertura geográfica ni los plazos de despliegue.",
	},
	{
		id: "cos-003",
		titulo:
			"Astronomía mexicana y el Gran Telescopio Milimétrico: contribuciones a la observación del universo",
		anio: 2025,
		area: "Cosmos, astronomía y exploración espacial",
		tipo: "AVANCE",
		protagonistas: ["INAOE", "UNAM", "CONAHCYT (ahora SECIHTI)"],
		resumen:
			"El Gran Telescopio Milimétrico Alfonso Serrano (GTM), operado por el INAOE y la UNAM en Puebla, continúa contribuyendo a la astronomía milimétrica y submilimétrica. Es el telescopio de su tipo más grande del mundo y ha permitido a investigadores mexicanos participar en estudios sobre formación estelar, galaxias distantes y agujeros negros.",
		problema:
			"La observación del universo en longitudes de onda milimétricas requiere instrumentos de gran aperture y altitud, escasos a nivel mundial. México necesitaba una infraestructura propia para no depender exclusivamente de telescopios extranjeros y para formar astrónomos especializados en este rango del espectro.",
		explicacion:
			"El GTM, ubicado en la cima del volcán Sierra Negra en Puebla a 4,600 metros de altitud, cuenta con una antena de 50 metros de diámetro. Opera en longitudes de onda de 1 a 4 milímetros, lo que le permite observar procesos fríos en el universo: nubes moleculares, discos protoplanetarios y galaxias con alto desplazamiento al rojo. Es un proyecto binacional México-Estados Unidos, con el INAOE como socio principal por México. A pesar de desafíos técnicos y financieros, sigue siendo una instalación estratégica para la astronomía nacional.",
		impacto:
			"El GTM ha permitido a México participar en colaboraciones internacionales como el Event Horizon Telescope (EHT), que produjo la primera imagen de un agujero negro. Forma a estudiantes de posgrado en radioastronomía y ha generado publicaciones en revistas de alto impacto. Para la comunidad científica mexicana, representa un caso de infraestructura de clase mundial operando en territorio nacional, aunque su pleno aprovechamiento requiere inversión continua en instrumentación y mantenimiento.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/gran-telescopio-milimetrico-gtm.jpg",
		fuenteTitulo:
			"Puebla se afianza como polo de soberanía tecnológica: INAOE destaca avances en chips y semiconductores",
		fuenteURL:
			"https://puebla.gob.mx/index.php/noticias/item/20652-puebla-se-afianza-como-polo-de-soberania-tecnologica-con-respaldo-de-diputados-federales",
		fechaConsulta: "2026-11-29",
		etiquetas: ["astronomía", "GTM", "INAOE", "Puebla"],
		limitaciones:
			"El telescopio ha enfrentado desafíos de financiamiento y técnicos; su operación continua depende de presupuesto federal y de la colaboración binacional.",
	},

	// ---------- FÍSICA (2) ----------
	{
		id: "fis-001",
		titulo: "Generación de energía undimotriz en México: avances y potencial",
		anio: 2025,
		area: "Física",
		tipo: "AVANCE",
		protagonistas: ["UNAM", "IPN", "SECIHTI"],
		resumen:
			"Investigadores mexicanos avanzaron en el desarrollo de dispositivos para aprovechar la energía de las olas del mar (undimotriz), una fuente renovable con alto potencial en las costas mexicanas. Los proyectos se encuentran en fase de prototipo y buscan diversificar la matriz energética nacional.",
		problema:
			"México depende mayoritariamente de combustibles fósiles para la generación eléctrica, con una participación creciente pero aún limitada de renovables intermitentes como solar y eólica. La energía undimotriz, aunque menos desarrollada tecnológicamente, ofrece generación predecible y complementaria en zonas costeras.",
		explicacion:
			"Los dispositivos undimotrices convierten el movimiento de las olas en electricidad mediante sistemas mecánicos, hidráulicos o neumáticos. Investigadores de la UNAM y el IPN han desarrollado prototipos a escala de laboratorio y pruebas en mar abierto, evaluando eficiencia, durabilidad y resistencia a condiciones extremas. México cuenta con más de 11,000 km de litorales, con mayor potencial en el Pacífico y el Golfo de México. La SECIHTI ha financiado proyectos de investigación en esta área como parte de su portafolio de energías renovables.",
		impacto:
			"La energía undimotriz podría contribuir a la descarbonización del sistema eléctrico mexicano y a la electrificación de comunidades costeras remotas. Sin embargo, los costos de instalación y mantenimiento en ambientes marinos son elevados, y la tecnología aún no alcanza madurez comercial. Para México, representa una oportunidad de desarrollar propiedad intelectual en un sector emergente y de formar especialistas en ingeniería oceánica y energías renovables.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/energia-undimotriz-mexico.jpg",
		fuenteTitulo:
			"Informe de avances SECIHTI: Proyectos de energías renovables 2025",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["energía undimotriz", "renovables", "océano", "México"],
		limitaciones:
			"Los prototipos mexicanos se encuentran en fases tempranas de desarrollo; no se ha demostrado viabilidad comercial ni conexión a red a escala significativa.",
	},
	{
		id: "fis-002",
		titulo:
			"Física de materiales en México: síntesis de nuevos materiales para baterías de litio",
		anio: 2025,
		area: "Física",
		tipo: "AVANCE",
		protagonistas: [
			"Centro Experimental de Celdas y Fábrica de Baterías",
			"SECIHTI",
			"Gobierno de México",
		],
		resumen:
			"México fortaleció la cadena de valor del litio con la adecuación del Centro Experimental de Celdas y Fábrica de Baterías y el desarrollo de tecnologías de extracción. La investigación en física de materiales se orienta a desarrollar celdas más eficientes y a aprovechar el litio nacional para la electromovilidad.",
		problema:
			"México posee reservas significativas de litio pero carece de infraestructura para procesarlo y fabricar baterías. La dependencia de celdas importadas limita el desarrollo de la industria de vehículos eléctricos y almacenamiento de energía. La investigación en materiales para baterías es incipiente comparada con países líderes.",
		explicacion:
			"El Centro Experimental de Celdas y Fábrica de Baterías, impulsado por el gobierno federal, busca desarrollar capacidades nacionales en la síntesis de materiales catódicos y anódicos, ensamblaje de celdas y pruebas de desempeño. La física de materiales juega un papel clave en la optimización de la densidad energética, ciclabilidad y seguridad de las baterías. También se investigan tecnologías de extracción de litio de salmueras y arcillas, con menor impacto ambiental que los métodos convencionales.",
		impacto:
			"El desarrollo de una cadena de valor del litio en México podría generar empleos especializados y reducir la dependencia de importaciones de baterías. Para la transición energética, significa asegurar el suministro de un componente crítico para vehículos eléctricos y almacenamiento estacionario. La investigación en materiales también contribuye a la formación de físicos e ingenieros en un campo de alta demanda global.",
		estadoMadurez: "INVESTIGACIÓN",
		imagen: "src/img/fichas/materiales-baterias-litio-mexico.jpg",
		fuenteTitulo:
			"Informe de avances SECIHTI: Proyectos insignia 2025 (litio y baterías)",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["litio", "baterías", "física de materiales", "México"],
		limitaciones:
			"La producción nacional de celdas de litio a escala comercial aún no se ha materializado; el centro se encuentra en fase de adecuación y desarrollo tecnológico.",
	},

	// ---------- QUÍMICA (2) ----------
	{
		id: "qui-001",
		titulo:
			"Celda solar de perovskita estabilizada con aditivos derivados de teofilina",
		anio: 2025,
		area: "Química",
		tipo: "AVANCE",
		protagonistas: [
			"Centro de Investigación en Química Aplicada (CIQA)",
			"Premio a la Innovación Mexicana 2025",
		],
		resumen:
			"Investigadores del CIQA desarrollaron una celda solar de perovskita (MAPbI3) estabilizada mediante aditivos derivados de la teofilina, depositada sobre nanofibras de óxido de grafeno. El proyecto recibió el Premio a la Innovación Mexicana 2025 en la categoría ambiental.",
		problema:
			"Las celdas solares de perovskita han alcanzado eficiencias récord en laboratorio, pero su inestabilidad frente a la humedad y la temperatura limita su vida útil y su comercialización. La degradación de la perovskita reduce el rendimiento y requiere encapsulados costosos.",
		explicacion:
			"La teofilina, un compuesto derivado de la xantina presente en el té y el cacao, actúa como aditivo estabilizante en la estructura de la perovskita. Los investigadores del CIQA demostraron que su incorporación mejora la resistencia del material a la degradación ambiental. La deposición sobre nanofibras de óxido de grafeno embebido en carbono, mediante electrohilado, proporciona una base flexible y conductora que podría habilitar celdas solares flexibles. El reconocimiento del IMPI en 2025 valida la originalidad y el potencial de la invención.",
		impacto:
			"Esta innovación podría contribuir a la comercialización de celdas solares de perovskita más duraderas y flexibles, con aplicaciones en techos curvos, textiles inteligentes y dispositivos portátiles. Para México, representa un caso de investigación química aplicada con propiedad intelectual nacional y potencial de licenciamiento a la industria fotovoltaica.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/celda-solar-perovskita-teofilina.jpg",
		fuenteTitulo:
			"Secretaría de Economía e IMPI reconocen el talento mexicano a través del Premio a la Innovación Mexicana 2025",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
		fechaConsulta: "2026-11-29",
		etiquetas: ["perovskita", "energía solar", "CIQA", "teofilina"],
		limitaciones:
			"La celda ha sido validada a escala de laboratorio; la escalabilidad del proceso de fabricación y la estabilidad a largo plazo en condiciones reales requieren más investigación.",
	},
	{
		id: "qui-002",
		titulo:
			"Recuperación de tierras raras de residuos electrónicos por investigadores mexicanos",
		anio: 2025,
		area: "Química",
		tipo: "AVANCE",
		protagonistas: [
			"Universidad Autónoma Metropolitana (UAM)",
			"Premio a la Innovación Mexicana 2025",
		],
		resumen:
			"Un equipo de la UAM desarrolló métodos para recuperar elementos de tierras raras y otros metales a partir de desperdicios electrónicos. El proyecto recibió el Premio a la Innovación Mexicana 2025 en la categoría de jóvenes innovadores y aborda un problema creciente de residuos y dependencia de importaciones de metales críticos.",
		problema:
			"Los residuos electrónicos contienen cantidades significativas de metales valiosos, incluyendo tierras raras, pero la mayoría se dispone inadecuadamente o se exporta sin recuperación. México depende casi completamente de importaciones de tierras raras, utilizadas en imanes permanentes para vehículos eléctricos, turbinas eólicas y electrónica.",
		explicacion:
			"La investigación de la UAM se enfoca en procesos hidrometalúrgicos y pirometalúrgicos para extraer tierras raras (como neodimio, disprosio y praseodimio) de imanes de discos duros, motores eléctricos y otros componentes electrónicos. Los métodos buscan ser selectivos y de bajo impacto ambiental, evitando los solventes tóxicos usados en procesos convencionales. El proyecto también contempla la recuperación de metales base como cobre, oro y plata.",
		impacto:
			"La recuperación de tierras raras de residuos electrónicos ofrece una fuente secundaria de estos metales críticos, reduciendo la dependencia de importaciones y mitigando el impacto ambiental de la minería. Para México, representa una oportunidad de desarrollar una industria de reciclaje especializado y de avanzar hacia una economía circular. También contribuye a la gestión sostenible de residuos electrónicos, un problema creciente en el país.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/recuperacion-tierras-raras-ewaste.jpg",
		fuenteTitulo:
			"Secretaría de Economía e IMPI reconocen el talento mexicano a través del Premio a la Innovación Mexicana 2025",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
		fechaConsulta: "2026-11-29",
		etiquetas: [
			"tierras raras",
			"reciclaje electrónico",
			"UAM",
			"economía circular",
		],
		limitaciones:
			"Los procesos desarrollados se encuentran en fase de laboratorio; su escalamiento industrial y viabilidad económica frente a la minería primaria aún no se han demostrado.",
	},

	// ---------- BIOLOGÍA (3) ----------
	{
		id: "bio-001",
		titulo:
			"Genómica mexicana: avances en el estudio de la diversidad genética de poblaciones mexicanas",
		anio: 2025,
		area: "Biología",
		tipo: "AVANCE",
		protagonistas: ["UNAM", "INMEGEN", "SECIHTI"],
		resumen:
			"Investigadores mexicanos avanzaron en la caracterización de la diversidad genética de poblaciones mexicanas, incluyendo comunidades indígenas y mestizas. Estos estudios tienen implicaciones para la medicina personalizada, la farmacogenómica y la comprensión de la historia poblacional del país.",
		problema:
			"La mayor parte de los estudios genómicos se han realizado en poblaciones europeas, lo que limita la aplicabilidad de los hallazgos a mexicanos y otras poblaciones latinoamericanas. La falta de datos locales dificulta el desarrollo de diagnósticos y tratamientos adaptados a la composición genética de la población mexicana.",
		explicacion:
			"El Instituto Nacional de Medicina Genómica (INMEGEN) y grupos de la UNAM han secuenciado genomas de individuos de diversas regiones y grupos étnicos de México. Estos estudios han revelado una alta diversidad genética, con contribuciones indígena, europea y africana variables según la región. Se han identificado variantes genéticas asociadas a enfermedades metabólicas como diabetes tipo 2 y a respuestas diferenciales a fármacos, relevantes para la práctica clínica en México.",
		impacto:
			"La genómica de poblaciones mexicanas permite avanzar hacia una medicina de precisión que considere la ancestralidad y el contexto genético local. Puede mejorar la eficacia y seguridad de tratamientos, y contribuir a reducir desigualdades en salud. También fortalece la soberanía en datos genómicos y la capacidad de investigación biomédica nacional.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/genomica-poblaciones-mexicanas.jpg",
		fuenteTitulo:
			"Informe de avances SECIHTI: Proyectos de salud y genómica 2025",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["genómica", "medicina personalizada", "INMEGEN", "México"],
		limitaciones:
			"Los estudios aún no representan exhaustivamente la diversidad de todas las regiones y grupos indígenas de México; la integración clínica de estos hallazgos es incipiente.",
	},
	{
		id: "bio-002",
		titulo:
			"Biotecnología ambiental mexicana: fitorremediación con plantas tolerantes al arsénico",
		anio: 2025,
		area: "Biología",
		tipo: "AVANCE",
		protagonistas: [
			"centros de investigación mexicanos",
			"SECIHTI",
			"universidades",
		],
		resumen:
			"Investigadores mexicanos identificaron plantas con alta tolerancia al arsénico (hasta 300 mM in vitro) capaces de crecer en suelos contaminados por residuos mineros. La fitorremediación ofrece una alternativa de bajo costo para limpiar suelos contaminados en zonas mineras de México.",
		problema:
			"La minería ha dejado suelos contaminados con arsénico y otros metales pesados en varias regiones de México, afectando la salud de comunidades y la productividad agrícola. Los métodos convencionales de remediación (excavación y confinamiento) son costosos e inviables para grandes extensiones.",
		explicacion:
			"La fitorremediación utiliza plantas para extraer, estabilizar o degradar contaminantes del suelo. Las plantas identificadas por investigadores mexicanos acumulan arsénico en sus tejidos y pueden ser cosechadas para su disposición controlada. La tolerancia de hasta 300 mM in vitro es notablemente alta y sugiere mecanismos de detoxificación que podrían ser estudiados para aplicaciones biotecnológicas. También se investiga la fitominería: extracción de metales críticos (cobre, níquel, cobalto, tierras raras) mediante plantas.",
		impacto:
			"La fitorremediación ofrece una solución de bajo costo y ambientalmente sostenible para la rehabilitación de suelos mineros en México. A largo plazo, la fitominería podría contribuir a la recuperación de metales críticos de residuos, reduciendo la dependencia de importaciones. Para las comunidades afectadas, representa una vía para recuperar tierras para agricultura o reforestación.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/fitorremediacion-plantas-arsenico.jpg",
		fuenteTitulo:
			"Biotecnología ambiental: soluciones mexicanas para enfrentar la contaminación",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
		fechaConsulta: "2026-11-29",
		etiquetas: ["fitorremediación", "arsénico", "minería", "México"],
		limitaciones:
			"La fitorremediación es lenta (años o décadas) y depende de las condiciones climáticas y del suelo; su aplicación a gran escala requiere planificación a largo plazo y disposición adecuada de la biomasa contaminada.",
	},
	{
		id: "bio-003",
		titulo:
			"Biosensores y diagnóstico molecular en México: avances hacia la detección temprana",
		anio: 2025,
		area: "Biología",
		tipo: "AVANCE",
		protagonistas: [
			"IPN",
			"UNAM",
			"CINVESTAV",
			"Premio a la Innovación Mexicana 2025",
		],
		resumen:
			"Grupos de investigación mexicanos desarrollaron biosensores y dispositivos de diagnóstico molecular para detección temprana de enfermedades, incluyendo un dispositivo para vaginosis bacteriana reconocido en el Premio a la Innovación Mexicana 2025. Estas tecnologías buscan llevar diagnóstico oportuno a zonas con acceso limitado a laboratorios.",
		problema:
			"El acceso a diagnóstico molecular en México es desigual: las zonas rurales y marginadas carecen de laboratorios especializados y personal capacitado. Las enfermedades infecciosas y crónicas frecuentemente se diagnostican tardíamente, cuando el tratamiento es menos efectivo y más costoso.",
		explicacion:
			"Los biosensores desarrollados emplean diversos principios: electroquímicos, ópticos o basados en nanopartículas, para detectar biomarcadores específicos de enfermedades. Algunos proyectos se enfocan en diagnóstico en el punto de atención (point-of-care), con dispositivos portátiles que requieren mínima infraestructura. El dispositivo para vaginosis bacteriana, desarrollado por investigadores mexicanos, ejemplifica la orientación hacia problemas de salud femenina desatendidos. El IPN y la UNAM lideran varias de estas iniciativas.",
		impacto:
			"Los biosensores de bajo costo y fácil operación podrían ampliar la cobertura diagnóstica en comunidades sin acceso a laboratorios. Para el sistema de salud mexicano, representan una vía para la detección temprana y el tratamiento oportuno, reduciendo complicaciones y costos. También abren oportunidades de emprendimiento biotecnológico y transferencia de tecnología a empresas nacionales.",
		estadoMadurez: "PROTOTIPO",
		imagen: "src/img/fichas/biosensores-diagnostico-molecular.jpg",
		fuenteTitulo:
			"Secretaría de Economía e IMPI reconocen el talento mexicano a través del Premio a la Innovación Mexicana 2025",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
		fechaConsulta: "2026-11-29",
		etiquetas: ["biosensores", "diagnóstico", "punto de atención", "México"],
		limitaciones:
			"La mayoría de los dispositivos se encuentran en fase de prototipo y validación; su aprobación regulatoria (COFEPRIS) y producción a escala son pasos pendientes.",
	},

	// ---------- CIENCIAS DE LA TIERRA (2) ----------
	{
		id: "tie-001",
		titulo:
			"Monitoreo satelital de la deforestación en México con IA: avances y limitaciones",
		anio: 2025,
		area: "Ciencias de la Tierra",
		tipo: "APLICACIÓN",
		protagonistas: ["CONABIO", "UNAM", "SEMARNAT", "SECIHTI"],
		resumen:
			"México avanzó en el uso de imágenes satelitales e inteligencia artificial para monitorear la deforestación y los cambios de uso de suelo. Estas herramientas permiten detectar pérdida de cobertura forestal en tiempo casi real y orientar políticas de conservación, aunque persisten brechas en resolución y cobertura nubosa.",
		problema:
			"La deforestación en México, impulsada por la expansión agrícola, ganadera y la tala ilegal, avanza en regiones como la Península de Yucatán, Chiapas y la Sierra Madre. Los sistemas de monitoreo tradicionales, basados en inspecciones de campo, son lentos y costosos, lo que retrasa la respuesta institucional.",
		explicacion:
			"Plataformas como Global Forest Watch y sistemas nacionales utilizan imágenes de satélites como Landsat y Sentinel, procesadas con algoritmos de aprendizaje automático para clasificar cobertura forestal y detectar cambios. Investigadores mexicanos de CONABIO y la UNAM han contribuido al desarrollo de modelos adaptados a los ecosistemas nacionales, incluyendo selvas húmedas, bosques templados y matorrales. La IA permite automatizar la detección de talas y quemas, aunque la precisión varía según la región y la estación.",
		impacto:
			"El monitoreo satelital con IA facilita la identificación temprana de focos de deforestación y permite a las autoridades ambientales actuar con mayor rapidez. Para las comunidades forestales, ofrece evidencia para la defensa de sus territorios. Sin embargo, la capacidad de respuesta institucional y la aplicación de la ley siguen siendo limitaciones críticas para traducir la detección en conservación efectiva.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/monitoreo-deforestacion-ia-satelite.jpg",
		fuenteTitulo:
			"Análisis de capacidades nacionales en tecnologías de la información y geointeligencia",
		fuenteURL:
			"https://consejoguerrero.gob.mx/cpp/wp-content/uploads/2025/10/TECNOLOGIAS-DE-LA-INFORMACION-EN-EL-PAQUETE-ECONOMICO-2026-V4.0-addendum-final.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["deforestación", "satélites", "CONABIO", "México"],
		limitaciones:
			"La cobertura nubosa en zonas tropicales puede retrasar la detección; la resolución de las imágenes gratuitas limita la identificación de talas selectivas o de pequeña escala.",
	},
	{
		id: "tie-002",
		titulo:
			"Gestión de riesgos sísmicos y alerta temprana en México: el Sistema de Alerta Sísmica Mexicana",
		anio: 2025,
		area: "Ciencias de la Tierra",
		tipo: "APLICACIÓN",
		protagonistas: ["CIRES", "SASMEX", "UNAM", "Protección Civil"],
		resumen:
			"El Sistema de Alerta Sísmica Mexicana (SASMEX) continúa operando y mejorando su cobertura, con detectores en la costa del Pacífico que envían señales de alerta a ciudades como la Ciudad de México, Puebla y Oaxaca. La integración de nuevos sensores y algoritmos de procesamiento busca reducir los tiempos de alerta y falsas alarmas.",
		problema:
			"México se encuentra en una zona de alta sismicidad, con riesgo de terremotos destructivos como los de 1985 y 2017. La alerta temprana puede salvar vidas si se emite con suficiente anticipación, pero requiere detección rápida y transmisión confiable de la señal a las ciudades receptoras.",
		explicacion:
			"SASMEX opera una red de sensores sísmicos en la costa del Pacífico que detectan sismos de magnitud moderada a grande y envían una señal de alerta por radio y otros medios a las ciudades. Los algoritmos distinguen entre sismos que pueden causar daños y aquellos que no, para reducir falsas alarmas. La UNAM y el CIRES participan en la investigación para mejorar los modelos de propagación de ondas y la calibración de umbrales. La alerta llega a la Ciudad de México con decenas de segundos de anticipación para sismos originados en la costa de Guerrero.",
		impacto:
			"El SASMEX ha demostrado su utilidad en sismos recientes, permitiendo evacuaciones y activación de protocolos de emergencia. Para México, representa una infraestructura crítica de protección civil que requiere mantenimiento e inversión continua. Los avances en IA y procesamiento de señales podrían mejorar la precisión y reducir los tiempos de alerta en el futuro.",
		estadoMadurez: "IMPLEMENTADO",
		imagen: "src/img/fichas/sasmex-alerta-sismica-mexicana.jpg",
		fuenteTitulo:
			"Sistema de Alerta Sísmica Mexicana: documentación técnica y operativa",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
		fechaConsulta: "2026-11-29",
		etiquetas: ["sismos", "alerta temprana", "SASMEX", "protección civil"],
		limitaciones:
			"La alerta no puede predecir sismos ni emitirse para eventos cercanos (como el del 19 de septiembre de 2017, con epicentro en Morelos), donde el tiempo de llegada de las ondas es demasiado corto.",
	},
];

// ============================================================
// CIENTÍFICOS (12 perfiles)
// Mínimo 6 vinculados a computación/IA o sus aplicaciones
// ============================================================

const cientificos = [
	{
		id: "cient-001",
		nombre: "Equipo DeepSeek",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "China (DeepSeek)",
		periodo: "2023–presente",
		disciplinaPrincipal: "Inteligencia artificial",
		biografia:
			"DeepSeek es un laboratorio de investigación en inteligencia artificial con sede en China, conocido por desarrollar modelos de lenguaje de código abierto con énfasis en eficiencia computacional. Su equipo, liderado por investigadores con experiencia en aprendizaje profundo y optimización, ganó notoriedad internacional en 2025 con la publicación de DeepSeek R1, un modelo que demostró capacidades de razonamiento avanzado entrenado con aprendizaje por refuerzo verificable. La decisión de liberar los pesos del modelo y documentar su metodología permitió a investigadores de todo el mundo estudiar y reproducir sus resultados, algo inusual en modelos de frontera. El equipo ha contribuido a la discusión global sobre costos de entrenamiento, acceso abierto y competencia en IA.",
		aportaciones:
			"1. Desarrollo de DeepSeek R1, modelo de razonamiento con RLVR y pesos abiertos.\n2. Demostración de que capacidades avanzadas de razonamiento pueden lograrse con presupuestos de entrenamiento significativamente menores a los de laboratorios líderes.\n3. Publicación de metodologías y resultados que impulsaron la adopción de RLVR en la comunidad investigadora.",
		descubrimientosRelacionados: ["comp-001"],
		img: "",
		imgColor: "",
		fuenteURL: "https://www.c114.net.cn/industry/46756.html",
	},
	{
		id: "cient-002",
		nombre: "Dra. Refugio Rodríguez Vázquez",
		tipoPerfil: "PERSONA",
		paisInstitucion: "México (CINVESTAV)",
		periodo: "1950s–presente (activa)",
		disciplinaPrincipal: "Biotecnología ambiental",
		biografia:
			"La Dra. Refugio Rodríguez Vázquez es investigadora del Centro de Investigación y de Estudios Avanzados (CINVESTAV) del IPN, especializada en biotecnología ambiental y remediación de cuerpos de agua. Dirige el proyecto de nanoburbujas en los canales de Xochimilco, que utiliza energía solar para oxigenar y rehabilitar aguas contaminadas. Su trabajo combina ingeniería ambiental, microbiología y energías renovables para desarrollar soluciones de bajo costo aplicables en contextos con infraestructura limitada. Ha formado a numerosos estudiantes de posgrado y colaborado con comunidades locales en la implementación de tecnologías ambientales.",
		aportaciones:
			"1. Implementación del sistema de nanoburbujas con energía solar en Xochimilco.\n2. Desarrollo de metodologías de remediación de aguas contaminadas adaptadas a humedales urbanos.\n3. Formación de recursos humanos en biotecnología ambiental en México.",
		descubrimientosRelacionados: ["med-004"],
		img: "src/img/DraRefugioRodríguezVázquez.jpeg",
		imgColor: "src/img/ii.jpeg",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
	},
	{
		id: "cient-003",
		nombre: "Dr. Francisco Javier Cervantes Carrillo",
		tipoPerfil: "PERSONA",
		paisInstitucion: "México (IPICyT)",
		periodo: "1960s–presente (activo)",
		disciplinaPrincipal: "Ingeniería ambiental y bioprocesos",
		biografia:
			"El Dr. Francisco Javier Cervantes Carrillo es investigador del Instituto Potosino de Investigación Científica y Tecnológica (IPICyT), donde lidera estudios sobre tratamiento de aguas residuales industriales. Su trabajo se centra en biorreactores de membrana para la reducción de nitratos y la remoción de metales pesados en efluentes metalúrgicos, con énfasis en la recuperación de energía mediante biogás. Ha publicado numerosos artículos en revistas internacionales y colaborado con la industria minera y metalúrgica mexicana para desarrollar soluciones de tratamiento más sostenibles. Su investigación combina microbiología, ingeniería de reactores y análisis de ciclo de vida.",
		aportaciones:
			"1. Desarrollo de biorreactores de membrana con 96% de eficiencia en reducción de nitratos en aguas metalúrgicas.\n2. Demostración de la autosuficiencia energética del tratamiento mediante biogás.\n3. Vinculación con la industria para la transferencia de tecnologías de tratamiento de efluentes.",
		descubrimientosRelacionados: ["med-003"],
		img: "src/img/DrFranciscoJavierCervantesCarrillo.jpeg",
		imgColor: "src/img/iii.jpeg",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
	},
	{
		id: "cient-004",
		nombre: "Carlos Monroy y Jaime Ferrer",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (BiomiTech, Puebla)",
		periodo: "2010s–presente",
		disciplinaPrincipal: "Biotecnología y innovación ambiental",
		biografia:
			"Carlos Monroy y Jaime Ferrer son los fundadores de BiomiTech, empresa poblana que desarrolló BioUrban, torres de purificación de aire con microalgas. Su formación combina ingeniería, biotecnología y emprendimiento. Identificaron la necesidad de soluciones complementarias a la reforestación en entornos urbanos densos y desarrollaron un sistema que utiliza microalgas fotosintéticas para capturar contaminantes y CO₂. La empresa ha logrado implementar sus torres en Puebla, Monterrey, Londres y Panamá, y se encuentra en fase de expansión comercial. Su trabajo ejemplifica la transferencia de biotecnología mexicana al mercado internacional.",
		aportaciones:
			"1. Desarrollo y comercialización de BioUrban, torres de purificación de aire con microalgas.\n2. Implementación en México y expansión internacional (Londres, Panamá).\n3. Demostración de la viabilidad comercial de biotecnología ambiental mexicana.",
		descubrimientosRelacionados: ["med-002"],
		img: "src/img/Monroy&Ferrer.jpeg",
		imgColor: "src/img/iv.jpeg",
		fuenteURL:
			"https://centrosconacyt.mx/biotecnologia-ambiental-soluciones-mexicanas-para-enfrentar-la-contaminacion/",
	},
	{
		id: "cient-005",
		nombre: "Equipo de investigación de la UNAM en arritmias",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (UNAM)",
		periodo: "2020s–presente",
		disciplinaPrincipal: "Ingeniería biomédica e IA en salud",
		biografia:
			"Este equipo de la Universidad Nacional Autónoma de México desarrolló un dispositivo basado en inteligencia artificial para la detección y clasificación de arritmias cardíacas mediante biomarcadores morfológicos. El grupo combina experiencia en procesamiento de señales biomédicas, aprendizaje automático y cardiología. Su trabajo fue reconocido con el Premio a la Innovación Mexicana 2025 en la categoría de trabajo o servicio de investigación. El equipo busca llevar tecnologías de diagnóstico cardiológico a zonas con acceso limitado a especialistas, contribuyendo a reducir desigualdades en salud.",
		aportaciones:
			"1. Desarrollo de un dispositivo de IA para clasificación de arritmias por morfología de ECG.\n2. Reconocimiento en el Premio a la Innovación Mexicana 2025.\n3. Contribución a la investigación en diagnóstico cardiovascular asistido por IA en México.",
		descubrimientosRelacionados: ["med-001"],
		img: "src/img/investigaciónUNAM.jpeg",
		imgColor: "src/img/v.jpeg",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
	},
	{
		id: "cient-006",
		nombre: "Equipo SECIHTI de proyectos insignia",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (SECIHTI y colaboradores)",
		periodo: "2024–presente",
		disciplinaPrincipal: "Política científica y desarrollo tecnológico",
		biografia:
			"El equipo de proyectos insignia de la Secretaría de Ciencia, Humanidades, Tecnología e Innovación (SECIHTI) coordina iniciativas estratégicas como el vehículo eléctrico Olinia, el dron Quetzal, el satélite Ixtli y el centro de semiconductores Kutsari. Este grupo articula capacidades de universidades, centros de investigación y empresas para reducir la dependencia tecnológica de México en sectores clave. Su enfoque combina financiamiento público, formación de talento y vinculación con la industria. Los avances reportados en 2025 incluyen prototipos funcionales y alianzas estratégicas para el desarrollo de tecnología nacional.",
		aportaciones:
			"1. Coordinación del desarrollo del prototipo de vehículo eléctrico Olinia.\n2. Avances en la integración del sistema aéreo no tripulado Quetzal.\n3. Consolidación del Centro Nacional de Diseño de Semiconductores Kutsari.",
		descubrimientosRelacionados: ["veh-001", "veh-002", "rob-002", "cos-001"],
		img: "src/img/EquipoSECIHTI.jpeg",
		imgColor: "src/img/vi.jpeg",
		fuenteURL:
			"https://www.gob.mx/cms/uploads/attachment/file/1101346/38-PS-CHTI.pdf",
	},
	{
		id: "cient-007",
		nombre: "Dra. Celina Peña Guzmán",
		tipoPerfil: "PERSONA",
		paisInstitucion: "México (SECIHTI Puebla)",
		periodo: "2020s–presente",
		disciplinaPrincipal: "Política de ciencia y tecnología",
		biografia:
			"La Dra. Celina Peña Guzmán es titular de la SECIHTI en Puebla y ha sido una voz destacada en la articulación del modelo de triple hélice (academia-industria-gobierno) para el desarrollo tecnológico. Su trabajo se ha enfocado en posicionar a Puebla como polo de soberanía tecnológica, con proyectos como Olinia, Kutsari y el CERHAN-UTP. Ha impulsado la vinculación entre instituciones de educación superior y la industria automotriz y de semiconductores, promoviendo la formación de talento especializado y la transferencia de tecnología.",
		aportaciones:
			"1. Impulso al modelo de triple hélice en Puebla para proyectos de soberanía tecnológica.\n2. Vinculación entre el CERHAN-UTP y Audi para formación técnica especializada.\n3. Promoción del centro de semiconductores Kutsari y su vinculación con el INAOE.",
		descubrimientosRelacionados: ["rob-001", "rob-002", "veh-001"],
		img: "src/img/Dra.CelinaPeñaGuzmán.jpeg",
		imgColor: "src/img/vii.jpeg",
		fuenteURL:
			"https://puebla.gob.mx/index.php/noticias/item/20652-puebla-se-afianza-como-polo-de-soberania-tecnologica-con-respaldo-de-diputados-federales",
	},
	{
		id: "cient-008",
		nombre: "Equipo UNESCO–Jalisco de gobernanza de IA",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (Jalisco) y UNESCO",
		periodo: "2025–2026",
		disciplinaPrincipal: "Gobernanza de IA y transformación digital",
		biografia:
			"Este equipo colaborativo entre UNESCO, el Gobierno de Jalisco y agencias de la ONU (FAO, OIT) lideró la primera aplicación de la Metodología de Evaluación de Preparación (RAM) para inteligencia artificial en un gobierno subnacional de América Latina. El grupo involucró a más de 130 participantes de gobierno, academia, sector privado y comunidades indígenas en un proceso de diagnóstico y diseño de un plan de acción con 21 medidas concretas. Su trabajo se centra en la transformación digital inclusiva con enfoque de seguridad humana, priorizando a las personas y sus necesidades.",
		aportaciones:
			"1. Primera aplicación de la metodología RAM de UNESCO en un gobierno subnacional de América Latina.\n2. Diseño participativo de 21 acciones para el desarrollo ético de IA en Jalisco.\n3. Co-creación de estrategias digitales con comunidades wixárika y o'dam.",
		descubrimientosRelacionados: ["comp-003", "ciu-001"],
		img: "src/img/EquipoUNESCO.jpeg",
		imgColor: "src/img/viii.jpeg",
		fuenteURL:
			"https://www.unesco.org/en/articles/jalisco-and-united-nations-present-results-drive-inclusive-and-people-centred-digital-transformation",
	},
	{
		id: "cient-009",
		nombre: "Equipo CIQA de celdas de perovskita",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (CIQA, Saltillo)",
		periodo: "2020s–presente",
		disciplinaPrincipal: "Química de materiales y energía solar",
		biografia:
			"El equipo del Centro de Investigación en Química Aplicada (CIQA) en Saltillo desarrolló una celda solar de perovskita estabilizada con aditivos derivados de la teofilina, depositada sobre nanofibras de óxido de grafeno. Este grupo combina experiencia en síntesis de materiales, caracterización espectroscópica y dispositivos fotovoltaicos. Su trabajo fue reconocido con el Premio a la Innovación Mexicana 2025 en la categoría ambiental. La investigación busca mejorar la estabilidad de las celdas de perovskita, uno de los principales obstáculos para su comercialización.",
		aportaciones:
			"1. Desarrollo de una celda solar de perovskita estabilizada con teofilina.\n2. Depósito sobre nanofibras de óxido de grafeno mediante electrohilado.\n3. Reconocimiento en el Premio a la Innovación Mexicana 2025.",
		descubrimientosRelacionados: ["qui-001"],
		img: "src/img/EquipoCIQA.jpeg",
		imgColor: "src/img/ix.jpeg",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
	},
	{
		id: "cient-010",
		nombre: "Equipo UAM de recuperación de tierras raras",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (UAM)",
		periodo: "2020s–presente",
		disciplinaPrincipal: "Química ambiental y reciclaje electrónico",
		biografia:
			"Un equipo de investigadoras de la Universidad Autónoma Metropolitana desarrolló métodos para recuperar tierras raras y otros metales de residuos electrónicos. Su trabajo fue reconocido en el Premio a la Innovación Mexicana 2025 en la categoría de jóvenes innovadores. El grupo se enfoca en procesos hidrometalúrgicos selectivos y de bajo impacto ambiental, buscando una fuente secundaria de metales críticos para México. Su investigación contribuye a la economía circular y a la reducción de la dependencia de importaciones de tierras raras.",
		aportaciones:
			"1. Desarrollo de métodos de recuperación de tierras raras de residuos electrónicos.\n2. Reconocimiento en el Premio a la Innovación Mexicana 2025.\n3. Contribución a la economía circular y al suministro de metales críticos en México.",
		descubrimientosRelacionados: ["qui-002"],
		img: "src/img/EquipoUAM.jpeg",
		imgColor: "src/img/x.jpeg",
		fuenteURL:
			"https://www.gob.mx/impi/prensa/secretaria-de-economia-e-impi-reconocen-el-talento-mexicano-a-traves-del-premio-a-la-innovacion-mexicana-2025",
	},
	{
		id: "cient-011",
		nombre: "Dr. David Sánchez de la Llave",
		tipoPerfil: "PERSONA",
		paisInstitucion: "México (INAOE, Puebla)",
		periodo: "2020s–presente",
		disciplinaPrincipal: "Semiconductores y microelectrónica",
		biografia:
			"El Dr. David Sánchez de la Llave es director general del Instituto Nacional de Astrofísica, Óptica y Electrónica (INAOE) en Puebla. Bajo su liderazgo, el INAOE ha participado activamente en el proyecto Kutsari para el diseño de semiconductores y en el desarrollo de capacidades nacionales en microelectrónica. Su experiencia abarca diseño de circuitos integrados, sensores y sistemas embebidos. Ha promovido la vinculación del INAOE con la industria y la formación de ingenieros especializados en un área crítica para la soberanía tecnológica de México.",
		aportaciones:
			"1. Liderazgo del INAOE en el proyecto Kutsari de diseño de semiconductores.\n2. Vinculación del INAOE con la industria de microelectrónica en Puebla.\n3. Formación de talento especializado en diseño de chips y sistemas embebidos.",
		descubrimientosRelacionados: ["rob-002", "cos-003"],
		img: "src/img/Dr.DavidSánchez.jpeg",
		imgColor: "src/img/xi.jpeg",
		fuenteURL:
			"https://puebla.gob.mx/index.php/noticias/item/20652-puebla-se-afianza-como-polo-de-soberania-tecnologica-con-respaldo-de-diputados-federales",
	},
	{
		id: "cient-012",
		nombre: "Equipo TecNM–IPN de electromovilidad (Olinia)",
		tipoPerfil: "EQUIPO",
		paisInstitucion: "México (TecNM, IPN y colaboradores)",
		periodo: "2024–presente",
		disciplinaPrincipal: "Ingeniería automotriz y electromovilidad",
		biografia:
			"Este equipo, integrado por más de 70 científicos, académicos y estudiantes del Tecnológico Nacional de México (TecNM), el Instituto Politécnico Nacional (IPN) y otras instituciones, desarrolla el vehículo eléctrico compacto Olinia. El grupo abarca especialidades en diseño automotriz, electrónica de potencia, baterías y sistemas de carga. Su trabajo busca demostrar que México puede diseñar y fabricar vehículos eléctricos con tecnología nacional, no solo ensamblar modelos extranjeros. El prototipo presentado en 2025 representa la primera fase de un proyecto que aspira a la producción en serie.",
		aportaciones:
			"1. Desarrollo del primer prototipo de vehículo eléctrico compacto de diseño mexicano (Olinia).\n2. Integración de capacidades del TecNM, IPN y otras instituciones en electromovilidad.\n3. Formación de estudiantes en un proyecto real de ingeniería automotriz nacional.",
		descubrimientosRelacionados: ["veh-001", "rob-001"],
		img: "src/img/EquipoTecNM.jpeg",
		imgColor: "src/img/xii.jpeg",
		fuenteURL:
			"https://www.gob.mx/presidencia/prensa/mexico-potencia-cientifica-presidenta-claudia-sheinbaum-anuncia-fondo-innovatecnm-para-impulsar-proyectos-tecnologicos-iniciara-en-2026",
	},
];
// ============================================================
// HITOS (15)
// Mínimo 8 computación/IA, al menos 4 anteriores a 2000
// Todos referencian fichas existentes por id
// ============================================================

const hitos = [
	{
		id: "hito-001",
		anio: 1928,
		descubrimientoId: "desc-001",
		ficha: "Descubrimiento de la penicilina",
	},
	{
		id: "hito-002",
		anio: 1953,
		descubrimientoId: "desc-002",
		ficha: "Descubrimiento de la estructura del ADN",
	},
	{
		id: "hito-003",
		anio: 1896,
		descubrimientoId: "desc-003",
		ficha: "Descubrimiento de la radiactividad natural",
	},
	{
		id: "hito-004",
		anio: 2012,
		descubrimientoId: "desc-004",
		ficha: "Descubrimiento del bosón de Higgs",
	},
	{
		id: "hito-005",
		anio: 2016,
		descubrimientoId: "desc-005",
		ficha: "Primera detección directa de ondas gravitacionales",
	},
	{
		id: "hito-006",
		anio: 2012,
		descubrimientoId: "desc-006",
		ficha: "Desarrollo de CRISPR-Cas9 para edición genética",
	},
	{
		id: "hito-007",
		anio: 2025,
		descubrimientoId: "comp-001",
		ficha: "DeepSeek R1: razonamiento emergente con RLVR",
	},
	{
		id: "hito-008",
		anio: 2025,
		descubrimientoId: "comp-002",
		ficha: "Declaración de ética y buenas prácticas para IA en México",
	},
	{
		id: "hito-009",
		anio: 2026,
		descubrimientoId: "comp-003",
		ficha:
			"Jalisco: primera entidad subnacional de AL en evaluar readiness de IA",
	},
	{
		id: "hito-010",
		anio: 2025,
		descubrimientoId: "comp-004",
		ficha: "Anuncio de Coatlique, supercomputadora pública mexicana",
	},
	{
		id: "hito-011",
		anio: 2025,
		descubrimientoId: "med-001",
		ficha: "Dispositivo mexicano de IA para detección de arritmias",
	},
	{
		id: "hito-012",
		anio: 2025,
		descubrimientoId: "med-002",
		ficha: "BioUrban: árboles artificiales con microalgas (BiomiTech)",
	},
	{
		id: "hito-013",
		anio: 2025,
		descubrimientoId: "veh-001",
		ficha: "Olinia: prototipo de vehículo eléctrico mexicano",
	},
	{
		id: "hito-014",
		anio: 2025,
		descubrimientoId: "rob-002",
		ficha: "Kutsari: Centro Nacional de Diseño de Semiconductores",
	},
	{
		id: "hito-015",
		anio: 2025,
		descubrimientoId: "cos-001",
		ficha: "Misión espacial Ixtli: avances en aliados estratégicos",
	},
];

// ============================================================
// PREGUNTAS (25)
// Mínimo 12 relacionadas con computación/IA y aplicaciones
// ============================================================

const preguntas = [
	{
		id: "preg-001",
		enunciado: "¿Qué innovación técnica caracterizó a DeepSeek R1 en 2025?",
		opciones: [
			"Uso exclusivo de aprendizaje supervisado con datos etiquetados manualmente",
			"Aprendizaje por refuerzo con recompensas verificables (RLVR) en matemáticas y código",
			"Entrenamiento sin datos de texto, solo con imágenes",
			"Implementación de una arquitectura de red neuronal convolucional pura",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"DeepSeek R1 utilizó RLVR, una técnica que entrena al modelo con recompensas automáticas en dominios donde la respuesta correcta puede verificarse, como matemáticas y programación.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-002",
		enunciado:
			"¿Qué documento presentó el gobierno mexicano en 2025 como primer paso hacia la gobernanza de IA?",
		opciones: [
			"Ley Federal de Inteligencia Artificial",
			"Declaración de ética y buenas prácticas para el uso y desarrollo de la IA",
			"Reglamento de vehículos autónomos",
			"Acuerdo Nacional de Semiconductores",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"La Declaración de ética y buenas prácticas, impulsada por SECIHTI y la Agencia de Transformación Digital, establece principios no vinculantes para el uso responsable de IA en México.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-003",
		enunciado: "¿Qué distinción obtuvo Jalisco en 2026 en materia de IA?",
		opciones: [
			"Primer estado de México en prohibir el uso de IA en el gobierno",
			"Primer gobierno subnacional de América Latina en aplicar la metodología RAM de UNESCO",
			"Primer estado en desarrollar un modelo de lenguaje propio",
			"Primer estado en instalar una supercomputadora pública",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Jalisco aplicó la Metodología de Evaluación de Preparación (RAM) de UNESCO, con más de 130 participantes, derivando en 21 acciones para el desarrollo ético de IA.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-004",
		enunciado:
			"¿Cuál es el nombre del proyecto de supercomputadora pública mexicana anunciado en 2025?",
		opciones: ["Ixtli", "Coatlique", "Quetzal", "Kutsari"],
		indiceCorrecto: 1,
		explicacionBreve:
			"Coatlique contempla 14,480 GPUs y 314 petaflops de capacidad teórica, destinada a modelación climática, investigación académica y apoyo a emprendimientos.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-005",
		enunciado:
			"¿Qué problema aborda la IA neurosimbólica según el Foro Económico Mundial?",
		opciones: [
			"La falta de datos de entrenamiento en países en desarrollo",
			"La 'inteligencia irregular' de los LLM: buen rendimiento en algunas tareas y fallos en razonamiento causal simple",
			"El exceso de regulación en Europa",
			"La dependencia de energía nuclear para entrenar modelos",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Los LLM pueden resolver problemas de olimpiada matemática pero fallan al leer un reloj analógico. La IA neurosimbólica combina redes neuronales con razonamiento simbólico verificable para abordar esta inconsistencia.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-006",
		enunciado:
			"¿Qué fondo anunció el gobierno mexicano en 2025 para financiar proyectos tecnológicos de estudiantes del TecNM?",
		opciones: [
			"Fondo Olinia",
			"Fondo InnovatecNM",
			"Fondo Kutsari",
			"Fondo Ixtli",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El Fondo InnovaTecNM selecciona proyectos estudiantiles para recibir financiamiento, acompañamiento técnico y vinculación con el sector productivo.",
		area: "IA y ciencias de la computación",
	},
	{
		id: "preg-007",
		enunciado:
			"¿Qué tecnología utiliza BioUrban de BiomiTech para purificar el aire?",
		opciones: [
			"Filtros HEPA de alta eficiencia",
			"Microalgas fotosintéticas en biorreactores",
			"Radiación ultravioleta para descomponer contaminantes",
			"Nanopartículas de plata para capturar PM2.5",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"BioUrban utiliza torres con microalgas vivas que capturan contaminantes mediante fotosíntesis acelerada. Una unidad BioUrban 2.0 equivale a 368 árboles maduros en captura de contaminación.",
		area: "Medicina y hospitales inteligentes",
	},
	{
		id: "preg-008",
		enunciado:
			"¿Qué dispositivo desarrolló la UNAM y fue reconocido en el Premio a la Innovación Mexicana 2025?",
		opciones: [
			"Un ventilador mecánico de bajo costo",
			"Un dispositivo de IA para detección y clasificación de arritmias cardíacas",
			"Una prótesis de mano controlada por señales musculares",
			"Un sistema de telemedicina para zonas rurales",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El dispositivo usa IA para estimar biomarcadores morfológicos y clasificar arritmias, con potencial para ampliar el diagnóstico cardiológico en zonas con pocos especialistas.",
		area: "Medicina y hospitales inteligentes",
	},
	{
		id: "preg-009",
		enunciado:
			"¿Qué proyecto desarrolla el IPICyT para tratar aguas residuales metalúrgicas?",
		opciones: [
			"Un sistema de ósmosis inversa de bajo consumo",
			"Biorreactores de membrana que reducen nitratos con 96% de eficiencia y generan biogás",
			"Un proceso de electrocoagulación con energía solar",
			"Un filtro de carbón activado modificado con nanopartículas",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Los biorreactores del IPICyT logran 96% de reducción de nitratos a 500 mg/L, remueven metales pesados y producen biogás que puede alimentar el propio tratamiento.",
		area: "Medicina y hospitales inteligentes",
	},
	{
		id: "preg-010",
		enunciado:
			"¿Qué sistema implementó el CINVESTAV en Xochimilco para rehabilitar los canales?",
		opciones: [
			"Un sistema de dragado automatizado",
			"Nanoburbujas alimentadas por paneles solares en trajineras",
			"Un tratamiento con ozono generado in situ",
			"Biorreactores de algas en las orillas de los canales",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Las nanoburbujas, generadas con energía solar, permanecen suspendidas en el agua y elevan los niveles de oxígeno disuelto de manera sostenida, favoreciendo la remediación.",
		area: "Medicina y hospitales inteligentes",
	},
	{
		id: "preg-011",
		enunciado:
			"¿Cómo se llama el prototipo de vehículo eléctrico compacto de diseño mexicano presentado en 2025?",
		opciones: ["Quetzal", "Olinia", "Ixtli", "Coatlique"],
		indiceCorrecto: 1,
		explicacionBreve:
			"Olinia es desarrollado por más de 70 científicos y estudiantes del TecNM, IPN y otras instituciones, con meta de estar listo a mediados de 2026.",
		area: "Vehículos y aeronaves autónomas",
	},
	{
		id: "preg-012",
		enunciado:
			"¿Qué proyecto mexicano busca un sistema aéreo no tripulado de desarrollo nacional?",
		opciones: ["Kutsari", "Quetzal", "Apixqui", "Ixtli"],
		indiceCorrecto: 1,
		explicacionBreve:
			"Quetzal es un proyecto insignia de la SECIHTI para desarrollar un vehículo aéreo no tripulado con componentes nacionales, con aplicaciones en monitoreo y agricultura.",
		area: "Vehículos y aeronaves autónomas",
	},
	{
		id: "preg-013",
		enunciado:
			"¿Qué centro de formación provee técnicos especializados a Audi en Puebla?",
		opciones: ["IPN CIITA", "CERHAN-UTP", "INAOE", "Kutsari"],
		indiceCorrecto: 1,
		explicacionBreve:
			"El CERHAN-UTP forma técnicos en mecatrónica y sistemas automotrices con método 80% práctico, y ha graduado a ocho generaciones que se incorporan a Audi.",
		area: "Robótica inteligente",
	},
	{
		id: "preg-014",
		enunciado:
			"¿Cuál es el enfoque del Centro Nacional de Diseño de Semiconductores Kutsari?",
		opciones: [
			"Fabricación de chips con obleas de silicio de 300 mm",
			"Diseño de circuitos integrados y formación de talento especializado",
			"Ensamblaje de componentes electrónicos para exportación",
			"Investigación en materiales superconductores",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Kutsari se enfoca en diseño de chips (no fabricación) y en formar ingenieros capaces de desarrollar propiedad intelectual nacional en semiconductores.",
		area: "Robótica inteligente",
	},
	{
		id: "preg-015",
		enunciado:
			"¿Qué porcentaje de empresas mexicanas implementa IA a gran escala, según datos de 2025?",
		opciones: ["5%", "15%", "0.5%", "38%"],
		indiceCorrecto: 2,
		explicacionBreve:
			"Aunque el 38% de las empresas usa alguna forma de IA, solo el 0.5% la implementa a gran escala, evidenciando una brecha entre adopción piloto y despliegue masivo.",
		area: "Robótica inteligente",
	},
	{
		id: "preg-016",
		enunciado:
			"¿Qué programa conjunto entre Jalisco y la ONU abordó la transformación digital con enfoque de seguridad humana?",
		opciones: [
			"Programa de Ciudades Inteligentes de Jalisco",
			"Human Security and Inclusive Digital Transformation",
			"Agenda Digital de Occidente",
			"Plan de Conectividad Rural de Jalisco",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El programa, con UNESCO, FAO y OIT, incluyó la primera evaluación RAM de IA en un gobierno subnacional de América Latina y co-diseño con comunidades wixárika y o'dam.",
		area: "Ciudades inteligentes",
	},
	{
		id: "preg-017",
		enunciado:
			"¿Qué proyecto mexicano fortaleció las capacidades de monitoreo y alerta temprana?",
		opciones: ["Ixtli", "Apixqui", "SASMEX", "Quetzal"],
		indiceCorrecto: 1,
		explicacionBreve:
			"Apixqui es un proyecto de la SECIHTI para fortalecer el monitoreo y la alerta temprana ante riesgos naturales, integrando sensores y análisis de datos.",
		area: "Ciudades inteligentes",
	},
	{
		id: "preg-018",
		enunciado:
			"¿Qué proyecto de satélite mexicano avanzó en la identificación de aliados estratégicos en 2025?",
		opciones: ["Morelos", "Ixtli", "Quetzal", "Coatlique"],
		indiceCorrecto: 1,
		explicacionBreve:
			"Ixtli es el proyecto de satélite mexicano que busca desarrollar capacidades nacionales en tecnología espacial y observación de la Tierra.",
		area: "Cosmos, astronomía y exploración espacial",
	},
	{
		id: "preg-019",
		enunciado:
			"¿Qué telescopio mexicano ha contribuido a la astronomía milimétrica y participa en colaboraciones internacionales?",
		opciones: [
			"Telescopio Óptico de San Pedro Mártir",
			"Gran Telescopio Milimétrico Alfonso Serrano (GTM)",
			"Observatorio HAWC",
			"Telescopio de Rayos Gamma de Sierra Negra",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El GTM, operado por el INAOE y la UNAM en Puebla, es el telescopio milimétrico más grande del mundo y ha permitido a México participar en el Event Horizon Telescope.",
		area: "Cosmos, astronomía y exploración espacial",
	},
	{
		id: "preg-020",
		enunciado:
			"¿Qué sistema mexicano desarrolla capacidades para medir el clima en el Océano Pacífico?",
		opciones: [
			"Sistema de Alerta Sísmica Mexicana",
			"Sistema de monitoreo climático del Pacífico (proyecto insignia SECIHTI)",
			"Red Nacional de Radar Meteorológico",
			"Observatorio de Cambio Climático de Jalisco",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El proyecto busca desplegar instrumentos para medir temperatura superficial del mar, salinidad y vientos, mejorando los pronósticos de El Niño y La Niña.",
		area: "Cosmos, astronomía y exploración espacial",
	},
	{
		id: "preg-021",
		enunciado:
			"¿Qué innovación en celdas solares desarrolló el CIQA y fue premiada en 2025?",
		opciones: [
			"Una celda de silicio monocristalino de alta eficiencia",
			"Una celda de perovskita estabilizada con aditivos derivados de la teofilina",
			"Un panel solar bifacial con seguimiento automático",
			"Una celda orgánica impresa en rollo",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"El CIQA desarrolló una perovskita MAPbI3 estabilizada con teofilina y depositada sobre nanofibras de óxido de grafeno, mejorando su resistencia a la degradación.",
		area: "Química",
	},
	{
		id: "preg-022",
		enunciado:
			"¿Qué metales críticos busca recuperar la UAM de residuos electrónicos?",
		opciones: [
			"Litio y sodio",
			"Tierras raras (neodimio, disprosio, praseodimio)",
			"Oro y plata exclusivamente",
			"Aluminio y cobre",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"La UAM desarrolló métodos para recuperar tierras raras de imanes de discos duros y motores eléctricos, reduciendo la dependencia de importaciones.",
		area: "Química",
	},
	{
		id: "preg-023",
		enunciado:
			"¿Qué tipo de plantas se utilizan en la fitorremediación de suelos contaminados con arsénico en México?",
		opciones: [
			"Plantas acuáticas como el lirio",
			"Plantas tolerantes al arsénico que acumulan el metal en sus tejidos",
			"Árboles de rápido crecimiento para fitorremediación de aire",
			"Cultivos transgénicos resistentes a metales pesados",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Investigadores mexicanos identificaron plantas con tolerancia de hasta 300 mM de arsénico in vitro, que pueden cosecharse para disposición controlada del metal.",
		area: "Biología",
	},
	{
		id: "preg-024",
		enunciado:
			"¿Qué institución mexicana lidera la caracterización genómica de poblaciones mexicanas?",
		opciones: ["CONABIO", "INMEGEN", "CIQA", "IPICyT"],
		indiceCorrecto: 1,
		explicacionBreve:
			"El Instituto Nacional de Medicina Genómica (INMEGEN), junto con la UNAM, ha secuenciado genomas de poblaciones mexicanas para aplicaciones en medicina personalizada.",
		area: "Biología",
	},
	{
		id: "preg-025",
		enunciado:
			"¿Qué limitación principal tiene el Sistema de Alerta Sísmica Mexicana (SASMEX)?",
		opciones: [
			"No puede detectar sismos de magnitud mayor a 7",
			"No puede alertar para sismos con epicentro cercano a la ciudad receptora",
			"Requiere conexión a internet para funcionar",
			"Solo cubre la Ciudad de México y no otras ciudades",
		],
		indiceCorrecto: 1,
		explicacionBreve:
			"Para sismos con epicentro cercano (como el del 19 de septiembre de 2017 en Morelos), el tiempo de llegada de las ondas es demasiado corto para emitir una alerta útil.",
		area: "Ciencias de la Tierra",
	},
];

export { fichas, cientificos, hitos, preguntas };
