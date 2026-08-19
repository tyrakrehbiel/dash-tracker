# Hooks

Encapsulate reusable logic in custom hooks and place them in the hooks directory.

## Structure

```
src/
├── hooks/
│   ├── useFetch.ts
│   ├── useAuth.ts
```

## Example

```ts
// src/hooks/useFetch.ts
import { useState, useEffect } from 'react';

const useFetch = <T>(
    url: string
): { data: T | null; error: string | null; loading: boolean } => {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(url);
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    return { data, error, loading };
};

export default useFetch;
```
