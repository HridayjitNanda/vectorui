import Navbar from '@/components/landing/Navbar';

export default async function ProjectAIPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="min-h-screen bg-brand-offwhite text-brand-blue pt-24 px-4 text-center">
      <Navbar />
      <div className="max-w-xl mx-auto py-20 bg-white rounded-3xl p-8 shadow-card border border-white/80">
        <h1 className="font-heading font-extrabold text-3xl text-brand-blue mb-4">
          AI Strategist Workspace
        </h1>
        <p className="font-body text-text-secondary text-base mb-6">
          AI reasoning interface for project ID: <span className="font-semibold text-brand-coral">{id}</span>
        </p>
      </div>
    </main>
  );
}
