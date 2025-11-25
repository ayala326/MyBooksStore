import './Book.css'
function TopBooks(props) {
    const { topBooks } = props;
    
    return (
        <>
        <h1>max ratings</h1>
      <ol>
        {topBooks.map((book, index) => (
          <li key={index}>
            <p>Name: {book.name}</p>
            <p>Price: {book.price}</p>
            <p>Amount: {book.amount}</p>
            <p>Categories: {book.categories}</p>
            <p>Rating: {book.rating}</p>
            <p>Ratings Number: {book.ratingsNum}</p>
          </li>
        ))}
      </ol>
      </>
    );
  }
  //<p>Categories: {book.categoriesType.join(", ")}</p>
  export default TopBooks;