import { useEffect, useState } from "react";

export type StatusType = {
  type: string;
  message: string;
}

export function useFormFeedback() {
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<StatusType>({
    type: '',
    message: ''
  });

  useEffect(() => {
    if (!status.message) return;

    const timeout = setTimeout(() => {
      setStatus({ type: "", message: "" });
    }, 3000);

    return () => clearTimeout(timeout);
  }, [status]);

  return { loading, setLoading, status, setStatus };
}
