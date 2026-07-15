// Decorative node/edge graph illustration — echoes the Neo4j graph-DB
// theme visually. Purely decorative, aria-hidden.
export default function NetworkIllustration({ className }) {
  const nodes = [
    [40, 40], [160, 20], [280, 60], [100, 120], [220, 140], [60, 180], [260, 190],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [3, 5], [4, 6], [1, 4]];

  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#76B900" strokeOpacity="0.25" strokeWidth="1"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 3.5}
          fill="#76B900" fillOpacity={i % 3 === 0 ? 0.75 : 0.4}
        />
      ))}
    </svg>
  );
}
