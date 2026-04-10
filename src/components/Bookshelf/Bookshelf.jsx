import { useState } from 'react';

const Bookshelf = () => {
  // State for the list of books
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]);

  // State for the new book form
  const [newBook, setNewBook] = useState({ title: '', author: '' });

  // Handle input changes in the form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Update the specific field in newBook object
    setNewBook({ ...newBook, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    // Add the new book to the list
    setBooks([...books, newBook]);
    // Reset the form fields
    setNewBook({ title: '', author: '' });
  };

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        {/* Controlled form */}
        <form onSubmit={handleSubmit}>
          <label>
            Title:
            <input
              type="text"
              name="title"
              value={newBook.title}
              onChange={handleInputChange}
            />
          </label>
          <label>
            Author:
            <input
              type="text"
              name="author"
              value={newBook.author}
              onChange={handleInputChange}
            />
          </label>
          <button type="submit">Add Book</button>
        </form>
      </div>

      <div className="bookCardsDiv">
        <h3>Bookshelf</h3>
        {/* Display all books */}
        {books.map((book, index) => (
          <div key={index} className="bookCard">
            <h4>{book.title}</h4>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;
