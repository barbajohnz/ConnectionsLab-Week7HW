import express from 'express';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

let app = express();
let PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Middleware to serve static files
app.use(express.static('public'));

// Set up lowdb
let adapter = new JSONFile('db.json');
let db = new Low(adapter, { moods: [] });

// Read the database
await db.read();

// Route 2: POST to "/new-data"
app.post('/new-data', async (req, res) => {
  console.log('Received mood data:', req.body);
  
  // Add the new mood to the database
  db.data.moods.push(req.body);
  
  // Write to the database file
  await db.write();
  
  // Send response back to client
  res.json({ 
    message: 'Mood successfully stored!',
    data: req.body 
  });
});

// Route 3: GET from "/data"
app.get('/data', async (req, res) => {
  // Read from database
  await db.read();
  
  // Send all moods back to client
  res.json(db.data.moods);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});