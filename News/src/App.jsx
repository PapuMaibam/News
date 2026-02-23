import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = async () => {
    try {
      const response = await fetch(
        "https://api.spaceflightnewsapi.net/v4/articles"
      );
      const data = await response.json();
      setArticles(data.results);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="container">
      <h1 className="title">3D News Reader</h1>

      {loading ? (
        <h2>Loading Articles...</h2>
      ) : (
        <div className="grid">
          {articles.map((article) => (
            <div key={article.id} className="card">
              <img src={article.image_url} alt={article.title} />
              <div className="card-content">
                <h3>{article.title}</h3>
                <p>{article.summary.slice(0, 120)}...</p>
                <a href={article.url} target="_blank" rel="noreferrer">
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;