import { UserFormContent, UserFormInputTypes } from "./FormFeild.constant";

export const UserFormFields = [
  {
    type: "input" as const,
    name: "name" as const,
    label: UserFormContent.name.label,
    placeholder: UserFormContent.name.placeholder,
    inputType: UserFormInputTypes.name,
  },
  {
    type: "input" as const,
    name: "email" as const,
    label: UserFormContent.email.label,
    placeholder: UserFormContent.email.placeholder,
    inputType: UserFormInputTypes.email,
  },
  {
    type: "input" as const,
    name: "age" as const,
    label: UserFormContent.age.label,
    placeholder: UserFormContent.age.placeholder,
    inputType: UserFormInputTypes.age,
    // options: {
    //   valueAsNumber: true,
    // },
  },
  {
    type: "select" as const,
    name: "role" as const,
    label: UserFormContent.role.label,
    placeholder: UserFormContent.role.placeholder,
    options: UserFormContent.role.options,
  },
];
