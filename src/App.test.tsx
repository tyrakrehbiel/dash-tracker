import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
    it('renders titles and logos', () => {
        render(<App />);

        // Title
        expect(screen.getByText(/Vite \+ React/i)).toBeInTheDocument();

        // Logos (alt text)
        expect(screen.getByAltText(/vite logo/i)).toBeInTheDocument();
        expect(screen.getByAltText(/react logo/i)).toBeInTheDocument();
    });

    it('increments count when button is clicked', () => {
        render(<App />);

        const button = screen.getByRole('button');

        // Initial value
        expect(button).toHaveTextContent('count is 0');

        fireEvent.click(button);
        expect(button).toHaveTextContent('count is 1');

        fireEvent.click(button);
        expect(button).toHaveTextContent('count is 2');
    });
});
