const SPECIES = ["Cat", "Dog", "Rabbit", "Bird"];
const STATUSES = ["Available", "Adopted"];

function isPastOrToday(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const d = new Date(text + "T00:00:00Z");
  if (isNaN(d) || d.toISOString().slice(0, 10) !== text) return false;
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
  return text <= today;
}

function checkPet(body, forUpdate = false) {
  if (!body || typeof body !== "object") return "Send a JSON body";
  const { name, species, age, arrivalDate, status, notes } = body;

  if (!forUpdate || name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") return "name is required and cannot be empty";
  }
  if (!forUpdate || species !== undefined) {
    if (!SPECIES.includes(species)) return "species must be one of: Cat, Dog, Rabbit, Bird";
  }
  if (age !== undefined && age !== null && (!Number.isInteger(age) || age < 0 || age > 30)) {
    return "age must be a whole number from 0 to 30";
  }
  if (arrivalDate !== undefined && arrivalDate !== null && !isPastOrToday(arrivalDate)) {
    return "arrivalDate must be YYYY-MM-DD and not in the future";
  }
  if (status !== undefined && !STATUSES.includes(status)) return "status must be Available or Adopted";
  if (notes !== undefined && typeof notes !== "string") return "notes must be text";
  return null;
}
module.exports = { checkPet };
