
import { useState, useEffect } from 'react';



export interface ReadingItem {
  id: string;
  status: 'unread' | 'reading' | 'completed';
}

export const statuses = {
  unread: 'لم أقرأ',
  reading: 'أقرأ الآن',
  completed: 'انتهيت'
} as const;

export type StatusType = keyof typeof statuses;

export function useReadingList() {
 
  const [readingList, setReadingList] = useState<ReadingItem[]>(() => {
    const saved = localStorage.getItem('readingList');
    return saved ? JSON.parse(saved) : [];
  });

  const updateStatus = (bookId: string, status: StatusType) => {
    setReadingList(prev => {
      const existing = prev.find(item => item.id === bookId);
      if (existing) {
        return prev.map(item =>
          item.id === bookId ? { ...item, status } : item
        );
      }
      return [...prev, { id: bookId, status }];
    });
  };

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return { readingList, updateStatus, statuses };
}