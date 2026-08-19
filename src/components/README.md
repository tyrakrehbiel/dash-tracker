# Components

Organize components in a way that promotes reusability and clarity.

## Structure

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   ├── Button.module.css
│   │   └── index.ts
│   ├── Header/
│   │   ├── Header.tsx
│   │   ├── Header.test.tsx
│   │   ├── Header.module.css
│   │   └── index.ts
```

## Example

```tsx
// src/components/Button/Button.tsx
import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
    text: string;
    onClick: () => void;
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ text, onClick, disabled = false }) => (
    <button className={styles.button} onClick={onClick} disabled={disabled}>
        {text}
    </button>
);

export default Button;
```
