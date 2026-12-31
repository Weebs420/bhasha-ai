import React, { useState } from 'react';
import {
  FileText,
  ExternalLink,
  Search,
  Layers,
} from 'lucide-react';
import {
  STRATEGY_MODULE_SUMMARIES,
  STRATEGY_PDF_DOCS,
} from '../data/strategyCatalog';

export function StrategyLibraryView() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [section, setSection] = useState<'pdfs' | 'modules'>('pdfs');

  const categories = ['All', 'UX & Psychology', 'Pricing & Monetization', 'Product Strategy', 'Marketing & Governance'];
  const q = search.trim().toLowerCase();

  const filteredPdfs = STRATEGY_PDF_DOCS.filter(
    (doc) =>
      (catFilter === 'All' || doc.category === catFilter) &&
      (!q || doc.title.toLowerCase().includes(q) || doc.category.toLowerCase().includes(q))
  );

  const filteredModules = STRATEGY_MODULE_SUMMARIES.filter(
    (mod) =>
      !q ||
      mod.title.toLowerCase().includes(q) ||
      mod.summary.toLowerCase().includes(q) ||
      mod.sourceFile.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-muted-light dark:text-muted-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search strategy PDFs, pricing frameworks, or UX models..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm"
          />
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
          <button
            type="button"
            onClick={() => setSection('pdfs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              section === 'pdfs' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
            }`}
          >
            PDF Docs ({STRATEGY_PDF_DOCS.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('modules')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              section === 'modules' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
            }`}
          >
            UX & Strategy Modules ({STRATEGY_MODULE_SUMMARIES.length})
          </button>
        </div>
      </div>

      {section === 'pdfs' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  catFilter === cat
                    ? 'bg-bhasha-dark text-white'
                    : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredPdfs.map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 hover:border-bhasha-primary transition-colors flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light">
                    <span>{doc.category}</span>
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-ink-light dark:text-ink-dark group-hover:text-bhasha-primary">
                    {doc.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-light dark:text-muted-dark">
                  <span>Open PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light">
                <Layers className="w-3.5 h-3.5" />
                <span className="font-mono">{mod.sourceFile}</span>
              </div>
              <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                {mod.title}
              </h3>
              <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                {mod.summary}
              </p>
              {mod.highlights.length > 0 && (
                <ul className="space-y-1 text-xs text-ink-light/85 dark:text-ink-dark/85 pt-1">
                  {mod.highlights.map((h, i) => (
                    <li key={i} className="truncate">• {h}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
