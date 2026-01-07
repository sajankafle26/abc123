const express = require('express');
const router = express.Router();

// Mock data
let posts = [
  { id: 1, title: 'The Future of AI', category: 'Technology' },
  { id: 2, title: '10 Tips for a Healthy Lifestyle', category: 'Health' },
  { id: 3, title: 'Top Travel Destinations in 2024', category: 'Lifestyle' }
];

// GET all posts
router.get('/', (req, res) => {
  
  res.json(posts);
});

// GET posts by category
router.get('/:categoryName', (req, res) => {
  const { categoryName } = req.params;
  const filteredPosts = posts.filter(
    post => post.category.toLowerCase() === categoryName.toLowerCase()
  );
  res.json(filteredPosts);
});

// GET post by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  res.json(post);
});

// CREATE new post
router.post('/', (req, res) => {
  const { title, category } = req.body;

  const newPost = {
    id: posts.length + 1,
    title,
    category
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// UPDATE post
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, category } = req.body;

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  post.title = title ?? post.title;
  post.category = category ?? post.category;

  res.json(post);
});

// DELETE post
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  res.json({ message: 'Post deleted successfully' });
});

module.exports = router;
