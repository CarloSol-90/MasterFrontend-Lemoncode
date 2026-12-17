import { useOutletContext } from "react-router";
import { CharacterListContainer } from "#pods/character-list";

export const CharacterListScene = () => {
  const { search, onSearchChange } = useOutletContext<{
    search: string;
    onSearchChange: (value: string) => void;
  }>();

  return <CharacterListContainer search={search} onSearchChange={onSearchChange} />;
};
