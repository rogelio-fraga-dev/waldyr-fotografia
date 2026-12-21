/** No GitHub Pages o site fica dentro de uma pasta; fora dele, na raiz. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;
