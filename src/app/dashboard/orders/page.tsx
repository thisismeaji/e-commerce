import { OrdersTable } from "@/components/orders-table";
import { enrichedOrders } from "@/lib/dashboard-dummy-data";

export default function OrdersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <OrdersTable orders={enrichedOrders} />
    </div>
  );
}
