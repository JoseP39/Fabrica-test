function normalize(str) {
  return str.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function validateEvidence(items, sourceText) {
  const source = normalize(sourceText);

  return items.every((item) => {
    if (!item || typeof item !== 'object') return false;
    if (typeof item.pregunta !== 'string' || !item.pregunta.trim()) return false;
    if (typeof item.evidencia_literal !== 'string' || !item.evidencia_literal.trim()) return false;

    return source.includes(normalize(item.evidencia_literal));
  });
}
