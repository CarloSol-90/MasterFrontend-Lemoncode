import React from "react";
import { useDebounce } from "#common/hooks";
import { getCharacterPage } from "./api";
import { CharacterListComponent } from "./character-list.component";
import { mapCharacterListFromApiToVm } from "./character-list.mapper";
import type { Character } from "./character-list.vm";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export const CharacterListContainer = ({ search, onSearchChange }: Props) => {
  const name = useDebounce(search.trim(), 500);
  const [result, setResult] = React.useState<{
    name: string;
    characters: Character[];
    error: string;
  }>();

  React.useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getCharacterPage(name, signal)
      .then((page) => {
        if (signal.aborted) return;
        setResult({ name, characters: mapCharacterListFromApiToVm(page), error: "" });
      })
      .catch((error: Error) => {
        if (signal.aborted) return;
        setResult({ name, characters: [], error: error.message });
      });

    return () => controller.abort();
  }, [name]);

  return (
    <CharacterListComponent
      characters={result?.characters ?? []}
      search={search}
      onSearchChange={onSearchChange}
      isLoading={result?.name !== name}
      error={result?.error ?? ""}
    />
  );
};
