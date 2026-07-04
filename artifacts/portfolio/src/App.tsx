import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from './pages/Home';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, '') || ''}>
        <Switch>
          <Route path="/" component={Home} />
          <Route>
            <div className="min-h-screen flex items-center justify-center bg-black text-white font-sans">
              <div className="text-center">
                <h1 className="text-4xl font-serif mb-4">404</h1>
                <p className="text-gray-400">Page not found</p>
              </div>
            </div>
          </Route>
        </Switch>
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
