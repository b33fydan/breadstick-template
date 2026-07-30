// src/canvas/chrome/NodeShell.jsx — presentational Cube Flame shell.
// Chrome only: header, status, ports, delete slot. Bodies stay free-form per
// node. No React Flow state access, no context — everything arrives as props.
//
// NOTE: nodeChrome.css is deliberately NOT imported here yet. The wiring agent
// that lands the first migrated node adds `import './nodeChrome.css';` below
// (or imports it once from CanvasView.jsx) — until then the kit ships inert.
import { Fragment } from 'react';
import { Handle, Position } from '@xyflow/react';
import { NODE_ICONS, iconByName, nodeIcon } from './nodeIcons.js';

// Renders a tinted pixelarticons icon chip for a registered node type.
// dangerouslySetInnerHTML is safe here: markup comes from a static MIT icon
// pack inlined at build time, never from user or network input.
export function NodeIcon({ type, name }) {
  const svg = name ? iconByName(name) : nodeIcon(type);
  return <span className="ns-icon" dangerouslySetInnerHTML={{ __html: svg }} />;
}

export function NsActions({ className = '', children, ...rest }) {
  return (
    <div className={`ns-actions ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

export function NsButton({ primary = false, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      className={`ns-btn${primary ? ' ns-btn-primary' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

export function NsSection({ title, className = '', children }) {
  return (
    <div className={`ns-section ${className}`.trim()}>
      {title && <div className="ns-section-label">{title}</div>}
      {children}
    </div>
  );
}

const PILL_STATE_CLASS = { ready: ' is-ready', done: ' is-done', error: ' is-error' };

export default function NodeShell({
  type,
  accent,
  icon,
  title,
  descriptor,
  status = 'idle',
  metric,
  ports = [],
  deletable = false,
  onDelete,
  className = '',
  style,
  headerExtra,
  children,
}) {
  const statusKey = String(status).toLowerCase();
  const shellClass = [
    'cv-node',
    'ns',
    statusKey === 'running' ? 'running' : '',
    statusKey === 'done' ? 'done' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const showDelete = deletable && typeof onDelete === 'function';

  return (
    <div className={shellClass} style={{ '--node-accent': accent, ...style }}>
      {/* Same markup as CanvasView.jsx's NodeDeleteBtn so the existing
          .cv-delete-btn hover-reveal + theme hooks keep working; the shell
          takes a callback instead of reading CanvasCtx (chrome stays pure). */}
      {showDelete && (
        <button
          className="cv-delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete node"
        >
          x
        </button>
      )}

      {ports.map((port) => {
        const side = port.side === 'right' ? 'right' : 'left';
        const offset = port.top ? { top: port.top } : undefined;
        return (
          <Fragment key={port.id}>
            <Handle
              type={side === 'left' ? 'target' : 'source'}
              position={side === 'left' ? Position.Left : Position.Right}
              id={port.id}
              className="ns-handle"
              style={offset}
            />
            {port.label && (
              <span className={`ns-port-label ns-port-label--${side}`} style={offset}>
                {port.label}
              </span>
            )}
          </Fragment>
        );
      })}

      <div className={`ns-header${showDelete ? ' ns-header--deletable' : ''}`}>
        <NodeIcon type={type} name={icon || NODE_ICONS[type]} />
        <div className="ns-id">
          <span className="ns-title">{title}</span>
          {descriptor && <span className="ns-desc">{descriptor}</span>}
        </div>
        {headerExtra}
        <div className="ns-cluster">
          {metric != null && metric !== '' && <span className="ns-metric">{metric}</span>}
          <span className={`ns-pill${PILL_STATE_CLASS[statusKey] || ''}`}>
            {String(status).toUpperCase()}
          </span>
        </div>
      </div>

      <div className="ns-body">{children}</div>
    </div>
  );
}
