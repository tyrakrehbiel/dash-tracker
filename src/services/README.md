# Services

Abstract API calls and other external services into the services directory.

## Structure

```
src/
├── services/
│   ├── api.ts
```

## Example

```ts
// src/services/api.ts
const API_URL = 'https://api.example.com';

export const fetchUsers = async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};
```
