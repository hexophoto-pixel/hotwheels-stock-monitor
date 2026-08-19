import { NextResponse } from 'next/server';
import { db, ensureSchema } from '@/lib/db';
import { slugify } from '@/lib/utils';
import type { ColumnType } from '@/lib/types';

export async function GET() { ensureSchema(); return NextResponse.json(db.prepare('SELECT * FROM columns ORDER BY id ASC').all()); }
export async function POST(req: Request) {
  ensureSchema(); const body = await req.json();
  const name = String(body.name || '').trim();
  const type = (body.type || 'text') as ColumnType;
  if (!name) return NextResponse.json({ error:'Nama kolom wajib diisi.' }, { status:400 });
  const fieldKey = `${slugify(name)}_${Date.now().toString(36)}`;
  try {
    const info = db.prepare('INSERT INTO columns (name, field_key, type, created_at) VALUES (?, ?, ?, ?)').run(name, fieldKey, type, new Date().toISOString());
    return NextResponse.json({ id:Number(info.lastInsertRowid), name, field_key:fieldKey, type, created_at:new Date().toISOString() });
  } catch { return NextResponse.json({ error:'Kolom dengan nama tersebut sudah ada.' }, { status:409 }); }
}
export async function PUT(req: Request) {
  ensureSchema(); const body = await req.json();
  const id = Number(body.id); const name = String(body.name || '').trim(); const type = (body.type || 'text') as ColumnType;
  if (!id || !name) return NextResponse.json({ error:'Data kolom tidak lengkap.' }, {status:400});
  try { db.prepare('UPDATE columns SET name=?, type=? WHERE id=?').run(name,type,id); return NextResponse.json({ok:true}); }
  catch { return NextResponse.json({error:'Gagal memperbarui kolom.'},{status:400}); }
}
export async function DELETE(req: Request) {
  ensureSchema(); const { searchParams } = new URL(req.url); const id = Number(searchParams.get('id'));
  if (!id) return NextResponse.json({error:'ID kolom tidak valid.'},{status:400});
  db.prepare('DELETE FROM columns WHERE id=?').run(id); return NextResponse.json({ok:true});
}
