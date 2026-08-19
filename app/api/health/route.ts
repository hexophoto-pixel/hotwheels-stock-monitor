import { NextResponse } from 'next/server';
import { ensureSchema } from '@/lib/db';
export async function GET() { ensureSchema(); return NextResponse.json({ ok:true, timestamp:new Date().toISOString() }); }
