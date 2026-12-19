import { AlertTriangle } from 'lucide-react';
import { PageHero } from './Sections.jsx';

export function LegalPage({ title, updated, sections }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="mb-10 flex gap-3 rounded-card border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900" role="note" data-testid="legal-template-notice">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p><strong>Template notice:</strong> this is a general template and must be reviewed by a qualified legal adviser before publication to make sure it reflects your actual practices and applicable UAE law.</p>
          </div>
          <p className="text-sm text-body">Last updated: {updated}</p>
          <div className="mt-8 space-y-10">
            {sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-xl font-bold sm:text-2xl">{s.h}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-body">
                  {s.p.map((t, i) => (Array.isArray(t) ? (
                    <ul key={i} className="list-disc space-y-1.5 pl-5">{t.map((li) => <li key={li}>{li}</li>)}</ul>
                  ) : <p key={i}>{t}</p>))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
