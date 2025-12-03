import { createGraphiQLFetcher } from '@graphiql/toolkit';
import { GraphiQL } from 'graphiql';
import 'graphiql/style.css';

const fetcher = createGraphiQLFetcher({ url: import.meta.env.VITE_GRAPHQL_URL });

export default function App() {
  return <GraphiQL fetcher={fetcher} />;
}
