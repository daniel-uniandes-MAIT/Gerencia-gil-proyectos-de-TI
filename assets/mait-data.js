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
              "Se presenta la arquitectura completa de la asignatura: el objetivo general, la ruta de aprendizaje y la secuencia semanal de contenidos. Aparecen la logica de avance del curso, las conexiones entre clases, lecturas, infografias y talleres, y la distribucion general de los temas que se desarrollan a lo largo del periodo.",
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
              "Aparecen la trayectoria profesional del profesor, su recorrido por roles tecnicos, operativos y de liderazgo, y el momento en que entra en contacto con las practicas agiles. El relato conecta esa experiencia con los dolores de la gestion tradicional, la adopcion progresiva del agilismo y el papel que tendran la lectura, la reflexion y la practica durante el curso.",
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
              "Se describen las semanas del curso y el tipo de contenido que domina cada bloque: teoria inicial, exploracion del manifiesto, estimacion y planeacion, primera practica con Scrum, contratos, escalamiento, liderazgo y practica final. Tambien aparece la recomendacion de organizar el tiempo, el espacio de estudio y la consulta externa para acompañar el ritmo del curso.",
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
              "Se explica el uso de Miro como espacio de trabajo colaborativo y se detallan las expectativas sobre los entregables. El tablero aparece como un lugar para organizar ideas, construir evidencias, conectar lecturas con practica y dar forma a los productos que se desarrollan durante el curso.",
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
              "Se introducen el concepto de proyecto y las variables clasicas de alcance, tiempo, costo y control. Tambien aparecen el caos de la ejecucion, los reportes como mecanismo de seguimiento y la tension permanente entre planear con precision y responder a una realidad que rara vez se deja encerrar por completo en un plan.",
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
              "Se amplía la discusión sobre la gestión de proyectos desde la relación entre control, costo y cumplimiento. Aparecen las fricciones entre predicción y adaptación, los límites del seguimiento rígido y las consecuencias de sostener una lógica excesivamente orientada al control cuando el proyecto cambia mientras avanza.",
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
              "Se relaciona la gestion tradicional de proyectos con la logica de la era industrial: trabajo secuencial, jerarquias definidas, control centralizado, estandarizacion y expectativa de repetibilidad. Tambien aparecen las consecuencias de ese modelo cuando se traslada a contextos complejos, donde el cambio, la incertidumbre y la dependencia entre tareas alteran por completo la promesa de previsibilidad.",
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
              "Se presenta el surgimiento del agilismo como respuesta a dolores concretos de los proyectos tecnologicos: rigidez, exceso de planeacion, poca adaptacion y distancia entre el plan y la realidad. El relato avanza desde el trabajo en tecnologia hacia una forma distinta de pensar los proyectos, mas cercana al aprendizaje continuo y al ajuste progresivo.",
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
              "Se reconstruye el contexto historico de los anos noventa y la acumulacion de ideas, frustraciones y experimentos que antecedieron al Manifiesto Agil. Aparecen los equipos, los debates y las busquedas compartidas que confluyeron en una declaracion comun frente a los modelos pesados de desarrollo.",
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
              "Se exponen los cuatro valores del Manifiesto Agil en forma de decisiones de prioridad: personas e interaccion frente a procesos y herramientas, software funcionando sobre documentacion excesiva, colaboracion con el cliente sobre negociacion contractual y respuesta al cambio por encima de seguir un plan fijo. La lectura muestra las tensiones que cada valor intenta resolver.",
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
              "Se agrupan principios que ponen al cliente en el centro, reconocen el cambio como parte natural del trabajo y privilegian entregas frecuentes de valor. Tambien aparecen la colaboracion cercana con el negocio, la apertura a revisar decisiones y la idea de que avanzar por incrementos permite aprender mientras se construye.",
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
              "Se desarrolla la relacion entre la entrega de valor y la calidad tecnica: un incremento util solo se sostiene si la base tecnica permite seguir construyendo sin deterioro. Aparecen la importancia del buen diseno, la excelencia tecnica, el ritmo sostenible y el efecto acumulado de la deuda cuando se sacrifica calidad por velocidad aparente.",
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
              "Se describen la autoorganizacion, la colaboracion diaria, el ritmo sostenible y los ciclos de inspeccion y mejora continua como rasgos de la forma de trabajo agil. La lamina muestra la agilidad como un sistema social y operativo donde la coordinacion, el aprendizaje y la adaptacion estan integrados al trabajo cotidiano.",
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
              "Se presentan los cuatro dominios de Cynefin - simple, complicado, complejo y caotico - y la manera en que cada uno exige una respuesta distinta. La explicacion conecta el marco con la gestion de proyectos al mostrar que clasificar mal la naturaleza del problema conduce a aplicar estrategias equivocadas y a intervenir sin adecuacion al contexto.",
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
