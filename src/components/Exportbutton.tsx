
import { Book } from '../types';

interface ExportButtonProps {
  books: Book[];
   className?: string; 
}

function ExportButton({ books }: ExportButtonProps) {
  const exportAsJSON = () => {
    const dataStr = JSON.stringify(books, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'books.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportAsCSV = () => {
    const headers = ['العنوان', 'المؤلف', 'السعر'];
    const rows = books.map(book => [book.title, book.author, book.price]);
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'books.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="export-buttons">
      <button onClick={exportAsJSON}>📄 تصدير JSON</button>
      <button onClick={exportAsCSV}>📊 تصدير CSV</button>
    </div>
  );
}

export default ExportButton;