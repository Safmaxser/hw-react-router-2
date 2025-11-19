import { useEffect, useState } from 'react';

export function useJsonFetch<T>(
  url: string,
  deps: unknown[] = []
): [T | undefined] {
  const [data, setData] = useState<T | undefined>(undefined);

  useEffect(() => {
    const fetchData: () => void = async () => {
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        const result: T = await response.json();
        setData(result); 
      } catch (error) {
        console.error('Ошибка при выполнении запроса:', error); 
      }
    };
    fetchData();
  }, [url, ...Object.values(deps)]);

  return [ data ];
}
