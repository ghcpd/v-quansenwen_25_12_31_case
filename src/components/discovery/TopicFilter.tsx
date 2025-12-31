import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

interface TopicFilterProps {
  topics: string[];
}

export const TopicFilter: React.FC<TopicFilterProps> = ({ topics }) => {
  const [searchParams] = useSearchParams();
  const activeTag = searchParams.get('tag');

  return (
    <div className="bg-white rounded-lg shadow-card p-4 mb-6">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <Link
          to="/"
          className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
            !activeTag
              ? 'bg-primary-500 text-white'
              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
          }`}
        >
          All
        </Link>
        {topics.map((topic) => (
          <Link
            key={topic}
            to={`/?tag=${encodeURIComponent(topic)}`}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              activeTag === topic
                ? 'bg-primary-500 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            {topic}
          </Link>
        ))}
      </div>
    </div>
  );
};
