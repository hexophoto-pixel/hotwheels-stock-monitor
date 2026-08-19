export type Network = 'Alfamart' | 'Alfamidi' | 'Indomaret';
export type ColumnType = 'text' | 'number' | 'date' | 'url';
export type CustomColumn = { id: number; name: string; field_key: string; type: ColumnType; created_at: string };
export type StockRecord = {
  id: number;
  network: Network;
  location: string;
  stock: number;
  note: string;
  recorded_at: string;
  custom_data: Record<string, string | number | null>;
};
