import { CustomerTable } from "@/components/customers-table";
import { customers } from "@/lib/dashboard-dummy-data";

export default function CustomerPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <CustomerTable customers={customers} />
    </div>
  );
}
