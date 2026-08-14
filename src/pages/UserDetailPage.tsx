import { Link, useParams } from "react-router-dom";

const UserDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  console.log("User ID:", id);
  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="rounded-lg bg-white p-6 shadow">
        <Link
          to="/users"
          className="mb-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to users
        </Link>

        <h1 className="mb-6 text-2xl font-bold">User Details</h1>

        <p>
          User ID: <strong>{id}</strong>
        </p>
      </div>
    </div>
  );
};

export default UserDetailPage;
