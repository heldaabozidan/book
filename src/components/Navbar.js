
import React from 'react';
import { Link } from 'react-router-dom';
import '../components/Style.css';
import { motion } from 'framer-motion';
import './Navbar.css';




function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));

  
  return (
    <nav>
      <h2>📚 متجر الكتب</h2>
      <div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/">الرئيسية</Link>
        </motion.div>
       
        <Link to="/books">الكتب</Link>
        <Link to="/cart">السلة</Link>
        <Link to="/reading-list">📚 قائمة القراءة</Link>
        <Link to="/stats">📊 إحصائيات</Link>
        <Link to="/profile"> المفضلة</Link>
        
        {user ? (
          <Link to="/profile">مرحباً {user.name}</Link>
        ) : (
          <>
            <Link to="/login">تسجيل دخول</Link>
            <Link to="/register" className="btn-register">إنشاء حساب</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;