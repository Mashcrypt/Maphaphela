export function OrderPolicyCard() {
  return (
    <div className="rounded-[1.75rem] border border-amber-500/25 bg-amber-500/10 p-6">
      <h3 className="mb-3 text-xl font-bold text-white">Please note:</h3>
      <ul className="space-y-3 text-sm text-amber-100/90">
        <li>Orders are for collection only</li>
        <li>No delivery available</li>
        <li>Orders are collectable within 1 business day from the date of order</li>
        <li>No refunds if the order is cancelled</li>
        <li>Orders must be collected at Maphaphela Lounge</li>
      </ul>
    </div>
  );
}
