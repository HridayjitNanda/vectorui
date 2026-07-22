import Navbar from '@/components/landing/Navbar';

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-brand-offwhite text-brand-blue pt-24 px-4 text-center">
      <Navbar />
      <div className="max-w-xl mx-auto py-20 bg-white rounded-3xl p-8 shadow-card border border-white/80">
        <h1 className="font-heading font-extrabold text-3xl text-brand-blue mb-4">
          Settings
        </h1>
        <p className="font-body text-text-secondary text-base mb-6">
          Manage your AI strategist preferences and account settings.
        </p>
      </div>
    </main>
  );
}
