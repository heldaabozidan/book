
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Regist.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!email || !password) {
      toast.error('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
     
      localStorage.setItem('user', JSON.stringify({ 
        id: user.id, 
        name: user.name, 
        email: user.email 
      }));
      toast.success(`مرحباً ${user.name}!`);
      navigate('/'); 
    } else {
      toast.error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>تسجيل الدخول</h1>
        
        <form onSubmit={handleSubmit}>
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
          </div>

          <button type="submit" className="auth-btn">
            دخول
          </button>
        </form>

        <p className="auth-link">
          ليس لديك حساب؟ <Link to="/register">إنشاء حساب جديد</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;