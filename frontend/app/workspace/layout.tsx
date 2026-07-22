'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { WorkspaceProvider, useWorkspace } from '@/contexts/WorkspaceContext';
import WorkspaceSidebar from '@/components/workspace/WorkspaceSidebar';
import WorkspaceTopNav from '@/components/workspace/WorkspaceTopNav';

function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const { isLoading, report } = useWorkspace();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !report) {
      router.replace('/onboarding');
    }
  }, [isLoading, report, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ws-bg flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-coral animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-brand-coral animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-brand-coral animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="flex h-screen bg-ws-bg overflow-hidden">
      <WorkspaceSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <WorkspaceTopNav />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceProvider>
      <WorkspaceShell>{children}</WorkspaceShell>
    </WorkspaceProvider>
  );
}
