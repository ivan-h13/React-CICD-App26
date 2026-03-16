import { render, screen } from '@testing-library/react';
import App from './App';

//App.test is for test cases
test('renders react cicd app', () => {
  render(<App />);
  const linkElement = screen.getByText(/React CICD App/i);
  expect(linkElement).toBeInTheDocument();
});
