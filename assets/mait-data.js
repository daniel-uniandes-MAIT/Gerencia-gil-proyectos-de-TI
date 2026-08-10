export const course = {
  title: "MAIT - Gerencia Agil de Proyectos",
  subtitle: "Repositorio de contexto, infografias y navegacion por semanas",
  description:
    "Este sitio publica el material del curso en una vista limpia para GitHub Pages: una portada general, un hub por semanas y una pagina detallada por semana con carouseles por tema.",
  academicFocus:
    "Semana 1: fundamentos de gestion, origen tradicional, surgimiento del agilismo, manifiesto agil, principios agiles y Cynefin.",
};

export const weeks = [
  {
    id: "semana_01",
    number: 1,
    title: "Semana 1",
    subtitle: "Panorama del curso y bases del agilismo",
    status: "Disponible",
    path: "semanas/semana_01/",
    overview:
      "La primera semana concentra la introduccion al curso, los fundamentos de la gestion de proyectos y el camino hacia el agilismo.",
    themes: [
      {
        id: "panorama",
        title: "Panorama del curso",
        summary:
          "Programa, bienvenida, organizacion general y guia para trabajar los talleres y entregables.",
        context: [
          {
            label: "Programa de la materia",
            path: "semanas/semana_01/00_panorama/contexto/programa_materia.md",
          },
          {
            label: "Bienvenida al curso",
            path: "semanas/semana_01/00_panorama/contexto/bienvenida_curso.md",
          },
          {
            label: "Organizacion de la clase",
            path: "semanas/semana_01/00_panorama/contexto/clase_semana_bienvenida_y_organizacion.md",
          },
          {
            label: "Taller Miro y entregables",
            path: "semanas/semana_01/00_panorama/talleres/taller_miro_lienzo_digital.md",
          },
        ],
        slides: [
          {
            title: "Programa del curso",
            summary:
              "Esta infografia resume la arquitectura completa de la asignatura y permite ubicar de un vistazo el objetivo general, la ruta de aprendizaje y la secuencia de semanas. Sirve como mapa inicial para entender que temas vienen primero, cuales se profundizan despues y como se conectan con las actividades, lecturas e infografias del curso.",
            image:
              "semanas/semana_01/00_panorama/infografias/programa_curso/v01/infografia_programa_curso_v01.png",
            md: "semanas/semana_01/00_panorama/infografias/programa_curso/v01/infografia_programa_curso_v01.md",
            points: [
              "Objetivo general de la asignatura.",
              "Estructura del curso en semanas y temas.",
              "Evaluacion, bibliografia y expectativas.",
            ],
          },
          {
            title: "Bienvenida al curso",
            summary:
              "La pieza de bienvenida contextualiza el curso desde la voz del profesor, su experiencia y la manera como se espera que el estudiante se acerque al contenido. No es solo una presentacion formal: fija el tono del curso, explica la razon de ser del agilismo y anticipa que el aprendizaje se apoyara en lectura, reflexion y practica.",
            image:
              "semanas/semana_01/00_panorama/infografias/bienvenida_curso/v01/infografia_bienvenida_curso_v01.png",
            md: "semanas/semana_01/00_panorama/infografias/bienvenida_curso/v01/infografia_bienvenida_curso_v01.md",
            points: [
              "Presentacion del profesor y del equipo de produccion.",
              "Objetivos de aprendizaje del curso.",
              "Rol del estudiante y ritmo recomendado de estudio.",
            ],
          },
          {
            title: "Organizacion del curso",
            summary:
              "Esta infografia traduce la logica operativa del curso a un formato rapido de consultar. Explica como se distribuyen las semanas, que tipo de contenido aparece en cada bloque y como conviene preparar el ritmo de estudio para sacar provecho a las clases, talleres y entregables.",
            image:
              "semanas/semana_01/00_panorama/infografias/clase_organizacion_curso/v01/infografia_clase_organizacion_curso_v01.png",
            md: "semanas/semana_01/00_panorama/infografias/clase_organizacion_curso/v01/infografia_clase_organizacion_curso_v01.md",
            points: [
              "Como se distribuye la materia por semanas.",
              "Que tipo de actividades aparecen en cada bloque.",
              "Como preparar el espacio de trabajo y de estudio.",
            ],
          },
          {
            title: "Miro y entregables",
            summary:
              "La infografia orienta el uso de Miro como espacio de trabajo colaborativo y aterriza lo que se espera en las entregas. Ayuda a entender que el tablero no es un adorno, sino un entorno para construir evidencias, ordenar ideas y consolidar el trabajo practico del curso.",
            image:
              "semanas/semana_01/00_panorama/infografias/clase_miro_entregables/v01/infografia_clase_miro_entregables_v01.png",
            md: "semanas/semana_01/00_panorama/infografias/clase_miro_entregables/v01/infografia_clase_miro_entregables_v01.md",
            points: [
              "Uso del tablero Miro como apoyo de taller.",
              "Criterios para entregar evidencias.",
              "Relacion entre lectura, practica y producto final.",
            ],
          },
        ],
      },
      {
        id: "fundamentos",
        title: "Fundamentos de gestion",
        summary:
          "Definicion basica de proyecto, variables tradicionales y lectura de los problemas clasicos de la disciplina.",
        context: [
          {
            label: "Fundamentos parte 1",
            path: "semanas/semana_01/01_fundamentos_gestion/contexto/video_fundamentos_gestion_proyectos_parte1.md",
          },
          {
            label: "Fundamentos parte 2",
            path: "semanas/semana_01/01_fundamentos_gestion/contexto/video_fundamentos_gestion_proyectos_parte2.md",
          },
        ],
        slides: [
          {
            title: "Fundamentos de la gestion de proyectos - Parte 1",
            summary:
              "Esta pieza introduce el lenguaje base de la gestion de proyectos y ordena las variables clasicas que suelen dominar la conversacion: alcance, tiempo, costo y control. El resumen visual sirve para identificar por que la gestion tradicional tiende a volverse rigida y por que, en muchos contextos, esa rigidez termina chocando con la realidad del trabajo.",
            image:
              "semanas/semana_01/01_fundamentos_gestion/infografias/fundamentos_gestion_proyectos_parte1/v01/infografia_fundamentos_gestion_proyectos_parte1_v01.png",
            md: "semanas/semana_01/01_fundamentos_gestion/infografias/fundamentos_gestion_proyectos_parte1/v01/infografia_fundamentos_gestion_proyectos_parte1_v01.md",
            points: [
              "Concepto general de gestion de proyectos.",
              "Variables clasicas de alcance, tiempo y costo.",
              "Caos, reportes y tension entre planear y ejecutar.",
            ],
          },
          {
            title: "Fundamentos de la gestion de proyectos - Parte 2",
            summary:
              "La segunda parte amplía la mirada sobre el trabajo de proyectos y insiste en las fricciones que aparecen cuando todo se quiere resolver con control y prediccion. El valor de esta infografia esta en mostrar que los problemas no son solo de ejecucion: tambien hay una tension estructural entre planificar y adaptarse que afecta tiempos, decisiones y resultados.",
            image:
              "semanas/semana_01/01_fundamentos_gestion/infografias/fundamentos_gestion_proyectos_parte2/v01/infografia_fundamentos_gestion_proyectos_parte2_v01.png",
            md: "semanas/semana_01/01_fundamentos_gestion/infografias/fundamentos_gestion_proyectos_parte2/v01/infografia_fundamentos_gestion_proyectos_parte2_v01.md",
            points: [
              "Continuacion de la base clasica de gestion.",
              "Relacion entre control, costo y cumplimiento.",
              "Problemas recurrentes en proyectos tradicionales.",
            ],
          },
        ],
      },
      {
        id: "origen",
        title: "Origen tradicional y giro hacia agilismo",
        summary:
          "La era industrial, la gestion tradicional y la primera aproximacion al agilismo como cambio de mentalidad.",
        context: [
          {
            label: "Era industrial y gestion tradicional",
            path: "semanas/semana_01/02_origen_tradicional/contexto/era_industrial_gestion_proyectos_tradicional.md",
          },
          {
            label: "Vistazo introductorio al agilismo",
            path: "semanas/semana_01/02_origen_tradicional/contexto/agilismo_vistazo_introductorio_mundo_gestion_proyectos.md",
          },
          {
            label: "Taller lienzo digital",
            path: "semanas/semana_01/02_origen_tradicional/contexto/taller_miro_lienzo_digital_era_industrial.md",
          },
        ],
        slides: [
          {
            title: "La era industrial y la gestion de proyectos tradicional",
            summary:
              "Esta infografia conecta la gestion de proyectos tradicional con la logica de la era industrial: tareas secuenciales, jerarquia clara, control centralizado y expectativa de repetibilidad. El resumen ayuda a entender que muchas practicas que hoy parecen obvias nacen de una forma de producir pensada para eficiencia mecanica, no para complejidad cambiante.",
            image:
              "semanas/semana_01/02_origen_tradicional/infografias/era_industrial_gestion_proyectos_tradicional/v01/infografia_era_industrial_gestion_proyectos_tradicional_v01.png",
            md: "semanas/semana_01/02_origen_tradicional/infografias/era_industrial_gestion_proyectos_tradicional/v01/infografia_era_industrial_gestion_proyectos_tradicional_v01.md",
            points: [
              "Modelos de trabajo propios de la era industrial.",
              "Jerarquia, control y prediccion como base.",
              "Limitaciones de esa logica para proyectos complejos.",
            ],
          },
          {
            title: "Agilismo: vistazo introductorio",
            summary:
              "La pieza presenta el agilismo como una respuesta practica a dolores reales de los proyectos tecnologicos y no como una moda metodologica. Su valor esta en mostrar el cambio de mentalidad: pasar de imponer planes cerrados a aprender mientras se avanza, ajustando el trabajo segun la informacion que aparece en el camino.",
            image:
              "semanas/semana_01/02_origen_tradicional/infografias/agilismo_vistazo_introductorio_mundo_gestion_proyectos/v01/infografia_agilismo_vistazo_introductorio_mundo_gestion_proyectos_v01.png",
            md: "semanas/semana_01/02_origen_tradicional/infografias/agilismo_vistazo_introductorio_mundo_gestion_proyectos/v01/infografia_agilismo_vistazo_introductorio_mundo_gestion_proyectos_v01.md",
            points: [
              "El agilismo aparece como respuesta a dolores reales.",
              "Nace en tecnologia y se expande a otros contextos.",
              "Propone una nueva forma de pensar el trabajo.",
            ],
          },
        ],
      },
      {
        id: "manifiesto",
        title: "Manifiesto agil",
        summary:
          "Contexto historico de 90s y los cuatro valores que definieron la declaracion agil.",
        context: [
          {
            label: "Historia del agilismo",
            path: "semanas/semana_01/03_agilismo_y_manifiesto/contexto/manifiesto_agil_historia_4_valores_parte1.md",
          },
          {
            label: "Manifiesto y 4 valores",
            path: "semanas/semana_01/03_agilismo_y_manifiesto/contexto/manifiesto_agil_historia_4_valores_parte2.md",
          },
        ],
        slides: [
          {
            title: "Historia del agilismo",
            summary:
              "Esta infografia ubica el origen del agilismo en su contexto historico real: una epoca donde varios equipos y pensadores empezaron a notar que los modelos pesados no estaban resolviendo bien la complejidad del desarrollo de software. El resumen ayuda a leer ese momento como una convergencia de ideas, frustraciones y experimentacion que termino cristalizando en una declaracion comun.",
            image:
              "semanas/semana_01/03_agilismo_y_manifiesto/infografias/historia_agilismo_contexto_90s/v01/infografia_historia_agilismo_contexto_90s_v01.png",
            md: "semanas/semana_01/03_agilismo_y_manifiesto/infografias/historia_agilismo_contexto_90s/v01/infografia_historia_agilismo_contexto_90s_v01.md",
            points: [
              "Contexto de los anos 90 y sus tensiones.",
              "Busquedas previas al manifiesto.",
              "Camino hacia una declaracion comun.",
            ],
          },
          {
            title: "Manifiesto agil y sus 4 valores",
            summary:
              "La infografia sintetiza los cuatro valores del Manifiesto Agil y los presenta como decisiones de prioridad, no como frases decorativas. Cada valor redefine una tension concreta del trabajo: personas versus herramientas, software funcionando versus documentacion excesiva, colaboracion versus contrato rigido y adaptacion versus plan inamovible.",
            image:
              "semanas/semana_01/03_agilismo_y_manifiesto/infografias/manifiesto_agil_4_valores/v01/infografia_manifiesto_agil_4_valores_v01.png",
            md: "semanas/semana_01/03_agilismo_y_manifiesto/infografias/manifiesto_agil_4_valores/v01/infografia_manifiesto_agil_4_valores_v01.md",
            points: [
              "Personas e interaccion sobre procesos y herramientas.",
              "Software funcionando sobre documentacion extensa.",
              "Colaboracion con el cliente sobre negociacion contractual.",
              "Respuesta al cambio sobre seguir un plan.",
            ],
          },
        ],
      },
      {
        id: "principios",
        title: "Principios agiles",
        summary:
          "Los 12 principios agrupados en cliente, cambio, entrega, valor, calidad tecnica y forma de trabajar.",
        context: [
          {
            label: "Principios parte 1",
            path: "semanas/semana_01/04_principios_agiles/contexto/principios_agiles_parte1.md",
          },
          {
            label: "Principios parte 2",
            path: "semanas/semana_01/04_principios_agiles/contexto/principios_agiles_parte2.md",
          },
        ],
        slides: [
          {
            title: "Principios agiles: cliente, cambio y entrega",
            summary:
              "Esta pieza agrupa principios que ponen al cliente y al cambio en el centro del trabajo. El resumen permite ver que la agilidad no consiste en improvisar, sino en organizar el esfuerzo para entregar valor con frecuencia, sostener la colaboracion y aceptar que cambiar de rumbo puede ser parte natural del proceso.",
            image:
              "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_cliente_cambio_entrega/v01/infografia_principios_agiles_cliente_cambio_entrega_v01.png",
            md: "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_cliente_cambio_entrega/v01/infografia_principios_agiles_cliente_cambio_entrega_v01.md",
            points: [
              "Satisfaccion del cliente como centro.",
              "Aceptar el cambio como ventaja competitiva.",
              "Entregar valor de forma frecuente.",
            ],
          },
          {
            title: "Principios agiles: valor entregado y calidad tecnica",
            summary:
              "La segunda agrupacion de principios deja claro que la entrega de valor no puede separarse de la calidad tecnica. El resumen de la infografia ayuda a leer la relacion entre buenas practicas de ingenieria, sostenibilidad del ritmo de trabajo y capacidad real de seguir construyendo sin acumular deuda que luego frena al equipo.",
            image:
              "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_valor_calidad/v01/infografia_principios_agiles_valor_calidad_v01.png",
            md: "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_valor_calidad/v01/infografia_principios_agiles_valor_calidad_v01.md",
            points: [
              "El valor entregado es visible en cada iteracion.",
              "La calidad tecnica sostiene la velocidad futura.",
              "No hay agilidad real sin solidez tecnica.",
            ],
          },
          {
            title: "Principios agiles: forma de trabajar",
            summary:
              "Esta infografia se enfoca en la forma de organizar el trabajo cotidiano: equipos autoorganizados, colaboracion, ritmo sostenible, inspeccion y mejora continua. El resumen sirve para interpretar la agilidad como un sistema social y operativo, no como una tecnica aislada ni como una sola herramienta.",
            image:
              "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_forma_trabajar/v01/infografia_principios_agiles_forma_trabajar_v01.png",
            md: "semanas/semana_01/04_principios_agiles/infografias/principios_agiles_forma_trabajar/v01/infografia_principios_agiles_forma_trabajar_v01.md",
            points: [
              "Equipos autoorganizados y colaborativos.",
              "Ritmo sostenible de trabajo.",
              "Mejora continua y aprendizaje.",
            ],
          },
        ],
      },
      {
        id: "cynefin",
        title: "Cynefin Framework",
        summary:
          "Marco para decidir segun el tipo de problema: simple, complicado, complejo o caotico.",
        context: [
          {
            label: "Introduccion a Cynefin",
            path: "semanas/semana_01/05_cynefin/contexto/introduccion_cynefin_framework.md",
          },
        ],
        slides: [
          {
            title: "Introduccion a Cynefin Framework",
            summary:
              "La infografia presenta Cynefin como una herramienta para pensar antes de actuar: distinguir si el problema es simple, complicado, complejo o caotico cambia por completo la respuesta adecuada. El resumen ayuda a conectar el marco con la gestion de proyectos porque muestra que no todos los entornos se resuelven igual y que decidir mal el tipo de problema lleva a intervenir con la estrategia equivocada.",
            image:
              "semanas/semana_01/05_cynefin/infografias/cynefin_framework/v01/infografia_cynefin_framework_v01.png",
            md: "semanas/semana_01/05_cynefin/infografias/cynefin_framework/v01/infografia_cynefin_framework_v01.md",
            points: [
              "Permite clasificar la naturaleza del problema.",
              "Ayuda a elegir respuestas distintas segun el contexto.",
              "Conecta con la gestion agil y la toma de decisiones.",
            ],
          },
        ],
      },
    ],
  },
];
