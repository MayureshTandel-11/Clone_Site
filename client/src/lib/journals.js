export const JOURNALS = [
  {
    id: 'computing-frontiers',
    name: 'Computing Frontiers',
    area: 'Computer science',
    category: 'Computer Science',
    theme: 'computing',
    color: '#1E3A8A',
  },
  {
    id: 'earth-climate',
    name: 'Earth & Climate',
    area: 'Earth science',
    category: 'Engineering',
    theme: 'earth',
    color: '#1D4E68',
  },
  {
    id: 'molecular-systems',
    name: 'Molecular Systems',
    area: 'Life sciences',
    category: 'Life Sciences',
    theme: 'molecular',
    color: '#8C3B1F',
  },
  {
    id: 'applied-physics',
    name: 'Applied Physics',
    area: 'Physics',
    category: 'Management',
    theme: 'physics',
    color: '#3B2880',
  },
];

export function getJournalMeta(category) {
  switch (category) {
    case 'Computer Science':
      return { journal: 'Computing Frontiers', area: 'Computer science', theme: 'computing', color: '#1E3A8A' };
    case 'Engineering':
      return { journal: 'Earth & Climate', area: 'Earth science', theme: 'earth', color: '#1E3A8A' };
    case 'Life Sciences':
      return { journal: 'Molecular Systems', area: 'Life sciences', theme: 'molecular', color: '#8C3B1F' };
    case 'Social Sciences':
      return { journal: 'Earth & Climate', area: 'Social sciences', theme: 'earth', color: '#1E3A8A' };
    case 'Management':
      return { journal: 'Applied Physics', area: 'Management', theme: 'physics', color: '#3B2880' };
    default:
      return { journal: 'Computing Frontiers', area: category || 'Multidisciplinary', theme: 'computing', color: '#1E3A8A' };
  }
}

const SAVED_KEY = 'nijmr_saved_papers';

export function getSavedPaperIds() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
  } catch {
    return [];
  }
}

export function toggleSavedPaperId(paperId) {
  const current = getSavedPaperIds();
  const exists = current.includes(paperId);
  const next = exists ? current.filter((id) => id !== paperId) : [...current, paperId];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('nijmr-saved-updated'));
  return next;
}
