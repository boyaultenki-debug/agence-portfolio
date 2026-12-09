import Markdoc from '@markdoc/markdoc';

/** Met en évidence les placeholders du type [À REMPLIR] ou [PRIX] dans du HTML déjà échappé. */
export function highlightTodos(html: string): string {
  return html.replace(/\[(?:À REMPLIR|PRIX|NOM|VILLE|EMAIL|DOMAINE)[^\]<]*\]/g, (m) => `<span class="todo">${m}</span>`);
}

/** Rendu HTML (échappé, sans HTML brut) d'un champ Markdoc saisi dans Keystatic. */
export function renderRichText(source: string | null | undefined): string {
  if (!source || !source.trim()) return '';
  const ast = Markdoc.parse(source);
  const content = Markdoc.transform(ast);
  // Markdoc enveloppe le rendu dans <article> : on le retire pour que les paragraphes soient enfants directs.
  const html = Markdoc.renderers.html(content).replace(/^<article>/, '').replace(/<\/article>$/, '');
  return highlightTodos(html);
}
