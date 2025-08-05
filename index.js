// index.js
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory data store
let items = [
  { id: 1, name: 'Laptop', description: 'High-performance laptop' },
  { id: 2, name: 'Phone', description: 'Smartphone with 5G' }
];
let nextId = 3;

// Root route: Returns "Hello World" message
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello World' });
});

// GET /items: Retrieve all items
app.get('/items', (req, res) => {
  res.status(200).json(items);
});

// GET /items/:id: Retrieve a single item by ID
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  const item = items.find(item => item.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.status(200).json(item);
});

// POST /items: Create a new item
app.post('/items', (req, res) => {
  const { name, description } = req.body;
  if (!name || !description || typeof name !== 'string' || typeof description !== 'string') {
    return res.status(400).json({ error: 'Name and description are required and must be strings' });
  }
  const newItem = { id: nextId++, name, description };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT /items/:id: Update an item by ID
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  const { name, description } = req.body;
  if (!name || !description || typeof name !== 'string' || typeof description !== 'string') {
    return res.status(400).json({ error: 'Name and description are required and must be strings' });
  }
  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  items[itemIndex] = { id, name, description };
  res.status(200).json(items[itemIndex]);
});

// DELETE /items/:id: Delete an item by ID
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const deletedItem = items.splice(itemIndex, 1)[0];
  res.status(200).json(deletedItem);
});

// Error handling for invalid routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});