
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';
import ExportButton from '../components/Exportbutton';

import axios from 'axios';
import './Bookdet.css';
import {
  FacebookShareButton,

  WhatsappShareButton,
} from 'react-share';
import { FaFacebook, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import PrintButton from '../components/PrintButton'; 

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const shareUrl = window.location.href;

  useEffect(() => {
    axios.get(`https://www.googleapis.com/books/v1/volumes/${id}`)
      .then(response => setBook(response.data));
  }, [id]);

if (!book) return <SkeletonLoader   count={1}/>;

  return (
    <div className="book-details">
   
         <ExportButton className='export-buttons ' book={book} />
      <img src={book.volumeInfo.imageLinks?.thumbnail} alt={book.volumeInfo.title} />
      
    
      <div className="book-info">
        <h1>{book.volumeInfo.title}</h1>
        <h3>{book.volumeInfo.authors?.join(', ')}</h3>
        <p>{book.volumeInfo.description}</p>
        <p>عدد الصفحات: {book.volumeInfo.pageCount}</p>
        <p>الناشر: {book.volumeInfo.publisher}</p>
        
      
        <div className="share-buttons">
          <h3>مشاركة الكتاب:</h3>
          <div className="share-icons">
            <FacebookShareButton url={shareUrl}>
              <FaFacebook size={32} color="#1877F2" />
              <span>فيسبوك</span>
            </FacebookShareButton>
            
           
            
            <WhatsappShareButton url={shareUrl}>
              <FaWhatsapp size={32} color="#25D366" />
              <span>واتساب</span>
            </WhatsappShareButton>
          </div>
        </div>

    
        <PrintButton />
      </div>
    </div>
  );
}

export default BookDetails;