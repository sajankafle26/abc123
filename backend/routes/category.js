const express = require('express');
const app = express();
const router = express.Router();
app.use(express.json());
// Mock data for categories
let categories = [
  { id: 1, name: 'Technology' },
  { id: 2, name: 'Health' },
  { id: 3, name: 'Lifestyle' }
];
// Get all categories
router.get('/', (req, res) => {

  res.json(categories);
});

router.post('/', (req, res) => {
  const { name } = req.body;
  const newcategory = {
    id: categories.length + 1,
    name
  };

  categories.push(newcategory);
  res.status(201).json(newcategory);
});


router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  categories = categories.filter(p => p.id !== id);
  res.json({ message: 'categories deleted successfully' });
});


router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;
  const categories = categories.find(p => p.id === id);
  if (!categories) {
    return res.status(404).json({ message: 'categories not found' });
  }
  categories.name = name ?? post.name;
  res.json(categories);
});
module.exports = router;