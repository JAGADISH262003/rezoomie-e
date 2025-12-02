
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function usePrompt(message: string, when: boolean) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!when) return;

    const unblock = () => {};
    // Since react-router-dom v6 doesn't have useBlocker exported in a stable way for BrowserRouter without data api,
    // we can use the window.onbeforeunload for browser refresh/close.
    // For internal navigation, it's harder without unstable_useBlocker.

    // However, we can try to intercept clicks on links, but that's messy.
    // Let's stick to onbeforeunload for now as it's the most critical one.

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        e.preventDefault();
        e.returnValue = message;
        return message;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
        window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [message, when]);
}
