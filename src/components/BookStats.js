
import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

function BookStats({ books }) {
  const authorStats = books.reduce((acc, book) => {
    acc[book.author] = (acc[book.author] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(authorStats).map(([name, count]) => ({
    name,
    count
  }));

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="count" fill="#69b9eeff" />
    </BarChart>
  );
}
export default BookStats;