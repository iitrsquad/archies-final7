interface ValidationMessageProps {
  type: 'error' | 'warning' | 'info' | 'success';
  message: string;
}

export default function ValidationMessage({ type, message }: ValidationMessageProps) {
  const styles = {
    error: 'bg-red-900/20 border-red-500 text-red-400',
    warning: 'bg-yellow-900/20 border-yellow-500 text-yellow-400',
    info: 'bg-blue-900/20 border-blue-500 text-blue-400',
    success: 'bg-green-900/20 border-green-500 text-green-400',
  };

  const icons = {
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
    success: '✅',
  };

  return (
    <div className={`border rounded-lg p-4 ${styles[type]}`}>
      <div className="flex items-start gap-3">
        <span className="text-xl">{icons[type]}</span>
        <p className="flex-1">{message}</p>
      </div>
    </div>
  );
}
