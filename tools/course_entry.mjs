// courses.js, plus the entry of a book that isn't in it yet (courses/<id>/entry.js: Caution Three, 2026-12-24), so its chapters can be checked before it's on the shelf.
// Once the book's in courses.js its entry.js does nothing (it checks for itself first).
import fs from 'fs';
import path from 'path';
export const OFF_SHELF = ['rally'];
export function withOffShelf(win, root = '.') { for (const id of OFF_SHELF) { const f = path.join(root, 'courses', id, 'entry.js'); if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(win) } return win }
