export async function requestQuestions({ apiKey, model, source, format, prompt }) {
  const systemPrompt = [
    'Eres una IA de extracción estricta para texto legal.',
    'Reglas obligatorias:',
    '1) No inventes datos ni conceptos no presentes en el texto fuente.',
    '2) Devuelve EXCLUSIVAMENTE JSON válido.',
    '3) Cada elemento debe incluir: pregunta (string) y evidencia_literal (string).',
    '4) evidencia_literal debe ser una cita exacta del texto fuente.',
    '5) Si no hay evidencia suficiente, devuelve [] sin explicación.'
  ].join('\n');

  const userPrompt = [
    `TEXTO_LEGAL:\n${source}`,
    `FORMATO_DE_SALIDA:\n${format}`,
    `PROMPT_USUARIO:\n${prompt}`
  ].join('\n\n');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Error API (${response.status}): ${detail}`);
  }

  const payload = await response.json();
  const content = payload?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('La respuesta no contiene contenido.');
  }

  const parsed = JSON.parse(content);
  const generated = Array.isArray(parsed) ? parsed : parsed.preguntas;

  if (!Array.isArray(generated)) {
    throw new Error('El JSON no contiene una lista de preguntas.');
  }

  return generated;
}
