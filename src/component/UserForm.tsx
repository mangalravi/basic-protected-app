import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  userSchema,
  type UserFormData,
  type UserFormInput,
} from "../schemas/userSchema";

import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import UserTable from "./UserTable";
import { UserFormFields } from "./UserForm.constant";
import { userApi, type ApiUser } from "../api/userApi";

const defaultValues: UserFormInput = {
  name: "",
  email: "",
  age: "",
  role: "user",
};

const UserForm = () => {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [time, setTime] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormInput, unknown, UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues,
  });

  // Edit user
  const handleEditUser = (user: UserFormData, index: number) => {
    setEditIndex(index);

    reset({
      name: user.name,
      email: user.email,
      age: String(user.age),
      role: user.role,
    });
  };

  // Submit form — uses userApi (axios)
  const onSubmit = async (data: UserFormData) => {
    setSubmitting(true);

    try {
      if (editIndex !== null) {
        // Update existing user via API
        const existingUser = users[editIndex];
        const updated = await userApi.update(
          existingUser.id ?? editIndex + 1,
          data,
        );

        setUsers((prevUsers) =>
          prevUsers.map((user, index) =>
            index === editIndex ? { ...user, ...updated, ...data } : user,
          ),
        );

        setEditIndex(null);
      } else {
        // Create new user via API
        const created = await userApi.create(data);

        const newUser: ApiUser = {
          id: created.id ?? time,
          ...data,
        };

        setUsers((prevUsers) => [...prevUsers, newUser]);
      }

      reset(defaultValues);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete user via API
  const handleDeleteUser = async (index: number) => {
    const user = users[index];

    try {
      await userApi.delete(user.id ?? index + 1);
      setUsers((prevUsers) => prevUsers.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditIndex(null);
    reset(defaultValues);
  };

  return (
    <div className="mx-auto max-w-5xl p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto max-w-md rounded-lg bg-white p-6 shadow"
      >
        <h1 className="mb-6 text-2xl font-bold">
          {editIndex !== null ? "Edit User" : "User Form"}
        </h1>

        {UserFormFields.map((field) => {
          if (field.type === "input") {
            return (
              <FormInput
                key={field.name}
                label={field.label}
                type={field.inputType}
                placeholder={field.placeholder}
                registration={register(field.name, field.options)}
                error={errors[field.name]}
              />
            );
          }

          return (
            <FormSelect
              key={field.name}
              label={field.label}
              options={field.options}
              registration={register(field.name)}
              error={errors[field.name]}
            />
          );
        })}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting
              ? "Saving..."
              : editIndex !== null
                ? "Update User"
                : "Submit"}
          </button>

          {editIndex !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="w-full rounded bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <UserTable
        users={users}
        setUsers={setUsers}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />
    </div>
  );
};

export default UserForm;
