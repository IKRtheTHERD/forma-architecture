import React from 'react';
import { notFound } from 'next/navigation';
import { getProgramBySlug, getPrograms } from '@/lib/db';
import ProgramDetailClient from './ProgramDetailClient';

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const programs = await getPrograms();
  return programs.map(p => ({ slug: p.slug }));
}

export default async function ProgramPage({ params }: PageProps) {
  const resolvedParams = await params;
  const program = await getProgramBySlug(resolvedParams.slug);

  if (!program) {
    notFound();
  }

  return <ProgramDetailClient program={program} />;
}
