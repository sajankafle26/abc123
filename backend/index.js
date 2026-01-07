const express = require('express');
const app = express();
const port = 3000;  
const cors = require('cors');
app.use(cors());
app.use(express.json());

app.use('/api/categories', require('./routes/category'));
app.use('/api/posts', require('./routes/post'));
//Login
app.use('/api/auth', require('./routes/auth'));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

