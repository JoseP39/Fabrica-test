export const dom = {
  legalText: document.querySelector('#legalText'),
  outputFormat: document.querySelector('#outputFormat'),
  customPrompt: document.querySelector('#customPrompt'),
  jsonAccumulator: document.querySelector('#jsonAccumulator'),
  apiKeyInput: document.querySelector('#apiKey'),
  modelInput: document.querySelector('#model'),
  statusNode: document.querySelector('#status'),
  generateBtn: document.querySelector('#generateBtn'),
  clearBtn: document.querySelector('#clearBtn')
};

export function setStatus(message, isError = false) {
  dom.statusNode.textContent = message;
  dom.statusNode.classList.toggle('error', isError);
}

export function renderAccumulator(items) {
  dom.jsonAccumulator.value = JSON.stringify(items, null, 2);
}
