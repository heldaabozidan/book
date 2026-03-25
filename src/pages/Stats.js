
import { useState, useEffect } from 'react';
import BookStats from '../components/BookStats';
import SkeletonLoader from '../components/SkeletonLoader';
import axios from 'axios';

function Stats() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    const savedBooks = localStorage.getItem('books');
    
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
      setLoading(false);
    } else {
     
      fetchBooks();
    }
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('https://www.googleapis.com/books/v1/volumes?q=programming');
      const formattedBooks = response.data.items.map(item => ({
        id: item.id,
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors?.[0] || 'غير معروف',
        price: Math.floor(Math.random() * 50) + 10,
        image: item.volumeInfo.imageLinks?.thumbnail || 'placeholder.jpg'
      }));
      setBooks(formattedBooks);
      localStorage.setItem('books', JSON.stringify(formattedBooks));
      setLoading(false);
    } catch (error) {
      console.error('فشل تحميل الكتب:', error);
      setLoading(false);
    }
  };

  if (loading) return <SkeletonLoader />;

  return (
    <div className="stats-page">
      <h1>📊 إحصائيات المكتبة</h1>
      
      {books.length === 0 ? (
        <p>لا توجد كتب لعرض الإحصائيات</p>
      ) : (
        <>
          <div className="stats-summary">
            <div className="stat-card">
              <h3>📚 عدد الكتب</h3>
              <p>{books.length}</p>
            </div>
            <div className="stat-card">
              <h3>✍️ عدد المؤلفين</h3>
              <p>{new Set(books.map(b => b.author)).size}</p>
            </div>
            <div className="stat-card">
              <h3>💰 متوسط السعر</h3>
              <p>${(books.reduce((sum, b) => sum + b.price, 0) / books.length).toFixed(2)}</p>
            </div>
          </div>
          
          <h2>📊 عدد الكتب لكل مؤلف</h2>
          <BookStats books={books} />
        </>
      )}
    </div>
  );
}

export default Stats;