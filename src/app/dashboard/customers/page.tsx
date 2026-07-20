import { CustomersTable } from "@/components/customers-table";
import { customers } from "@/lib/dashboard-dummy-data";

export default function CustomersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <CustomersTable customers={customers} />
    </div>
  );
}
