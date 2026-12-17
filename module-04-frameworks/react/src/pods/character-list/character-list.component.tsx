import { ErrorMessage, Spinner } from "#common/components";
import { CharacterCard } from "./components";
import type { Character } from "./character-list.vm";

interface Props {
  characters: Character[];
  search: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
  error: string;
}

export const CharacterListComponent = (props: Props) => {
  const { characters, search, onSearchChange, isLoading, error } = props;

  return (
    <>
      <label className="mb-6 grid gap-2 font-medium">
        Buscar personajes por nombre
        <input
          type="search"
          className="input w-full max-w-md"
          placeholder="Ej. Smith"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      {isLoading ? (
        <Spinner />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : characters.length === 0 ? (
        <p role="status">No se han encontrado personajes.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </>
  );
};
