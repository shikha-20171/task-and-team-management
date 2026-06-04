interface FeedbackMessageProps {
  status: 'idle' | 'success' | 'error';
  message: string;
}

export default function FeedbackMessage({ status, message }: FeedbackMessageProps) {
  if (status === 'idle' || !message) {
    return null;
  }

  return (
    <p className={status === 'success' ? 'feedback feedback--success' : 'feedback feedback--error'}>
      {message}
    </p>
  );
}
