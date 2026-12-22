export default function Filters({ species, onSpecies }) {
  return (
    <div className="filters">
      {["All", "Cat", "Dog", "Rabbit", "Bird"].map((s) => (
        <button key={s} className={species === s ? "" : "light"} onClick={() => onSpecies(s)}>{s}</button>
      ))}
    </div>
  );
}
