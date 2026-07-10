import { useCallback, useState } from 'react';
import { sendRoleplayMessage, getCoaching } from '../utils/api';

export function useRoleplay(scenario) {
  const [messages, setMessages] = useState([]); // { role: 'user' | 'assistant', content }
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [coaching, setCoaching] = useState(null);
  const [coachingLoading, setCoachingLoading] = useState(false);
  const [coachingError, setCoachingError] = useState(null);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || sending) return;
      setError(null);
      const nextMessages = [...messages, { role: 'user', content: text.trim() }];
      setMessages(nextMessages);
      setSending(true);
      try {
        const reply = await sendRoleplayMessage(nextMessages, scenario);
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      } catch (e) {
        setError(e.message || 'Failed to reach the AI. Try again.');
      } finally {
        setSending(false);
      }
    },
    [messages, sending, scenario]
  );

  const runCoaching = useCallback(async () => {
    setCoachingLoading(true);
    setCoachingError(null);
    try {
      const result = await getCoaching(messages, scenario);
      setCoaching(result);
      return result;
    } catch (e) {
      setCoachingError(e.message || 'Failed to generate coaching report.');
      return null;
    } finally {
      setCoachingLoading(false);
    }
  }, [messages, scenario]);

  const reset = useCallback(() => {
    setMessages([]);
    setCoaching(null);
    setError(null);
    setCoachingError(null);
  }, []);

  return {
    messages,
    sending,
    error,
    sendMessage,
    coaching,
    coachingLoading,
    coachingError,
    runCoaching,
    reset,
    exchangeCount: messages.filter((m) => m.role === 'user').length,
  };
}
