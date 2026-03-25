// pages/Books.tsx
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { CartContext } from '../context/CartContext';
import { Book } from '../types';
import VoiceSearch from '../components/VoiceSearch';
import SkeletonLoader from '../components/SkeletonLoader';
import'./books.css';
import { count } from 'node:console';



function Books() {
  const [books, setBooks] = useState<Book[]>([]);
 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('harry+potter');
  const categories = ['programming', 'fiction', 'science', 'history', 'children'];
  const { addToCart } = useContext(CartContext);
  
  const searchBooks = () => {
    setLoading(true);
    axios.get(`https://www.googleapis.com/books/v1/volumes?q=${searchTerm}`)
      .then(response => {
        const formattedBooks: Book[] = response.data.items.map((item: any) => ({
          id: item.id,
          title: item.volumeInfo.title,
          author: item.volumeInfo.authors?.[0] || 'غير معروف',
          price: Math.floor(Math.random() * 50) + 10,
          image: item.volumeInfo.imageLinks?.thumbnail || 'placeholder.jpg'
        }));
        setBooks(formattedBooks);
        localStorage.setItem('books', JSON.stringify(formattedBooks));
        setLoading(false);
      })
      .catch(() => {
        setError('فشل تحميل الكتب');
        setLoading(false);
      });
  };

  const handleVoiceSearch = (text: string) => {
    setSearchTerm(text);
    searchBooks();
  };

  useEffect(() => {
    searchBooks();
  }, []);

  if (loading) {
    return <SkeletonLoader count={4} />;  
  }
  if (error) return <div>{error}</div>;

  return (
    <div>
    
      
    
      
      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث عن كتاب..."
        />
        <button onClick={searchBooks}>🔍 بحث</button>
        <VoiceSearch onSearch={handleVoiceSearch} />
      </div>

      <div className="categories">
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => {
              setSearchTerm(cat);
              searchBooks();
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="books-grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Books;