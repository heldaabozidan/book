
function PrintButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <button onClick={handlePrint} className="print-button">
      🖨️ طباعة تفاصيل الكتاب
    </button>
  );
}

export default PrintButton; 