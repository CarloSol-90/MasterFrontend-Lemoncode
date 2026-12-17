import { validateResponse } from "#common/helpers";
import {
  characterPageSchema,
  type CharacterPageApiModel,
} from "./character-list.api-model";

export const getCharacterPage = async (
  name: string,
  signal?: AbortSignal,
): Promise<CharacterPageApiModel> => {
  const query = name ? `?name=${encodeURIComponent(name)}` : "";
  const response = await fetch(`/api/characters${query}`, { signal });

  if (!response.ok) {
    throw new Error("No se han podido cargar los personajes");
  }

  return validateResponse(characterPageSchema, await response.json());
};
