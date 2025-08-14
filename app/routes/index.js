const express = require("express");
const router = express.Router();

// In-memory storage
let cities = [
  { id: 1, name: "New York" },
  { id: 2, name: "Los Angeles" },
  { id: 3, name: "Chicago" },
];

// GET all http://localhost:3000/api
router.get("/", (req, res) => {
  res.status(200).json(cities);
});

// GET by ID http://localhost:3000/api/2
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const city = cities.find((c) => c.id === id);
  if (!city) return res.status(404).json({ message: "City not found" });
  res.status(200).json(city);
});

// POST http://localhost:3000/api
router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "City name required" });

  const nextId = cities.length ? Math.max(...cities.map((c) => c.id)) + 1 : 1;

  const newCity = { id: nextId, name };
  cities.push(newCity);

  return res.status(201).json(newCity);
});

// PUT by ID http://localhost:3000/api/2
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name } = req.body || {};
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "City name required" });
  }

  const index = cities.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: "City not found" });

  cities[index].name = name.trim();
  res.status(200).json(cities[index]);
});

// DELETE by ID http://localhost:3000/api/2
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const cityIndex = cities.findIndex((c) => c.id === id);

  if (cityIndex === -1)
    return res.status(404).json({ message: "City not found" });

  const deletedCity = cities.splice(cityIndex, 1)[0];
  res.status(200).json({ message: `${deletedCity.name} has been deleted` });
});

module.exports = router;
