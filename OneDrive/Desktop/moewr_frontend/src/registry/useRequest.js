import { useEffect, useState } from "react";
export default function useRequest(method, args = []) {
  const key = JSON.stringify(args);
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    if (!method) {
      setState({ data: null, error: null, loading: false });
      return;
    }
    setState({ data: null, error: null, loading: true });
    method(...JSON.parse(key), controller.signal)
      .then((data) => {
        if (active) setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (active && !controller.signal.aborted)
          setState({ data: null, error, loading: false });
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [method, key, version]);
  return { ...state, reload: () => setVersion((v) => v + 1) };
}
