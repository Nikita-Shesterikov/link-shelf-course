export function searchBookmarks(bookmarks, query) {
  const fragment = query.toLowerCase();
  return bookmarks.filter(({ title }) => title.toLowerCase().includes(fragment));
}
