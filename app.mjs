import { searchBookmarks } from './search.mjs';

const bookmarks = [
  { id: 'docker', title: 'Docker', address: 'https://docs.docker.com/' },
  { id: 'git', title: 'Git', address: 'https://git-scm.com/doc' },
  { id: 'compose', title: 'Docker Compose', address: 'https://docs.docker.com/compose/' },
];
const search = document.querySelector('#search');
const clear = document.querySelector('#clear');
const list = document.querySelector('#bookmarks');
const result = document.querySelector('#result');

function render() {
  const visible = searchBookmarks(bookmarks, search.value);
  clear.hidden = !search.value;
  result.textContent = visible.length ? 'Найдено: ' + visible.length : 'Совпадений нет. Измените запрос или сбросьте поиск.';
  list.replaceChildren(...visible.map(bookmark => {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = bookmark.address;
    link.textContent = bookmark.title;
    row.append(link);
    return row;
  }));
}

search.addEventListener('input', render);
clear.addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});
render();
