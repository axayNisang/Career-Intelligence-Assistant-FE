import type { Citation as CitationModel } from '../../types';

interface CitationProps {
  citations: CitationModel[];
}

export const Citation = ({ citations }: CitationProps) => {
  if (citations.length === 0) {
    return null;
  }

  return (
    <div className="citations">
      <h3>Sources</h3>
      <div className="citations__list">
        {citations.map((citation, index) => (
          <article className="citation-card" key={`${citation.title}-${index}`}>
            <div>
              <p className="citation-card__source">{citation.jobId ?? citation.source}</p>
              <p className="citation-card__title">{citation.title}</p>
            </div>
            <div className="citation-card__sections">
              {citation.sections.map((section) => (
                <span key={section}>{section}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
