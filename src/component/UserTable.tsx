import type { UserFormData } from "../schemas/userSchema";
import type { ApiUser } from "../api/userApi";
import { Link } from "react-router-dom";

interface UserTableProps {
  users: ApiUser[];
  setUsers: React.Dispatch<React.SetStateAction<ApiUser[]>>;
  onEdit: (user: UserFormData, index: number) => void;
  onDelete?: (index: number) => void;
}

const UserTable = ({ users, onEdit, onDelete, setUsers }: UserTableProps) => {
  const handleDeleteUser = (index: number) => {
    if (onDelete) {
      onDelete(index);
    } else {
      setUsers((prevUsers) => prevUsers.filter((_, i) => i !== index));
    }
  };

  if (users.length === 0) {
    return (
      <div className="mt-8 rounded-lg bg-white p-6 text-center shadow">
        <p className="text-gray-500">No users added yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-lg bg-white shadow">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-100 text-xs uppercase text-gray-700">
          <tr>
            <th className="px-6 py-3"></th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Email</th>
            <th className="px-6 py-3">Age</th>
            <th className="px-6 py-3">Role</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index} className="border-b bg-white hover:bg-gray-50">
              <td className="px-6 py-4">{index + 1}</td>

              <td className="px-6 py-4 font-medium text-gray-900">
                <Link
                  to={`/users/${user?.id}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {user.name}
                </Link>
              </td>

              <td className="px-6 py-4">{user.email}</td>

              <td className="px-6 py-4">{user.age}</td>

              <td className="px-6 py-4">{user.role}</td>

              <td className="px-6 py-4">
                <div className="flex gap-2">
                  {/* Delete */}
                  <button
                    type="button"
                    className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    onClick={() => handleDeleteUser(index)}
                  >
                    Delete
                  </button>

                  {/* Edit */}
                  <button
                    type="button"
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    onClick={() => onEdit(user, index)}
                  >
                    Edit
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
