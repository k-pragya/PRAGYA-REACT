import { useState, useEffect, useCallback } from "react";
function useFetch(fetchFunction) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const refetch = useCallback(() => {
    setRetryCount((prev) => prev + 1);
  }, []);
 
  useEffect(() => {
    let isActive = true;
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        const result = await fetchFunction();
        if (isActive) {
          setData(result);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }
    fetchData();
    return () => {
      isActive = false;
    };
  }, [fetchFunction, retryCount]);
 
  return {
    data,
    loading,
    error,
    refetch
  };
}
export default useFetch;