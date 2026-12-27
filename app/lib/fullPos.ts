import { createReader, tvPayload } from "./posMenu";
import art from "./posPresentation.json";

const read = createReader(art);
type Options = { appsScriptUrl?: unknown; type?: string | null; staticFlowers?: unknown[]; staticItems?: unknown[] };

export async function getTvData(options: Options) {
  return tvPayload(await read(), options.type);
}

export const readLiveMenuPayload = read;
