
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './cart.css';
import toast from 'react-hot-toast';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, total } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <div className="cart-header">
            <h1>🛒 سلة التسوق</h1>
            <p>تسوق بأمان وسهولة</p>
          </div>
          <div className="cart-content">
            <div className="empty-cart">
              <div className="empty-cart-icon">🛍️</div>
              <h2>السلة فارغة</h2>
              <p>أضف بعض المنتجات إلى سلة التسوق</p>
              <button className="continue-shopping-btn">
                متابعة التسوق
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1>🛒 سلة التسوق</h1>
          <p>لديك {cartItems.length} منتج في السلة</p>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="item-info">
                  <h3>{item.title}</h3>
                  <p className="item-price">${item.price}</p>
                </div>
                <div className="item-controls">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                    className="quantity-input"
                  />
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                    title="حذف المنتج"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>الإجمالي:</span>
            <span className="total-price">${total}</span>
          </div>
          <button className="checkout-btn">
            <span>💰</span>
            إتمام الشراء
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;