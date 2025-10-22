'use client';
import Navbar from '../components/navbar';
import Team from '../components/team';
import ScrollToTop from '../components/ScrollToTop';
import Socials from '../components/Socials';

export default function TeamPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-black relative overflow-hidden">
        <Team />
        <ScrollToTop />
        <Socials />
      </main>
    </>
  );
}