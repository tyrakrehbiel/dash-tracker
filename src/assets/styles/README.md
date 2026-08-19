# Styling

Use CSS Modules for component-specific styles and organize global styles in a separate directory.

## Structure

```
src/
├── assets/
│   ├── styles/
│   │   ├── global.css
```

## Example

```css
/* src/components/Button/Button.module.css */
.button {
    background-color: blue;
    color: white;
    padding: 10px;
    border: none;
    border-radius: 5px;
}
```
