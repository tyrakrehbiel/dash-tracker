# Utilities

Place utility functions and helpers in the utils directory.

## Structure

```
src/
├── utils/
│   ├── formatDate.ts
│   ├── calculateAge.ts
```

## Example

```ts
// src/utils/formatDate.ts
export const formatDate = (date: Date): string => {
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
};
```
