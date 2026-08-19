import { NextResponse } from 'next/server';
import { db, ensureSchema } from '@/lib/db';
import { localTimestamp, slugify } from '@/lib/utils';

const knownAliases: Record<string,string[]> = {
  network:['jaringan','network','toko'], location:['lokasi','location'], stock:['stock','stok','qty','jumlah'], note:['keterangan','note','catatan'], recorded_at:['tanggal & waktu','tanggal_waktu','tanggal','recorded_at']
};
const normalizeHeader=(v:string)=>v.toLowerCase().trim().replace(/\s+/g,' ');
const findKey=(obj:any, aliases:string[])=>{ const normalized=Object.keys(obj).find(k=>aliases.includes(normalizeHeader(k))); return normalized ?? ''; };

export async function POST(req: Request) {
  ensureSchema(); const body = await req.json(); const rows=Array.isArray(body.rows)?body.rows:[];
  if(!rows.length) return NextResponse.json({error:'Tidak ada data untuk diimpor.'},{status:400});
  const existing = db.prepare('SELECT * FROM columns ORDER BY id ASC').all() as any[];
  const first=rows[0] || {};
  const knownHeaders=new Set(Object.values(knownAliases).flat());
  const customHeaders=Object.keys(first).filter(h=>!knownHeaders.has(normalizeHeader(h)));
  const upsertColumn=db.prepare('INSERT OR IGNORE INTO columns (name, field_key, type, created_at) VALUES (?, ?, ?, ?)');
  for(const header of customHeaders){
    const existingByName=existing.find(c=>c.name.toLowerCase()===header.toLowerCase());
    if(!existingByName) upsertColumn.run(header, `${slugify(header)}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`, 'text', new Date().toISOString());
  }
  const cols=db.prepare('SELECT * FROM columns ORDER BY id ASC').all() as any[];
  const insert=db.prepare('INSERT INTO records (network, location, stock, note, recorded_at, custom_data) VALUES (?, ?, ?, ?, ?, ?)');
  const result=db.transaction((items:any[])=>{ let count=0; for(const r of items){ const network=String(r[findKey(r,knownAliases.network)]||'').trim(); const location=String(r[findKey(r,knownAliases.location)]||'').trim(); const stock=Number(r[findKey(r,knownAliases.stock)]||0); if(!['Alfamart','Alfamidi','Indomaret'].includes(network)||!location||!Number.isFinite(stock)) continue; const note=String(r[findKey(r,knownAliases.note)]||''); const rawDate=r[findKey(r,knownAliases.recorded_at)]; const custom:any={}; cols.forEach(c=>{ const rawKey=Object.keys(r).find(k=>normalizeHeader(k)===normalizeHeader(c.name)); if(rawKey) custom[c.field_key]=r[rawKey]; }); insert.run(network,location,Math.floor(stock),note,String(rawDate||localTimestamp()),JSON.stringify(custom)); count++; } return count; })(rows);
  return NextResponse.json({imported:result, columnsCreated:customHeaders.length});
}
