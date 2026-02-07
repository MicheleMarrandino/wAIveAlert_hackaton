import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, Info, CheckCircle, Bell } from 'lucide-react';

interface AlertNotificationProps {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical' | 'success';
  onDismiss: (id: string) => void;
}

export function AlertNotification({ id, title, message, severity, onDismiss }: AlertNotificationProps) {
  const severityConfig = {
    info: {
      icon: Info,
      bg: 'bg-blue-100 border-blue-500',
      text: 'text-blue-800',
      iconColor: 'text-blue-600',
    },
    warning: {
      icon: AlertTriangle,
      bg: 'bg-yellow-100 border-yellow-500',
      text: 'text-yellow-800',
      iconColor: 'text-yellow-600',
    },
    critical: {
      icon: AlertTriangle,
      bg: 'bg-red-100 border-red-500',
      text: 'text-red-800',
      iconColor: 'text-red-600',
    },
    success: {
      icon: CheckCircle,
      bg: 'bg-green-100 border-green-500',
      text: 'text-green-800',
      iconColor: 'text-green-600',
    },
  };

  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className={`rounded-lg border-l-4 p-4 shadow-lg ${config.bg} ${config.text} mb-3 max-w-md`}
    >
      <div className="flex gap-3">
        <Icon className={config.iconColor} size={24} />
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm">{message}</p>
        </div>
        <button
          onClick={() => onDismiss(id)}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </motion.div>
  );
}

interface AlertPanelProps {
  alerts: Array<{
    id: string;
    title: string;
    message: string;
    severity: 'info' | 'warning' | 'critical' | 'success';
  }>;
  onDismiss: (id: string) => void;
}

export function AlertPanel({ alerts, onDismiss }: AlertPanelProps) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {alerts.map((alert) => (
          <AlertNotification
            key={alert.id}
            {...alert}
            onDismiss={onDismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
