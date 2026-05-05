import BlogSection from '../components/BlogSection';

function NewsPage({ news }) {
  return (
    <main className="route-page">
      <BlogSection data={news} standalone />
    </main>
  );
}

export default NewsPage;
