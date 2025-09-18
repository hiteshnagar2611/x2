import React from 'react';
import { NewsArticle } from '../types';

interface NewsFeedProps {
  articles: NewsArticle[];
}

const NewsFeed: React.FC<NewsFeedProps> = ({ articles }) => {
    if (articles.length === 0) {
        return <p className="text-slate-400">No recent news found.</p>;
    }
  return (
    <ul className="space-y-3">
      {articles.map((article, index) => (
        <li key={index} className="border-l-4 border-blue-500 pl-4 py-1">
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:bg-slate-700/50 rounded-r-md p-1 -m-1">
            <h3 className="font-semibold text-white leading-tight">{article.headline}</h3>
            <p className="text-sm text-slate-300">{article.summary}</p>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NewsFeed;
