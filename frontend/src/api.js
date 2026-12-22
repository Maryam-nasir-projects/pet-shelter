const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
async function request(path, method = "GET", body) {
  const res = await fetch(API + "/api/pets" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
export const getPets = (species) => request(species === "All" ? "" : "?species=" + species);
export const getStats = () => request("/stats");
export const createPet = (pet) => request("", "POST", pet);
export const updatePet = (id, changes) => request("/" + id, "PATCH", changes);
export const deletePet = (id) => request("/" + id, "DELETE");
