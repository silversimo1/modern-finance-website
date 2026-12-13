import { useEffect } from 'react';
import { useRoute } from '@/lib/router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { CompoundInterestPage } from '@/pages/CompoundInterestPage';
import { MortgagePage } from '@/pages/MortgagePage';
import { RetirementPage } from '@/pages/RetirementPage';

function App() {
  const route = useRoute();

  useEffect(() => {
    if (!window.location.hash) {
      window.location.replace('#/');
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header current={route} />
      <main className="flex-1">
        {route === '/' && <HomePage />}
        {route === '/compound-interest' && <CompoundInterestPage />}
        {route === '/mortgage' && <MortgagePage />}
        {route === '/retirement' && <RetirementPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
