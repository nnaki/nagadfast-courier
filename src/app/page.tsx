import Navbar from '@/components/nagadfast/navbar';
import PageRouter from '@/components/nagadfast/page-router';
import Footer from '@/components/nagadfast/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <PageRouter />
      </main>
      <Footer />
    </div>
  );
}