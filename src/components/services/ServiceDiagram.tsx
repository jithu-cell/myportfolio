import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface DNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  detail: string;
}

interface Diagram {
  alt: string;
  nodes: DNode[];
  /** [from, to] node ids */
  edges: [string, string][];
}

const NODE_W = 132;
const NODE_H = 56;

const DIAGRAMS: Record<string, Diagram> = {
  /* 01 — CI/CD + IaC loop */
  '01': {
    alt: 'CI/CD pipeline: commit, build, test, Terraform plan, deploy, monitor, looping back to commit',
    nodes: [
      { id: 'commit', label: 'Commit', sub: 'Git push', x: 100, y: 80, detail: 'Every push triggers the pipeline, so changes are validated within minutes instead of at release time.' },
      { id: 'build', label: 'Build', sub: 'CI pipeline', x: 360, y: 80, detail: 'Reproducible builds produce versioned artifacts that are promoted unchanged through every environment.' },
      { id: 'test', label: 'Test', sub: 'Automated checks', x: 620, y: 80, detail: 'Automated tests gate each release, which keeps delivery fast without trading away reliability.' },
      { id: 'plan', label: 'Plan', sub: 'Terraform', x: 620, y: 240, detail: 'Infrastructure as Code (Terraform) previews exactly what will change before anything is applied.' },
      { id: 'deploy', label: 'Deploy', sub: 'Zero downtime', x: 360, y: 240, detail: 'Immutable infrastructure patterns allow zero-downtime rollouts and simple, predictable rollbacks.' },
      { id: 'monitor', label: 'Monitor', sub: 'Feedback loop', x: 100, y: 240, detail: 'Live signals flow back into the next commit, closing the loop between delivery and operations.' },
    ],
    edges: [['commit', 'build'], ['build', 'test'], ['test', 'plan'], ['plan', 'deploy'], ['deploy', 'monitor'], ['monitor', 'commit']],
  },

  /* 02 — Hosting & lifecycle */
  '02': {
    alt: 'Deployment topology: visitors reach a domain with SSL, which routes to a web app and an API, both observed by monitoring',
    nodes: [
      { id: 'visitor', label: 'Visitors', sub: 'Browser / client', x: 80, y: 160, detail: 'Real users and API clients arrive over HTTPS from anywhere in the world.' },
      { id: 'domain', label: 'Domain + SSL', sub: 'DNS & TLS', x: 260, y: 160, detail: 'Domain management and SSL configuration, so every request is encrypted and correctly routed.' },
      { id: 'web', label: 'Web App', sub: 'Staging → Prod', x: 450, y: 70, detail: 'Websites ship through a staging environment before being promoted to production-ready hosting.' },
      { id: 'api', label: 'API', sub: 'Cloud-native', x: 450, y: 250, detail: 'Cloud-native APIs are deployed and managed across their whole lifecycle, from staging to production.' },
      { id: 'monitor', label: 'Monitoring', sub: 'Uptime & logs', x: 640, y: 160, detail: 'Monitoring watches availability and performance so problems are caught before users notice them.' },
    ],
    edges: [['visitor', 'domain'], ['domain', 'web'], ['domain', 'api'], ['web', 'monitor'], ['api', 'monitor']],
  },

  /* 03 — Event-driven functions */
  '03': {
    alt: 'Serverless flow: an event goes through an API gateway to AWS Lambda or Azure Functions, then to a data store',
    nodes: [
      { id: 'event', label: 'Event', sub: 'HTTP / queue / cron', x: 80, y: 160, detail: 'Anything can be a trigger: an HTTP request, a queue message or a schedule.' },
      { id: 'gateway', label: 'API Gateway', sub: 'Routes triggers', x: 260, y: 160, detail: 'A managed entry point routes each event to the right function, with no servers to maintain.' },
      { id: 'lambda', label: 'AWS Lambda', sub: 'Auto-scales', x: 450, y: 70, detail: 'Lambda scales out per event and back to zero when idle, so you only pay for what runs.' },
      { id: 'azure', label: 'Azure Functions', sub: 'Pay per execution', x: 450, y: 250, detail: 'Azure Functions offer the same event-driven model with cost-effective, per-execution billing.' },
      { id: 'store', label: 'Data Store', sub: 'Managed services', x: 640, y: 160, detail: 'Results land in managed cloud services, keeping the whole architecture scalable and low-maintenance.' },
    ],
    edges: [['event', 'gateway'], ['gateway', 'lambda'], ['gateway', 'azure'], ['lambda', 'store'], ['azure', 'store']],
  },

  /* 04 — Docker → Kubernetes */
  '04': {
    alt: 'Container flow: Docker build, image registry, Kubernetes cluster scheduling three replica pods',
    nodes: [
      { id: 'build', label: 'Docker Build', sub: 'Portable images', x: 80, y: 160, detail: 'Applications are packaged with Docker into portable images that run identically everywhere.' },
      { id: 'registry', label: 'Registry', sub: 'Versioned images', x: 260, y: 160, detail: 'Versioned images are stored once, then pulled by any environment or cloud provider.' },
      { id: 'k8s', label: 'Kubernetes', sub: 'Orchestration', x: 450, y: 160, detail: 'Kubernetes schedules workloads, heals failures and rolls out updates for high availability.' },
      { id: 'pod1', label: 'Pod 1', sub: 'Replica', x: 640, y: 60, detail: 'Each pod is a secure, isolated execution environment with its own resource limits.' },
      { id: 'pod2', label: 'Pod 2', sub: 'Replica', x: 640, y: 160, detail: 'Replicas spread across nodes, so one failure never takes the service down.' },
      { id: 'pod3', label: 'Pod 3', sub: 'Replica', x: 640, y: 260, detail: 'More replicas can be added in seconds to scale with demand, then removed to save resources.' },
    ],
    edges: [['build', 'registry'], ['registry', 'k8s'], ['k8s', 'pod1'], ['k8s', 'pod2'], ['k8s', 'pod3']],
  },
};

