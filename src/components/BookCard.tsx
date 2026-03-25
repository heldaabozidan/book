// components/BookCard.tsx
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { useReadingList } from '../hooks/useReadingList';
import { motion } from 'framer-motion';
import { Book } from '../types';






interface BookCardProps {
  book: Book;
}



function BookCard({ book }: BookCardProps) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const { readingList, updateStatus, statuses } = useReadingList();
  
  const bookStatus = readingList.find(item => item.id === book.id)?.status;

  const handleAddToCart = () => {
    addToCart(book);
    navigate('/cart');
  };

  const handledtail = () => {
    navigate(`/book/${book.id}`);
  };

  return (
     <motion.div 
      initial={{ opacity: 0, y: 20 }}     
      animate={{ opacity: 1, y: 0 }}       
      whileHover={{ scale: 1.05 }}        
      transition={{ duration: 0.3 }}      
      className="book-card"
    >
   
      <img onClick={handledtail} src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>${book.price}</p>
      
      <div className="reading-status">
       
<select 
  value={bookStatus || 'unread'} 
  onChange={(e) => updateStatus(book.id, e.target.value as 'unread' | 'reading' | 'completed')}
>
  <option value="unread">📚 {statuses.unread}</option>
  <option value="reading">📖 {statuses.reading}</option>
  <option value="completed">✅ {statuses.completed}</option>
</select>
      </div>
      
      <button onClick={handleAddToCart}>🛒 أضف للسلة</button>
        </motion.div>
   
  );
}

export default BookCard;