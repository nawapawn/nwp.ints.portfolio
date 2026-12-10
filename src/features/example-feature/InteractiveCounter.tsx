import { useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { Button } from '@components/ui/Button';

/**
 * ตัวอย่าง React Island ภายใน Feature-based Architecture
 * แสดงการใช้งาน State, Motion และ Lucide Icons แบบ Hydrate เฉพาะเมื่อมองเห็น (`client:visible`)
 */
export default function InteractiveCounter() {
  const [count, setCount] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          React Island Example
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--color-text)]">Count: {count}</p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={() => setCount((c) => c - 1)} aria-label="Decrease count">
          <Minus className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button variant="primary" size="sm" onClick={() => setCount((c) => c + 1)} aria-label="Increase count">
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Increment</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setCount(0)} aria-label="Reset count">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </motion.div>
  );
}
