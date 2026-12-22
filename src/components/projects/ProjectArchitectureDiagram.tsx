import type { Project } from '../../types/content'

interface Props {
  project: Project
}

type Node = { label: string; kind: 'ui' | 'api' | 'data' | 'service' }

function inferNodes(project: Project): Node[] | null {
  const a = project.architecture ?? []
  if (a.length < 2) return null
  // Only render for projects where we have explicit architecture steps in portfolio data.
  if (project.slug === 'loan-default-prediction') {
    return [
      { label: 'User / Browser', kind: 'ui' },
      { label: 'React + Vite UI', kind: 'ui' },
      { label: 'FastAPI backend', kind: 'api' },
      { label: 'scikit-learn model', kind: 'data' },
    ]
  }
  if (project.slug === 'smart-tv-movie-explorer') {
    return [
      { label: 'User / TV remote', kind: 'ui' },
      { label: 'React + Vite UI', kind: 'ui' },
      { label: 'FastAPI backend', kind: 'api' },
      { label: 'TMDB API + SQLite', kind: 'service' },
    ]
  }
  if (project.slug === 'vachik-voicelab') {
    return [
      { label: 'User / Browser', kind: 'ui' },
      { label: 'Web UI (Telugu text)', kind: 'ui' },
      { label: 'FastAPI TTS endpoint', kind: 'api' },
      { label: 'ONNX Runtime + WAV audio', kind: 'data' },
    ]
  }
  return null
}

const kindStyle: Record<Node['kind'], { fill: string; stroke: string; text: string }> = {
  ui: { fill: '#eef2ff', stroke: '#a5b4fc', text: '#312e81' },
  api: { fill: '#ecfeff', stroke: '#67e8f9', text: '#155e75' },
  data: { fill: '#f5f3ff', stroke: '#c4b5fd', text: '#5b21b6' },
  service: { fill: '#eff6ff', stroke: '#93c5fd', text: '#1e40af' },
}

export function ProjectArchitectureDiagram({ project }: Props) {
  const nodes = inferNodes(project)
  const steps = project.architecture ?? []
  if (!nodes || steps.length === 0) return null

  const w = 900
  const h = 220
  const boxW = 170
  const boxH = 64
  const y = 78
  const gap = (w - 80 - boxW * nodes.length) / Math.max(nodes.length - 1, 1)
  const xs = nodes.map((_, i) => 40 + i * (boxW + gap))

  return (
    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-labelledby="arch-heading">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Architecture</p>
      <h2 id="arch-heading" className="mt-2 text-xl font-semibold text-ink-900">Evidence-based system overview</h2>
      <p className="mt-2 text-sm text-ink-600">
        Diagram based on the documented architecture for this project. Only components supported by local portfolio/source evidence are shown.
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/60">
        <svg viewBox={`0 0 ${w} ${h}`} className="min-w-[680px] w-full h-auto" role="img" aria-label={`${project.title} architecture diagram`}>
          <defs>
            <marker id={`arrow-${project.slug}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L9,3 L0,6 Z" fill="#64748b" />
            </marker>
          </defs>
          {nodes.map((node, i) => {
            const x = xs[i]
            const s = kindStyle[node.kind]
            return (
              <g key={node.label}>
                <rect x={x} y={y} width={boxW} height={boxH} rx={14} fill={s.fill} stroke={s.stroke} />
                <text x={x + boxW / 2} y={y + 30} textAnchor="middle" className="text-[12px]" fill={s.text} style={{ fontWeight: 600 }}>
                  {node.label}
                </text>
                <text x={x + boxW / 2} y={y + 48} textAnchor="middle" className="text-[10px]" fill="#475569">
                  {node.kind === 'ui' ? 'Interface' : node.kind === 'api' ? 'API / Backend' : node.kind === 'data' ? 'Model / Data' : 'External / Storage'}
                </text>
                {i < nodes.length - 1 && (
                  <line
                    x1={x + boxW}
                    y1={y + boxH / 2}
                    x2={xs[i + 1] - 6}
                    y2={y + boxH / 2}
                    stroke="#64748b"
                    strokeWidth="1.5"
                    markerEnd={`url(#arrow-${project.slug})`}
                  />
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-ink-800">Documented flow (text equivalent)</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-600">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
