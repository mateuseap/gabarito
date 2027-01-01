// Pure helpers that turn the local history into what the exam catalog shows.
// No DOM and no storage here, so the rules are easy to test.

/** A short mark of an answer: lets the exam pages tell right from wrong without carrying the questions or showing the key. */
export function marca(texto) {
  let h = 5381;
  for (const c of texto) h = (h * 33 + c.codePointAt(0)) % 36 ** 5;
  return h.toString(36);
}

/** The best attempt of a simulado: the one with the most correct answers (the latest wins a tie). */
export function melhorTentativa(tentativas, simuladoId) {
  let melhor = null;
  for (const t of tentativas) {
    if (t.simuladoId !== simuladoId) continue;
    if (!melhor || t.resultado.acertos >= melhor.resultado.acertos) melhor = t;
  }
  return melhor;
}

/**
 * Per-simulado state of one exam, in catalog order.
 * `proximo` is the first simulado never finished (null when all are done);
 * `continuar` is the simulado in progress, when it belongs to this exam.
 */
export function resumoSimulados(sims, tentativas, emAndamento = null) {
  const itens = sims.map((s) => {
    const m = melhorTentativa(tentativas, s.id);
    return {
      id: s.id,
      numero: s.numero,
      titulo: s.titulo,
      feito: !!m,
      nota: m ? { valor: m.resultado.nota.valor, max: m.resultado.nota.max } : null,
      emAndamento: !!emAndamento && emAndamento.simuladoId === s.id,
    };
  });
  const feitos = itens.filter((i) => i.feito).length;
  return {
    itens,
    feitos,
    total: itens.length,
    proximo: itens.find((i) => !i.feito) || null,
    continuar: itens.find((i) => i.emAndamento) || null,
  };
}

/** What the primary action of an exam card says and where it goes. */
export function acaoPrincipal(resumo) {
  if (resumo.continuar) return { alvo: resumo.continuar, rotulo: `Continuar o simulado ${resumo.continuar.numero}` };
  if (resumo.proximo) return { alvo: resumo.proximo, rotulo: `${resumo.feitos ? 'Fazer' : 'Começar'} o simulado ${resumo.proximo.numero}` };
  return { alvo: resumo.itens[0], rotulo: `Refazer o simulado ${resumo.itens[0].numero}` };
}
