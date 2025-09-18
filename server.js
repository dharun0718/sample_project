// server.js
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello from Docker! i push new code to git time 11:16am'));
app.listen(3000, () => console.log('App running on port 3000'));
