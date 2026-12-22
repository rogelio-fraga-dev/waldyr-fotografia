/** No GitHub Pages o site fica dentro de uma pasta; fora dele, na raiz. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;

/** Enquanto o site for prévia: mostra os depoimentos de exemplo e fica fora do Google. */
export const PREVIEW = BASE !== "" || process.env.NEXT_PUBLIC_PREVIA === "1";
