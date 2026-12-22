export default function PetCard({ pet, onEdit, onAdopt, onDelete }) {
  const adopted = pet.status === "Adopted";
  return (
    <div className={adopted ? "card adopted" : "card"}>
      <h3>{pet.name}</h3>
      <p>Species: {pet.species} | Age: {pet.age ?? "-"} | Arrived: {pet.arrivalDate ?? "-"}</p>
      <p>Status: {pet.status}</p>
      {!adopted && <button onClick={() => onAdopt(pet)}>Adopt</button>}
      <button className="light" onClick={() => onEdit(pet)}>Edit</button>
      <button className="danger" onClick={() => onDelete(pet)}>Delete</button>
    </div>
  );
}
