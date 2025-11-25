import Book from './Book';
/*function Books(props) {
    return (
        <ul>
        {props.books.map((b, ind) =>
        <Book key={b.code} {...b}></Book>)}
        </ul>
         )
        }
        export default Books;*/
        function Books({ books, setBooks, setTopBook }) {
            const handleRate = (code, value) => {
              const updatedBooks = books.map(book =>
                book.code === code
                  ? {
                      ...book,
                      rating: book.rating + value,
                      ratingsNum: book.ratingsNum + 1,
                    }
                  : book
              );
          
              setBooks(updatedBooks);
          
              const top = [...updatedBooks].sort((a, b) =>
                (b.rating / (b.ratingsNum || 1)) - (a.rating / (a.ratingsNum || 1))
              ).slice(0, 3);
          
              setTopBook(top);
            };
          
            return (
              <ul>
                {books.map((b) => (
                  <li key={b.code}>
                    <Book
                      {...b}
                      onRate={(newRating) => handleRate(b.code, newRating)}
                    />
                  </li>
                ))}
              </ul>
            );
          }
          
          export default Books;