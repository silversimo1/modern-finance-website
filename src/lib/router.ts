import { useEffect, useState } from 'react';

export type Route = '/' | '/compound-interest' | '/mortgage' | '/retirement';

const VALID_ROUTES: Route[] = ['/', '/compound-interest', '/mortgage', '/retirement'];

function currentRoute(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return (VALID_ROUTES.find((r) => r === raw) ?? '/') as Route;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(currentRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(currentRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

export function navigate(to: Route) {
  window.location.hash = to;
}
