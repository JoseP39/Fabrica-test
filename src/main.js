import { dom, renderAccumulator, setStatus } from './dom.js';
import { appendQuestions, clearAccumulated, getAccumulated } from './state.js';
import { validateEvidence } from './validation.js';
import { requestQuestions } from './ai.js';

async function generate() {
  const apiKey = dom.apiKeyInput.value.trim();
  const source = dom.legalText.value.trim();
  const format = dom.outputFormat.value.trim();
  const prompt = dom.customPrompt.value.trim();
  const model = dom.modelInput.value.trim() || 'gpt-4.1-mini';

  if (!apiKey || !source || !format || !prompt) {
    setStatus('Completa API key, texto legal, formato de salida y prompt.', true);
    return;
  }

  setStatus('Generando preguntas...');
  dom.generateBtn.disabled = true;

  try {
    const generated = await requestQuestions({ apiKey, model, source, format, prompt });

    if (!validateEvidence(generated, source)) {
      throw new Error('Se rechazó la salida: evidencia no literal o formato inválido.');
    }

    const all = appendQuestions(generated);
    renderAccumulator(all);
    setStatus(`Preguntas añadidas: ${generated.length}. Total acumulado: ${all.length}.`);
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    dom.generateBtn.disabled = false;
  }
}

dom.generateBtn.addEventListener('click', generate);
dom.clearBtn.addEventListener('click', () => {
  const all = clearAccumulated();
  renderAccumulator(all);
  setStatus('Acumulado limpiado.');
});

renderAccumulator(getAccumulated());
