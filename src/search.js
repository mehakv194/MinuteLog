(function (root) {
  function parse(text, meeting) {
    return text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map((line, index) => {
      const time = line.match(/^\[((?:\d+:)?\d{1,2}:\d{2})\]\s*/);
      const body = line.slice(time?.[0].length ?? 0);
      const label = body.match(/^([\p{L}][\p{L}\p{M}\d ._'-]{0,60}):\s+/u);
      return {
        meeting, index, time: time?.[1] ?? null,
        speaker: label?.[1].trim() || 'Unknown',
        text: body.slice(label?.[0].length ?? 0)
      };
    });
  }

  function words(value) {
    return value.toLowerCase().match(/[\p{L}\p{M}\d]+/gu) ?? [];
  }

  // A transparent baseline for comparing future semantic retrieval.
  const canonical = word => word === 'sample' ? 'product' : word;
  function search(passages, query) {
    const terms = words(query);
    return passages.flatMap(passage => {
      const tokens = words(passage.speaker + ' ' + passage.text);
      const normalized = tokens.map(canonical);
      if (!terms.every(term => normalized.includes(canonical(term)))) return [];
      const exact = terms.every(term => tokens.includes(term));
      return [{ passage, exact }];
    }).sort((a, b) => Number(b.exact) - Number(a.exact));
  }

  const api = { parse, search };
  if (typeof module !== 'undefined') module.exports = api;
  else root.MinuteLog = api;
})(globalThis);
