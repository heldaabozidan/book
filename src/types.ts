// types.ts


export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  image: string;
  description?: string;      // اختياري
  pageCount?: number;        // اختياري
  publisher?: string;        // اختياري
}


// نوع العنصر في السلة (يضيف كمية)
export interface CartItem extends Book {
  quantity: number;
}

// نوع المستخدم
export interface User {
  id: number;
  name: string;
  email: string;
}

// نوع عنصر قائمة القراءة
export interface ReadingItem {
  id: string;
  status: 'unread' | 'reading' | 'completed';
}

// نوع الإحصائيات
export interface BookStats {
  totalBooks: number;
  totalAuthors: number;
  averagePrice: number;
}