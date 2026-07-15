import { motion } from 'framer-motion';

// Animated horizontal bar chart. data: [{ label, value }]
export default function ProjectChart({ title, data, unit = '', maxOverride }) {
  const max = maxOverride || Math.max(...data.map((d) => d.value));

  return (
    <div className="glass-card rounded-sm p-8">
      {title && (
        <h3 className="font-mono text-xs text-[#76B900] tracking-wider mb-8 uppercase">{title}</h3>
      )}
      <div className="space-y-6">
        {data.map((d, i) => (
          <div key={d.label}>
            <div className="flex justify-between mb-2.5">
              <span className="text-sm text-[#A0A0A0]">{d.label}</span>
              <span className="font-mono text-xs text-[#76B900]">{d.value}{unit}</span>
            </div>
            <div className="h-2.5 bg-[#1E1E1E] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(d.value / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #76B900 0%, #8FD000 100%)',
                  boxShadow: '0 0 8px rgba(118,185,0,0.5)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}