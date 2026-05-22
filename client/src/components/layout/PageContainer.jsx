import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/motion';
import { cn } from '../../lib/cn';

export default function PageContainer({ children, className, full = false }) {
  return (
    <motion.div
      {...fadeUp}
      className={cn(full ? 'w-full' : 'section-gap-lg', className)}
    >
      {children}
    </motion.div>
  );
}
