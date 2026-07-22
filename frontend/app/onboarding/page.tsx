import Navbar from '@/components/landing/Navbar';
import InterviewEngine from '@/components/interview/InterviewEngine';

export const metadata = {
  title: 'Vector — AI Business Interview',
  description: 'Tell Vector about your business idea and get your execution strategy.',
};

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-brand-offwhite text-brand-blue pt-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <InterviewEngine />
      </div>
    </main>
  );
}
