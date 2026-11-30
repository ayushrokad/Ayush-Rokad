import { Header } from '@/components/Header';
import { MinimalPortfolio } from '@/components/MinimalPortfolio';

export default function Home() {
  return (
    <div className="portfolio-page">
      <Header />
      <MinimalPortfolio />
    </div>
  );
}