interface Props {
  /** Service index, e.g. "01". */
  id: string;
}

export default function ServiceDiagram({ id }: Props) {
  const diagram = DIAGRAMS[id];
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState(diagram.nodes[0].id);
  const [load, setLoad] = useState(false);

  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const active = byId.get(activeId) ?? diagram.nodes[0];

  const select = (nodeId: string) => setActiveId(nodeId);

  return (
    <div className="svc-diagram">
      <svg viewBox="0 0 720 320" role="img" aria-label={diagram.alt} className="svc-diagram-svg">
        {/* edges (dashed, flowing) */}
        {diagram.edges.map(([from, to], i) => {
          const a = byId.get(from)!;
          const b = byId.get(to)!;
          return (
            <motion.line
              key={`${from}-${to}`}
              className="svc-edge"
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
            />
          );
        })}

        {/* data packets travelling along the edges (hidden under nodes at the ends) */}
        {!reduced &&
          diagram.edges.map(([from, to], i) => {
            const a = byId.get(from)!;
            const b = byId.get(to)!;
            const path = `M${a.x},${a.y} L${b.x},${b.y}`;
            const dur = load ? 0.9 : 2.8;
            const count = load ? 3 : 1;
            return Array.from({ length: count }, (_, k) => (
              <circle key={`${from}-${to}-${load}-${k}`} r={load ? 4.5 : 4} className="svc-packet">
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${(i * 0.35 + (k * dur) / count).toFixed(2)}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </circle>
            ));
          })}

        {/* nodes */}
        {diagram.nodes.map((n, i) => (
          <motion.g
            key={n.id}
            className={`svc-node${n.id === activeId ? ' is-active' : ''}`}
            tabIndex={0}
            role="button"
            aria-pressed={n.id === activeId}
            aria-label={`${n.label}: ${n.sub}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 + i * 0.07, duration: 0.45 }}
            onClick={() => select(n.id)}
            onMouseEnter={() => select(n.id)}
            onFocus={() => select(n.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                select(n.id);
              }
            }}
          >
            <rect x={n.x - NODE_W / 2} y={n.y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={12} />
            <text x={n.x} y={n.y - 3} textAnchor="middle" className="svc-node-label">
              {n.label}
            </text>
            <text x={n.x} y={n.y + 15} textAnchor="middle" className="svc-node-sub">
              {n.sub}
            </text>
          </motion.g>
        ))}
      </svg>

      <div className="svc-diagram-foot">
        <div className="svc-diagram-detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <strong>{active.label}</strong>
              <p>{active.detail}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className={`svc-load-btn${load ? ' is-on' : ''}`}
          aria-pressed={load}
          onClick={() => setLoad((v) => !v)}
        >
          <span className="svc-load-dot" aria-hidden="true" />
          Simulate load
        </button>
      </div>
    </div>
  );
}
