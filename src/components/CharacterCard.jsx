export default function CharacterCard({ character, onClick }) {
  return (
    <button
      onClick={() => onClick(character)}
      className="group bg-white border border-orange-100 rounded-2xl py-4 px-2 flex flex-col items-center
                 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-brand transition cursor-pointer"
    >
      <span className="font-kannada text-4xl leading-tight text-stone-900 group-hover:text-brand">
        {character.glyph}
      </span>
      <span className="mt-1 text-sm font-semibold text-stone-500">{character.romanization}</span>
    </button>
  );
}
