import { useAuth } from "../hooks/useAuth";

const DashboardPage = () => {
  const { user } = useAuth();
  // console.log("user", user)
  return (
    <div className="p-8">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">
        Welcome back, {user?.name}!
      </h1>
      <p className="mb-8 text-gray-600">
        You are logged in as{" "}
        <span className="rounded bg-blue-100 px-2 py-0.5 text-sm font-medium text-blue-700">
          {user?.role}
        </span>
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-500">Role</h3>
          <p className="mt-1 text-2xl font-bold capitalize text-gray-800">
            {user?.role}
          </p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-500">Email</h3>
          <p className="mt-1 text-lg font-semibold text-gray-800">
            {user?.email}
          </p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-500">User ID</h3>
          <p className="mt-1 text-lg font-semibold text-gray-800">
            {user?.id}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
