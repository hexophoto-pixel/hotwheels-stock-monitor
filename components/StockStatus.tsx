'use client';
import { stockStatus } from '@/lib/utils';
export default function StockStatus({stock}:{stock:number}) { const s=stockStatus(stock); const cls=s.tone==='danger'?'bg-red-50 text-red-700 border-red-200':s.tone==='warning'?'bg-amber-50 text-amber-700 border-amber-200':s.tone==='success'?'bg-emerald-50 text-emerald-700 border-emerald-200':'bg-sky-50 text-sky-700 border-sky-200'; return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${cls}`}>{s.label}</span>; }
