const express = require('express');
const allBooks = require('./AllBooks').AllBooks;
const cors = require('cors')
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/AllBooks', (req, res)=>{
    if (allBooks && allBooks.length > 0)
    {
        res.setHeader('Content-Type', 'application/json');
        res.json(allBooks);
    } 
    else {
        res.status(404).json({ error: 'No books found' });  // מחזיר שגיאה אם אין ספרים
      }
})

app.post('/api', (req, res)=>{
    let newBook = {...req.body}
    let currentMax = Math.max(...allBooks.map(o => o.code));
    newBook.code = ++currentMax;
    allBooks.push(newBook)
    res.send(newBook);
})

app.listen(port, ()=> {console.log('example app listen on port ${port}')})