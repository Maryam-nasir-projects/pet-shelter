const express = require("express");
const supabase = require("../db");
const { checkPet } = require("../validate");
const router = express.Router();

const toApi = (p) => ({
  id: p.id, name: p.name, species: p.species, age: p.age,
  arrivalDate: p.arrival_date, status: p.status, notes: p.notes, createdAt: p.created_at,
});

function toRow(body) {
  const row = {};
  if (body.name !== undefined) row.name = body.name.trim();
  if (body.species !== undefined) row.species = body.species;
  if (body.age !== undefined) row.age = body.age;
  if (body.arrivalDate !== undefined) row.arrival_date = body.arrivalDate;
  if (body.status !== undefined) row.status = body.status;
  if (body.notes !== undefined) row.notes = body.notes;
  return row;
}

const isId = (v) => /^[0-9]+$/.test(v);
const notFound = (res) => res.status(404).json({ message: "Pet not found" });

router.get("/", async (req, res) => {
  let query = supabase.from("pets").select("*").order("id");
  if (req.query.species) query = query.eq("species", req.query.species);
  if (req.query.status) query = query.eq("status", req.query.status);
  const { data, error } = await query;
  if (error) throw error;
  res.json(data.map(toApi));
});

// stats must stay above /:id
router.get("/stats", async (req, res) => {
  const { data, error } = await supabase.from("pets").select("status");
  if (error) throw error;
  res.json({
    total: data.length,
    available: data.filter((p) => p.status === "Available").length,
    adopted: data.filter((p) => p.status === "Adopted").length,
  });
});

router.get("/:id", async (req, res) => {
  if (!isId(req.params.id)) return notFound(res);
  const { data, error } = await supabase.from("pets").select("*").eq("id", req.params.id).maybeSingle();
  if (error) throw error;
  if (!data) return notFound(res);
  res.json(toApi(data));
});

router.post("/", async (req, res) => {
  const problem = checkPet(req.body);
  if (problem) return res.status(400).json({ message: problem });
  const { data, error } = await supabase.from("pets").insert(toRow(req.body)).select().single();
  if (error) throw error;
  res.status(201).json(toApi(data));
});

router.patch("/:id", async (req, res) => {
  if (!isId(req.params.id)) return notFound(res);
  const problem = checkPet(req.body, true);
  if (problem) return res.status(400).json({ message: problem });
  const row = toRow(req.body);
  if (Object.keys(row).length === 0) return res.status(400).json({ message: "Nothing to update" });
  const { data, error } = await supabase.from("pets").update(row).eq("id", req.params.id).select();
  if (error) throw error;
  if (data.length === 0) return notFound(res);
  res.json(toApi(data[0]));
});

router.delete("/:id", async (req, res) => {
  if (!isId(req.params.id)) return notFound(res);
  const { data, error } = await supabase.from("pets").delete().eq("id", req.params.id).select();
  if (error) throw error;
  if (data.length === 0) return notFound(res);
  res.json({ message: "Pet deleted" });
});

module.exports = router;
