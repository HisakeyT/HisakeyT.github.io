import { Card } from './Card';
import type { ListItem } from '../../types/top';

export function ItemCard({ title, description, tags, link }: ListItem) {
  return (
    <Card>
      <h3 className="text-base font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <div className="text-gray-600 leading-relaxed mt-3 space-y-3">
        {description.split('\n\n').map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {tags && (
        <ul className="flex flex-wrap gap-2 mt-4" aria-label="好きな作品・アーティスト">
          {tags.map(tag => (
            <li key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {link && (
        <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-sm text-blue-700 underline underline-offset-4 hover:text-blue-900">
          {link.label}
        </a>
      )}
    </Card>
  );
}
