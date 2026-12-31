export function generateCitations(article) {
  const year = new Date(article.createdAt || Date.now()).getFullYear();
  const authors = article.authors || [];
  const fullNames = authors.map((a) => a.name).join(', ');
  const vol = article.volume || 8;
  const issue = article.issue || 12;
  const journal = 'Nexoresha International Journal of Multidisciplinary Research';
  const shortJournal = 'NIJMR';
  const url = `${window.location.origin}/article/${article.paperId}`;

  const apaAuthors = authors
    .map((a) => {
      const parts = a.name.trim().split(/\s+/);
      const last = parts.pop();
      const initials = parts.map((p) => `${p[0]?.toUpperCase() || ''}.`).join(' ');
      return initials ? `${last}, ${initials}` : last;
    })
    .join(', ');

  const ieeeAuthors = authors
    .map((a) => {
      const parts = a.name.trim().split(/\s+/);
      const last = parts.pop();
      const initials = parts.map((p) => `${p[0]?.toUpperCase() || ''}.`).join(' ');
      return initials ? `${initials} ${last}` : last;
    })
    .join(', ');

  const firstAuthorLast = (authors[0]?.name || 'Author').trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z0-9]/g, '');
  const bibKey = `${firstAuthorLast}${year}${(article.paperId || '').split('-').pop()}`;

  return {
    APA: `${apaAuthors} (${year}). ${article.title}. ${journal} (${shortJournal}), ${vol}(${issue}). ${url}`,
    IEEE: `${ieeeAuthors}, "${article.title}," ${shortJournal}, vol. ${vol}, no. ${issue}, ${year}. [Online]. Available: ${url}`,
    MLA: `${fullNames}. "${article.title}." ${journal}, vol. ${vol}, no. ${issue}, ${year}, ${url}.`,
    BibTeX: `@article{${bibKey},
  author  = {${authors.map((a) => a.name).join(' and ')}},
  title   = {${article.title}},
  journal = {${journal}},
  volume  = {${vol}},
  number  = {${issue}},
  year    = {${year}},
  note    = {Paper ID: ${article.paperId}},
  url     = {${url}}
}`,
  };
}
