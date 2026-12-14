// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AIMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AIMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
