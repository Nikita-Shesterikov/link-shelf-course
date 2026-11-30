import { searchBookmarks } from './search.mjs';

let bookmarks = [
  { id: 'docker', title: 'Docker', address: 'https://docs.docker.com/' },
  { id: 'git', title: 'Git', address: 'https://git-scm.com/doc' },
  { id: 'compose', title: 'Docker Compose', address: 'https://docs.docker.com/compose/' },
];
const search = document.querySelector('#search');
const clear = document.querySelector('#clear');
const list = document.querySelector('#bookmarks');
const result = document.querySelector('#result');

const form = document.querySelector('#bookmark-form');
const titleField = document.querySelector('#title');
const addressField = document.querySelector('#address');
const formError = document.querySelector('#form-error');

function webAddress(value) {
  try {
    const parsed = new URL(value);
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

function render() {
  const visible = searchBookmarks(bookmarks, search.value);
  clear.hidden = !search.value;
  result.textContent = !bookmarks.length
    ? 'Список пуст. Добавьте первую закладку.'
    : visible.length ? 'Найдено: ' + visible.length : 'Совпадений нет. Измените запрос или сбросьте поиск.';
  list.replaceChildren(...visible.map(bookmark => {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = bookmark.address;
    link.textContent = bookmark.title;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary';
    remove.textContent = 'Удалить';
    remove.setAttribute('aria-label', 'Удалить ' + bookmark.title + ' (' + new URL(bookmark.address).hostname + ')');
    remove.addEventListener('click', () => {
      bookmarks = bookmarks.filter(current => current.id !== bookmark.id);
      render();
      search.focus();
    });
    row.append(link, remove);
    return row;
  }));
}

function showError(field, message) {
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', 'form-error');
  formError.textContent = message;
  field.focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  formError.textContent = '';
  for (const field of [titleField, addressField]) {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }
  const title = titleField.value.trim();
  const address = webAddress(addressField.value.trim());
  if (!title) return showError(titleField, 'Введите название.');
  if (!address) return showError(addressField, 'Введите полный адрес с http:// или https://.');

  bookmarks = [...bookmarks, { id: crypto.randomUUID(), title, address }];
  form.reset();
  search.value = '';
  render();
  list.lastElementChild?.querySelector('a')?.focus();
});

search.addEventListener('input', render);
clear.addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});
render();
