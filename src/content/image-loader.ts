import { asset } from "./asset";

/** Aponta cada foto de /midia para a versão leve feita por scripts/fotos.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return asset(`${src.replace("/midia/", "/fotos/").replace(/\.\w+$/, "")}-${width}.webp`);
}
