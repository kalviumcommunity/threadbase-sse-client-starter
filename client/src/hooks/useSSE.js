
import { useEffect } from "react";
import { useAuth } from "../auth/AuthContext.jsx";

export function useSSE(url, onMessage) {
  const { user } = useAuth();

  useEffect(() => {
    // Stop if the user is not logged in
    if (!user) return;

    // Connect to the SSE endpoint
    const source = new EventSource(url, {
      withCredentials: true,
    });

    // Handle incoming messages
    source.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error("[useSSE] parse error:", event.data);
      }
    };

    // Handle connection errors
    source.onerror = (error) => {
      console.error("[useSSE] error:", error);
    };

    // Close connection when component unmounts
    return () => {
      source.close();
    };
  }, [url, user, onMessage]);
}
