export default function StockBadge({ stok }: { stok: number }) {
  if (stok <= 0)
    return <span className="text-sm font-medium text-gray-500">Stok habis</span>;
  if (stok < 20)
    return <span className="text-sm font-medium text-amber-700">Sisa {stok}</span>;
  return <span className="text-sm font-medium text-green-700">Stok ready ({stok})</span>;
}
