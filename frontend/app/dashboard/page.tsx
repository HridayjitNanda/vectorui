import Navbar from '@/components/landing/Navbar';

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-brand-offwhite text-brand-blue pt-24 px-4 text-center">
      <Navbar />
      <div className="max-w-xl mx-auto py-20 bg-white rounded-3xl p-8 shadow-card border border-white/80">
        <h1 className="font-heading font-extrabold text-3xl text-brand-blue mb-4">
          Dashboard
        </h1>
        <p className="font-body text-text-secondary text-base mb-6">
          Access your AI Business Co-Founder projects and reports.
        </p>
        <a href="/onboarding" className="inline-block px-6 py-3 bg-gradient-coral text-white font-heading font-semibold rounded-2xl shadow-coral">
          Start New Business Strategy →
        </a>
      </div>
    </main>
  );
}
