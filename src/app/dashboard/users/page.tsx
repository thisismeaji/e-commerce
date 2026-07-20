import { UsersTable, type UserTableUser } from "@/components/users-table";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import type { Session } from "next-auth";

type SessionUser = NonNullable<Session["user"]> & { id?: string };

export default async function UsersPage() {
  const session = await getServerSession(authOptions);
  const currentUser = session?.user as SessionUser | undefined;
  const users: UserTableUser[] = session?.user
    ? [
        {
          id: currentUser?.id ?? "-",
          name: currentUser?.name ?? "Current User",
          email: currentUser?.email ?? "-",
          role: "User",
          status: "Active",
          joinedDate: "-",
          lastActivity: "Current session",
        },
      ]
    : [];

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <UsersTable users={users} />
    </div>
  );
}
