
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  
  const stats = {
    books: 10000,
    authors: 500,
    readers: 5000
  };


  const featuredBooks = [
    { id: 1, title: 'رياكت بالعربي', author: 'أحمد محمد', image: 'https://via.placeholder.com/200x300?text=React' },
    { id: 2, title: 'تطوير الويب', author: 'سارة علي', image: 'https://via.placeholder.com/200x300?text=Web' },
    { id: 3, title: 'بايثون للمبتدئين', author: 'محمد خالد', image: 'https://via.placeholder.com/200x300?text=Python' },
  ];

  return (
    <div className="home-container">
     
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            اكتشف عالم الكتب 
          </h1>
          <p className="hero-subtitle">
            آلاف الكتب في مكتبتنا الإلكترونية. ابحث، اقرأ، واستمتع بأفضل الكتب في جميع المجالات
          </p>
          <div className="hero-buttons">
            <Link to="/books" className="btn btn-primary">
              استعرض الكتب
            </Link>
            <Link to="/register" className="btn btn-secondary">
              انضم إلينا
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-books">
            📖 📚 📕
          </div>
        </div>
      </section>

   
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-number">{stats.books.toLocaleString()}+</div>
            <div className="stat-label">كتاب</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✍️</div>
            <div className="stat-number">{stats.authors}+</div>
            <div className="stat-label">مؤلف</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-number">{stats.readers.toLocaleString()}+</div>
            <div className="stat-label">قارئ</div>
          </div>
        </div>
      </section>

      
      <section className="featured-section">
        <h2 className="section-title">📖 كتب مميزة</h2>
        <div className="books-grid">
          {featuredBooks.map((book, index)=> (
            <motion.div
      key={book.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}  
      whileHover={{ scale: 1.05 }}
    >
            <Link to={`/book/${book.id}`} key={book.id} className="book-card-link">
              <div className="book-card-home">
              
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>
              </div>
            </Link>
              </motion.div>
          ))}
        </div>
        <div className="view-all">
          <Link to="/books" className="btn-view-all">
            عرض جميع الكتب →
          </Link>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">✨ مميزات مكتبتنا</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>بحث متقدم</h3>
            <p>ابحث عن كتبك المفضلة بسهولة</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛒</div>
            <h3>سلة مشتريات</h3>
            <p>أضف الكتب التي تريدها إلى سلتك</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>قائمة القراءة</h3>
            <p>نظم قراءاتك وسجل تقدمك</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>إحصائيات</h3>
            <p>تعرف على إحصائيات مكتبتك</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>انضم إلى مجتمع القراء</h2>
          <p>سجل الآن واستمتع بمزايا حصرية: قائمة قراءة، مفضلات، وإحصائيات شخصية</p>
          <Link to="/register" className="btn btn-primary">
            إنشاء حساب مجاني
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;