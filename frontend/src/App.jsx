import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Filters from "./components/Filters.jsx";
import PetForm from "./components/PetForm.jsx";
import PetList from "./components/PetList.jsx";
import { getPets, getStats, createPet, updatePet, deletePet } from "./api.js";

export default function App() {
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState({ total: 0, available: 0, adopted: 0 });
  const [species, setSpecies] = useState("All");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([getPets(species), getStats()])
      .then(([list, counts]) => { setPets(list); setStats(counts); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [species, tries]);

  const reload = () => setTries((t) => t + 1);
  async function handleSave(values) {
    if (editing) await updatePet(editing.id, values);
    else await createPet(values);
    setEditing(null);
    reload();
  }
  async function run(action) {
    try { await action(); reload(); }
    catch (err) { setError(err.message); }
  }
  const handleAdopt = (pet) => run(() => updatePet(pet.id, { status: "Adopted" }));
  const handleDelete = (pet) => { if (window.confirm("Are you sure?")) run(() => deletePet(pet.id)); };

  return (
    <div className="page">
      <Header stats={stats} />
      <PetForm key={editing ? editing.id : "new"} editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      <Filters species={species} onSpecies={setSpecies} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error} <button onClick={reload}>Try again</button></p>}
      {!loading && !error && pets.length === 0 && <p>No pets found.</p>}
      <PetList pets={pets} onEdit={setEditing} onAdopt={handleAdopt} onDelete={handleDelete} />
    </div>
  );
}
