export type Route =
  | '/'
  | '/compound-interest'
  | '/mortgage'
  | '/retirement'
  | '/investment'
  | '/fire'
  | '/net-worth'
  | '/savings'
  | '/debt-payoff'
  | '/blog'
  | '/blog/compound-interest-guide'
  | '/blog/fire-guide'
  | '/blog/retirement-planning-guide'
  | '/blog/mortgage-vs-renting'
  | '/blog/emergency-fund-guide'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/disclaimer';

const VALID_ROUTES: Route[] = [
  '/',
  '/compound-interest',
  '/mortgage',
  '/retirement',
  '/investment',
  '/fire',
  '/net-worth',
  '/savings',
  '/debt-payoff',
  '/blog',
  '/blog/compound-interest-guide',
  '/blog/fire-guide',
  '/blog/retirement-planning-guide',
  '/blog/mortgage-vs-renting',
  '/blog/emergency-fund-guide',
  '/about',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
];

export const SITE_URL = 'https://modern-finance-websi-5k9t.bolt.host';

function currentRoute(): Route {
  const raw = window.location.pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.find((r) => r === raw) ?? '/') as Route;
}

export function useRoute(): Route {
  const [route, setRoute] = useStateSafe(currentRoute);

  useEffect(() => {
    const onPop = () => {
      setRoute(currentRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return route;
}

export function navigate(to: Route) {
  if (to !== window.location.pathname) {
    window.history.pushState(null, '', to);
    window.scrollTo({ top: 0 });
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}

// tiny internal helpers so hooks stay imported once
import { useEffect, useState } from 'react';
function useStateSafe(init: () => Route) {
  return useState<Route>(init);
}
