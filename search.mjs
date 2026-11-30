export function searchBookmarks(bookmarks, query) {
  const fragment = query.trim().toLowerCase();
  return bookmarks.filter(({ title }) => title.toLowerCase().includes(fragment));
}
