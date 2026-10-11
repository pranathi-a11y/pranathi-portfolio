export default function Visual({ id }: { id: string }) {
  if (id === 'shadowmesh') return (
    <div className="v v-sm">
      <div className="term" aria-label="Illustrative SSH session">
        <p><b>$</b> ssh root@honeypot</p><p><b>$</b> cat /etc/shadow</p><p className="hl"><b>#</b> bait file served</p><p><b>$</b> ls /root</p>
      </div>
      <div className="flow" aria-label="Pipeline"><span>Attacker</span><i>→</i><span>Cowrie</span><i>→</i><span>Normalise</span><i>→</i><span>Elasticsearch</span></div>
      <div className="flow"><span className="hl chip">Bait layer</span><i>↑ next session</i></div>
      <div className="tl" aria-hidden="true">{[0,1,2,3,4,5].map(i => <u key={i} className={i === 3 ? 'hl' : ''} />)}</div>
      <small>Illustration of the pipeline, not a screenshot</small>
    </div>)
  if (id === 'compass') return (
    <div className="v v-co">
      <div className="goal">Goal: <b>Backend developer</b></div>
      <div className="agents"><span>Strategic</span><span className="hl">Practical</span><span>Technical</span></div>
      <p className="pick">Highest-confidence response selected</p>
      <ol className="road" aria-label="Roadmap">{['Foundations', 'Build', 'Deploy', 'Interview'].map(s => <li key={s}>{s}</li>)}</ol>
      <small>Illustration of the workflow, not a screenshot</small>
    </div>)
  if (id === 'dental') return (
    <div className="v v-de">
      <div className="xr"><figure><img src="/sample-degraded.jpg" alt="Degraded dental X-ray sample from the repository" loading="lazy" /><figcaption>Degraded sample</figcaption></figure><figure><img src="/sample-bitewing.jpg" alt="Bitewing dental X-ray sample from the repository" loading="lazy" /><figcaption>Bitewing sample</figcaption></figure></div>
      <ol className="steps">{['Evidence', 'Enhance', 'Analyse', 'Report'].map((s, i) => <li key={s} className={i === 1 ? 'hl' : ''}>{s}</li>)}</ol>
      <small>Sample images from the repo; workflow strip is illustrative</small>
    </div>)
  return (
    <div className="v v-tn">
      <div className="roles">{['Founder', 'Builder', 'Mentor', 'Investor'].map(r => <span key={r}>{r}</span>)}</div>
      <ul className="docs">{['Government ID', 'Company registration', 'LinkedIn'].map(d => <li key={d}>{d}</li>)}</ul>
      <div className="life"><span>Draft</span><i>→</i><span>Pending</span><i>→</i><span className="hl">Approved</span><em>or Rejected</em></div>
      <p className="pick">Dashboard access needs approved verification</p>
      <small>Illustration of the verification flow, not a screenshot</small>
    </div>)
}
