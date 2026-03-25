
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Regist.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

  
    if (!name || !email || !password) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('كلمة المرور غير متطابقة');
      return;
    }

    if (password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    
    const emailExists = users.find(u => u.email === email);
    if (emailExists) {
      toast.error('البريد الإلكتروني مستخدم بالفعل');
      return;
    }

    
    const newUser = {
      id: Date.now(),
      name,
      email,
      password
    };

    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
   
    localStorage.setItem('user', JSON.stringify({ 
      id: newUser.id, 
      name: newUser.name, 
      email: newUser.email 
    }));
    
    toast.success('تم إنشاء الحساب بنجاح!');
    navigate('/'); 
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>إنشاء حساب جديد</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>الاسم الكامل</label>
            <input
              type="text"
              placeholder="أحمد محمد"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>كلمة المرور</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <small>يجب أن تكون 6 أحرف على الأقل</small>
          </div>

          <div className="form-group">
            <label>تأكيد كلمة المرور</label>
            <input
              type="password"
              placeholder="********"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-btn">
            إنشاء حساب
          </button>
        </form>

        <p className="auth-link">
          لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;