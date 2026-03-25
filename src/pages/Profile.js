
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Regist.css';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success('تم تسجيل الخروج بنجاح');
    navigate('/');
  };

  if (!user) {
    return <div className="loading">جاري التحميل...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          <span>{user.name.charAt(0).toUpperCase()}</span>
        </div>
        
        <h1>{user.name}</h1>
        <p className="profile-email">{user.email}</p>
        
        <div className="profile-stats">
          <div className="stat">
            <span className="stat-number">0</span>
            <span className="stat-label">كتب مقروءة</span>
          </div>
          <div className="stat">
            <span className="stat-number">0</span>
            <span className="stat-label">كتب مفضلة</span>
          </div>
          <div className="stat">
            <span className="stat-number">0</span>
            <span className="stat-label">تقييمات</span>
          </div>
        </div>
        
        <button onClick={handleLogout} className="logout-btn">
          تسجيل خروج
        </button>
      </div>
    </div>
  );
}

export default Profile;