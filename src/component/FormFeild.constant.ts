export const UserFormInputTypes = {
  name: "text",
  email: "email",
  age: "number",
} as const;

export const UserFormContent = {
  name: {
    label: "Name",
    placeholder: "Enter name",
    inputType: UserFormInputTypes.name,
  },

  email: {
    label: "Email",
    placeholder: "Enter email",
    inputType: UserFormInputTypes.email,
  },

  age: {
    label: "Age",
    placeholder: "Enter age",
    inputType: UserFormInputTypes.age,
  },

  role: {
    label: "Role",
    placeholder: "Select role",
    options: [
      { label: "Admin", value: "admin" },
      { label: "User", value: "user" },
      { label: "Editor", value: "editor" },
    ],
  },
};
