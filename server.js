const express = require('express');
const cors = require('cors');

const app = express();

// Increase payload limit for image uploads (base64)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use(cors());

let recipes = [];
let nextId = 1;

// GET all recipes
app.get('/recipes', (req, res) => {
  res.json(recipes);
});

// POST new recipe
app.post('/recipes', (req, res) => {
  const { name, ingredients, instructions, image } = req.body;
  if (!name || !ingredients || !instructions) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const recipe = { id: nextId++, name, ingredients, instructions, image: image || '' };
  recipes.push(recipe);
  res.status(201).json(recipe);
});

// PUT update recipe
app.put('/recipes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = recipes.findIndex(r => r.id === id);
  if (index === -1) return res.status(404).json({ error: 'Recipe not found' });

  const { name, ingredients, instructions, image } = req.body;
  recipes[index] = { ...recipes[index], name, ingredients, instructions, image: image || recipes[index].image };
  res.json(recipes[index]);
});

// DELETE recipe
app.delete('/recipes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  recipes = recipes.filter(r => r.id !== id);
  res.status(204).send();
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});