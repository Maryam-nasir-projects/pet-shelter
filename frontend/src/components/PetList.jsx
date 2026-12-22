import PetCard from "./PetCard.jsx";
export default function PetList({ pets, ...actions }) {
  return <div>{pets.map((p) => <PetCard key={p.id} pet={p} {...actions} />)}</div>;
}
