import { useEffect, useState } from "react";
import axios from "axios";
export default function usePublicData(url) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  });
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null, loading: true });
    axios
      .get(url, { signal: controller.signal, timeout: 15000 })
      .then((response) => {
        if (!controller.signal.aborted)
          setState({ data: response.data, error: null, loading: false });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setState({ data: null, error, loading: false });
      });
    return () => controller.abort();
  }, [url, revision]);
  return { ...state, reload: () => setRevision((v) => v + 1) };
}
