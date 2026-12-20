const getSeed = (id) => {
  const str = String(id);
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }

  return hash;
};

const shuffleOrder = (length, seed) => {
  const order = Array.from({ length }, (_, i) => i);
  let state = seed || 1;

  for (let i = length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }

  return order;
};

const shuffleOptions = (questions) => {
  return questions.map((q) => {
    const order = shuffleOrder(q.optionsEn.length, getSeed(q.id));

    return {
      ...q,
      optionsEn: order.map((i) => q.optionsEn[i]),
      optionsHi: order.map((i) => q.optionsHi[i]),
      correctAnswer: order.indexOf(q.correctAnswer),
    };
  });
};

export default shuffleOptions;
