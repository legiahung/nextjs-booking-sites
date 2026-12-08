export default function Icon({ id }: { id: string }) {
  return (
    <svg className="ic" aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  );
}
