import { useState } from "react";
export default function PetForm({ editing, onSave, onCancel }) {
  const [name, setName] = useState(editing?.name ?? "");
  const [species, setSpecies] = useState(editing?.species ?? "Cat");
  const [age, setAge] = useState(editing?.age ?? "");
  const [arrivalDate, setArrivalDate] = useState(editing?.arrivalDate ?? "");
  const [notes, setNotes] = useState(editing?.notes ?? "");
  const [error, setError] = useState("");
  const today = new Date().toLocaleDateString("en-CA");

  async function handleSubmit(e) {
    e.preventDefault();
    const n = Number(age);
    if (name.trim() === "") return setError("Please enter a name");
    if (age !== "" && (!Number.isInteger(n) || n < 0 || n > 30)) return setError("Age must be a whole number from 0 to 30");
    if (arrivalDate > today) return setError("Arrival date cannot be in the future");
    setError("");
    try {
      await onSave({ name, species, notes, age: age === "" ? null : n, arrivalDate: arrivalDate || null });
      if (!editing) { setName(""); setSpecies("Cat"); setAge(""); setArrivalDate(""); setNotes(""); }
    } catch (err) { setError(err.message); }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? "Edit pet" : "Add a pet"}</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={species} onChange={(e) => setSpecies(e.target.value)}>
        {["Cat", "Dog", "Rabbit", "Bird"].map((s) => <option key={s}>{s}</option>)}
      </select>
      <input placeholder="Age (years)" value={age} onChange={(e) => setAge(e.target.value)} />
      <input type="date" max={today} value={arrivalDate} onChange={(e) => setArrivalDate(e.target.value)} />
      <input placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div>
        <button type="submit">{editing ? "Save changes" : "Add pet"}</button>
        {editing && <button type="button" className="light" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
