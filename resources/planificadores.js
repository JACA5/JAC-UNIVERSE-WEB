'use strict';

const levels = {
  Recordar: ['identificar', 'Prueba breve de reconocimiento o recuperación'],
  Comprender: ['explicar', 'Explicación con ejemplo y justificación'],
  Aplicar: ['aplicar', 'Resolución de un caso nuevo'],
  Analizar: ['comparar', 'Análisis de dos casos con criterios explícitos'],
  Evaluar: ['evaluar', 'Dictamen argumentado con una rúbrica'],
  Crear: ['diseñar', 'Prototipo o producto revisado con una rúbrica']
};

const tools = {
  objetivos: {
    title: 'Generador de objetivos de aprendizaje',
    description: 'Formula un objetivo observable y vincúlalo con una actividad de evaluación.',
    source: 'https://www.cmu.edu/teaching/designteach/design/assessments.html',
    fields: [
      ['tema', 'Contenido o habilidad (por ejemplo, técnicas de priorización)'],
      ['nivel', 'Nivel cognitivo', Object.keys(levels)],
      ['contexto', 'Contexto o condición (por ejemplo, un caso empresarial)'],
      ['criterio', 'Criterio de logro (por ejemplo, justificar tres decisiones con evidencia)']
    ],
    result(values) {
      const [verb, assessment] = levels[values.nivel];
      return [
        ['Objetivo propuesto', `Al terminar, el participante podrá ${verb} ${values.tema} en el siguiente contexto: ${values.contexto}.`],
        ['Criterio observable', values.criterio],
        ['Evidencia de aprendizaje', assessment],
        ['Comprobación de alineación', 'Verifica que la evidencia permita observar el verbo elegido y que la rúbrica mida el criterio de logro.']
      ];
    }
  },
  riesgos: {
    title: 'Analizador preliminar de riesgos de IA',
    description: 'Registra un escenario de riesgo y decide la prioridad de revisión. Evita datos personales, credenciales e información confidencial.',
    source: 'https://doi.org/10.6028/NIST.AI.600-1',
    fields: [
      ['caso', 'Caso de uso y personas afectadas'],
      ['riesgo', 'Fallo posible y daño que produciría'],
      ['probabilidad', 'Probabilidad estimada', ['Baja', 'Media', 'Alta']],
      ['impacto', 'Impacto estimado', ['Bajo', 'Medio', 'Alto']],
      ['responsable', 'Cargo o equipo responsable']
    ],
    result(values) {
      const probability = ['Baja', 'Media', 'Alta'].indexOf(values.probabilidad) + 1;
      const impact = ['Bajo', 'Medio', 'Alto'].indexOf(values.impacto) + 1;
      const score = probability * impact;
      const priority = impact === 3 || score >= 6 ? 'Alta · requiere revisión antes del piloto'
        : score >= 3 ? 'Media · aplicar controles antes de ampliar' : 'Baja · comprobar y monitorear';
      return [
        ['Mapear', `${values.caso}. Escenario: ${values.riesgo}.`],
        ['Medir', `Probabilidad ${values.probabilidad.toLowerCase()}, impacto ${values.impacto.toLowerCase()}. Puntuación orientativa: ${score}/9. Prioridad: ${priority}.`],
        ['Gestionar', 'Define un control, prueba casos representativos, registra incidentes y establece cuándo suspender el uso. Reevalúa el riesgo residual después de aplicar los controles.'],
        ['Gobernar', `Responsable: ${values.responsable}. Confirma la decisión con las personas afectadas y con tu equipo de riesgos. La matriz es una ayuda de priorización, no una certificación del NIST.`]
      ];
    }
  },
  ruta: {
    title: 'Personalizador de rutas de aprendizaje',
    description: 'Organiza una secuencia de práctica y evaluación según tu meta, punto de partida y tiempo.',
    source: 'https://www.cmu.edu/teaching/designteach/syllabus/newcourse/learningobjectives.html',
    fields: [
      ['meta', 'Meta de aprendizaje'],
      ['nivel', 'Nivel de partida', ['Inicial', 'Intermedio', 'Avanzado']],
      ['tiempo', 'Tiempo semanal en minutos', {min: 30, max: 2400}]
    ],
    result(values) {
      const total = Number(values.tiempo);
      const shares = {Inicial: [.30, .25, .30], Intermedio: [.15, .20, .45], Avanzado: [.10, .15, .50]}[values.nivel];
      const minutes = shares.map(share => Math.round(share * total));
      const evidence = total - minutes.reduce((sum, time) => sum + time, 0);
      return [
        ['Meta', values.meta],
        [`1. Diagnóstico · ${minutes[0]} min`, 'Resuelve un ejercicio corto sin ayudas y registra qué puedes hacer y dónde necesitas apoyo.'],
        [`2. Estudio guiado · ${minutes[1]} min`, 'Consulta un recurso fiable, resume una idea clave y relaciónala con tu diagnóstico.'],
        [`3. Práctica · ${minutes[2]} min`, values.nivel === 'Inicial' ? 'Replica un ejemplo guiado y después cambia una condición del caso.' : 'Resuelve un problema nuevo y compara dos formas de abordarlo.'],
        [`4. Evidencia y revisión · ${evidence} min`, 'Entrega un producto pequeño que exija aplicar la habilidad. Pide retroalimentación con criterios explícitos y usa el resultado para ajustar la semana siguiente.']
      ];
    }
  }
};

const current = new URLSearchParams(location.search).get('tool');
if (Object.hasOwn(tools, current)) {
  const tool = tools[current];
  const form = document.getElementById('planner');
  document.title = tool.title + ' · Lab IA';
  document.getElementById('title').textContent = tool.title;
  document.getElementById('description').textContent = tool.description + ' Tus datos se procesan en tu navegador.';
  const fields = document.getElementById('fields');
  for (const [key, label, spec] of tool.fields) {
    const wrapper = document.createElement('label');
    wrapper.textContent = label;
    const field = document.createElement(Array.isArray(spec) ? 'select' : 'input');
    field.required = true;
    field.name = key;
    if (Array.isArray(spec)) {
      for (const choice of spec) field.add(new Option(choice, choice));
    } else if (spec) {
      field.type = 'number';
      field.min = spec.min;
      field.max = spec.max;
    } else {
      field.maxLength = 240;
      field.addEventListener('input', () => field.setCustomValidity(field.value && !field.value.trim() ? 'Escribe una respuesta.' : ''));
    }
    wrapper.append(field);
    fields.append(wrapper);
  }
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    const output = document.getElementById('output');
    output.replaceChildren();
    for (const [label, value] of tool.result(values)) {
      const term = document.createElement('dt');
      term.textContent = label;
      const description = document.createElement('dd');
      description.textContent = value;
      output.append(term, description);
    }
    document.getElementById('reference').href = tool.source;
    document.getElementById('results').hidden = false;
    document.getElementById('result-title').focus();
  });
}
