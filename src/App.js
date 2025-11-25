//import logo from './logo.svg';
import './App.css';
import Book from './components/Book';
import Books from './components/Books';
import Home from './components/Home';
import categoriesTypes from './categories'; 
import AddBook from './components/AddBook';  
import TopBooks from './components/TopBooks';    
import {useState, useEffect} from 'react';
import { BrowserRouter } from 'react-router-dom'; 
import {Route, Routes, Link} from 'react-router-dom';
import ReactDOM from 'react-dom/client'; 

function App() {
   // const [books, setBooks] = useState([{name:"yosifun", price:43, amount:35, precentToPay:1, categories:[categoriesTypes.history], rating:0, ratingsNum:1},
  //{name:"yozavad", price:76, amount:63, precentToPay:1, categories:[categoriesTypes.other], rating:0, ratingsNum:1}])
  const [topBooks, setTopBook] = useState([]);
  const [books, setBooks] = useState([]);
  useEffect(() => {
    (async function() {
    const res = await fetch('http://localhost:3000/api/AllBooks');
    const data = await res.json();
    console.log(data);
    setBooks(data);
    })()}, [])
    
  return (
    <>
    {/* <ol>
      {books.map((book, index) => (<li key={index}><Book 
        books={books} 
        setBooks={setBooks} 
        topBooks={topBooks}
        setTopBook={setTopBook}
      {...book} /></li>))}
    </ol>
    <AddBook books={books} setBooks={setBooks}></AddBook>
    <TopBooks topBooks={topBooks} setTopBook={setTopBook}></TopBooks> */}
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/books">Books</Link></li>
          <li><Link to="/newBook">Create book</Link></li>
        </ul>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books books={books} />} />
        <Route path="/newBook" element={<AddBook setBooks={setBooks}/>} />
      </Routes>
   </>
  );























}
Book.defaultProps = {writer: "anonymous"}
export default App;