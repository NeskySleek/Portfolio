export function ProjectVisual({ index, color, title }: { index: number; color: string; title: string }) {
  return <div className={`project-visual visual-${index}`} style={{ "--project": color } as React.CSSProperties} role="img" aria-label={`Art-directed preview for ${title}`}>
    <div className="visual-grid"/><div className="visual-orbit"/><div className="visual-window"><div className="window-bar"><i/><i/><i/></div><div className="window-copy"><span>Selected interface</span><strong>{title}</strong></div><div className="window-shape"/></div><span className="visual-stamp">CASE / 0{index + 1}</span>
  </div>;
}
