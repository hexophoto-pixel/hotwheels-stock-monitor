import { NextResponse } from 'next/server';
import { db, ensureSchema } from '@/lib/db';
import { localTimestamp } from '@/lib/utils';
import type { Network } from '@/lib/types';

function normalize(row:any) { return {...row, stock:Number(row.stock||0), custom_data: JSON.parse(row.custom_data || '{}')}; }

export async function GET() { ensureSchema(); const rows = db.prepare('SELECT * FROM records ORDER BY recorded_at DESC, id DESC').all(); return NextResponse.json(rows.map(normalize)); }

export async function POST(req: Request) {
  ensureSchema(); const body = await req.json();
  const network = String(body.network || '') as Network; const location=String(body.location||'').trim(); const stock=Number(body.stock||0); const note=String(body.note||''); const custom = body.custom_data && typeof body.custom_data==='object' ? body.custom_data : {}; const recordedAt = typeof body.recorded_at === 'string' && body.recorded_at.trim() ? body.recorded_at.trim() : localTimestamp();
  if (!['Alfamart','Alfamidi','Indomaret'].includes(network) || !location) return NextResponse.json({error:'Jaringan dan lokasi wajib diisi.'},{status:400});
  if (!Number.isFinite(stock) || stock<0) return NextResponse.json({error:'Stock harus berupa angka 0 atau lebih.'},{status:400});
    const info=db.prepare('INSERT INTO records (network, location, stock, note, recorded_at, custom_data) VALUES (?, ?, ?, ?, ?, ?)').run(network,location,Math.floor(stock),note,recordedAt,JSON.stringify(custom));
  const row=db.prepare('SELECT * FROM records WHERE id=?').get(Number(info.lastInsertRowid)); return NextResponse.json(normalize(row),{status:201});
}

export async function PUT(req: Request) {
  ensureSchema(); const body = await req.json(); const id=Number(body.id); const location=String(body.location||'').trim(); const stock=Number(body.stock||0); const note=String(body.note||''); const custom=body.custom_data&&typeof body.custom_data==='object'?body.custom_data:{};
  if (!id || !location || !Number.isFinite(stock) || stock<0) return NextResponse.json({error:'Data edit tidak valid.'},{status:400});
  db.prepare('UPDATE records SET location=?, stock=?, note=?, custom_data=? WHERE id=?').run(location,Math.floor(stock),note,JSON.stringify(custom),id);
  const row=db.prepare('SELECT * FROM records WHERE id=?').get(id); if (!row) return NextResponse.json({error:'Data tidak ditemukan.'},{status:404});
  return NextResponse.json(normalize(row));
}

export async function DELETE(req: Request) { ensureSchema(); const { searchParams }=new URL(req.url); const id=Number(searchParams.get('id')); if(!id)return NextResponse.json({error:'ID tidak valid.'},{status:400}); db.prepare('DELETE FROM records WHERE id=?').run(id); return NextResponse.json({ok:true}); }
