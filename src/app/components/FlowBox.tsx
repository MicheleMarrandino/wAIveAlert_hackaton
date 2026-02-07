import { motion } from 'motion/react';

interface FlowBoxProps {
  label: string;
  color: 'orange' | 'blue' | 'white';
  children?: React.ReactNode;
  className?: string;
}

export function FlowBox({ label, color, children, className = '' }: FlowBoxProps) {
  const colorClasses = {
    orange: 'bg-orange-500 text-white border-orange-500',
    blue: 'bg-blue-900 text-white border-blue-900',
    white: 'bg-white text-gray-800 border-blue-900',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`rounded-lg border-2 p-4 shadow-lg ${colorClasses[color]} ${className}`}
    >
      {children || (
        <div className="flex items-center justify-center h-full">
          <p className="text-center text-sm whitespace-pre-line">{label}</p>
        </div>
      )}
    </motion.div>
  );
}
