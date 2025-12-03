import { render, screen } from '@testing-library/react';
import * as GraphiQLModule from 'graphiql';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  const spies = {
    GraphiQL: vi.spyOn(GraphiQLModule, 'GraphiQL'),
  };
  const getElement = {
    GraphiQL: () => screen.getByTestId('GraphiQL'),
  };
  beforeEach(() => {
    spies.GraphiQL.mockImplementation(() => <div data-testid={'GraphiQL'} />);
  });
  it('renders', () => {
    render(<App />);
    expect(getElement.GraphiQL()).toBeInTheDocument();
  });
});
