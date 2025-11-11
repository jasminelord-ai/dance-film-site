
import Section from '@/components/Section'
import { site } from '@/site.config'

export default function AboutPage() {
  return (
    <Section id="about" title="About the Film">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <p className="leading-relaxed text-base text-textmuted">{site.synopsis}</p>
          {site.directorStatement && (
            <div className="mt-6 p-5 rounded-2xl border border-line bg-[#0e0e12]">
              <div className="text-sm uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                Director&apos;s Statement
              </div>
              <p className="mt-2 leading-relaxed text-base text-textmuted">{site.directorStatement}</p>
            </div>
          )}
        </div>
        <aside>
          {site.screenings?.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--accent)' }}>Screenings</div>
              <ul className="space-y-3">
                {site.screenings.map((s, i) => (
                  <li key={i} className="text-sm">
                    <div className="font-medium text-white">{s.where}</div>
                    <div className="text-textmuted">{s.when}</div>
                    <div className="text-textsubtle">{s.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </Section>
  )
}
