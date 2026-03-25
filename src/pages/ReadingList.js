
import { useState, useEffect } from 'react';
import { useReadingList } from '../hooks/useReadingList';
import BookCard from '../components/BookCard';

function ReadingList() {
  const { readingList } = useReadingList();
  const [books, setBooks] = useState([]);

  useEffect(() => {
  
    const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
   
    const readingBooks = allBooks.filter(book => 
      readingList.some(item => item.id === book.id)
    );
    
    setBooks(readingBooks);
  }, [readingList]);

  return (
    <div className="reading-list">
      <h1>📚 قائمة القراءة</h1>
      
      {books.length === 0 ? (
        <p>لا توجد كتب في قائمة القراءة</p>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ReadingList;