import { NextResponse } from 'next/server';
import { getEnrollments } from '@/lib/db';

export async function GET() {
  try {
    const enrollments = await getEnrollments();
    return NextResponse.json({
      success: true,
      count: enrollments.length,
      enrollments
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch admissions enrollments dossiers' },
      { status: 500 }
    );
  }
}
