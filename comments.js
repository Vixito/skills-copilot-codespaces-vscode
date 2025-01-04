// Create web server

const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const comments = [
  { username: 'Alice', comment: 'I am Alice' },
  { username: 'Bob', comment: 'I am Bob' },
  { username: 'Charlie', comment: 'I am Charlie' }
];

app.use(bodyParser.json());

app.get('/comments', (req, res) => {
  res.json(comments);
});

app.post('/comments', (req, res) => {
  const newComment = req.body;
  comments.push(newComment);
  res.json(newComment);
});

app.listen(4001, () => {
  console.log('Server is running on http://localhost:4001');
});

// Run the server with `node comments.js`

// Now we can fetch and post comments from the server

// Fetch comments
fetch('http://localhost:4001/comments')
  .then(response => response.json())
  .then(comments => console.log(comments));

// Post a comment
fetch('http://localhost:4001/comments', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ username: 'Dan', comment: 'I am Dan' })
})
  .then(response => response.json())
  .then(newComment => console.log(newComment));

// The server is now running on `http://localhost:4001` and we can fetch and post comments to it. 
// The comments are stored in the server's memory, so they will be lost when the server is restarted. 
// In the next chapter, we will learn how to store the comments in a database so that they persist between server restarts. 
// We will also learn how to add authentication to the server so that only authenticated users can post comments. 
// This will prevent abuse, as it will not be possible to post comments without being logged in. 
// We will also learn how to deploy the server to the internet so that it can be accessed from anywhere. 
// Finally, we will learn how to create a frontend for the server, so that users can interact with it through a web page. 
// This will allow users to view comments and post new comments through a web interface. 
// We will also learn how to use React to create a more dynamic interface that updates in real-time as new comments are posted. 
//