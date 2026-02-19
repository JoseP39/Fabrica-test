let accumulated = [];

export function getAccumulated() {
  return accumulated;
}

export function appendQuestions(items) {
  accumulated = [...accumulated, ...items];
  return accumulated;
}

export function clearAccumulated() {
  accumulated = [];
  return accumulated;
}
