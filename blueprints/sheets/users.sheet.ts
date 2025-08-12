import { Flatfile } from "@flatfile/api";
import { validateChanges } from "../actions/validate.changes.action";

export const usersSheet: Flatfile.SheetConfig = {
  name: "Users",
  slug: "users",
  fields: [
    {
      key: "first_name",
      type: "string",
      label: "First Name"
    },
    {
      key: "last_name",
      type: "string",
      label: "Last Name"
    },
    {
      key: "email",
      type: "string",
      label: "Email"
    },
    {
      key: "dob",
      type: "date",
      label: "Date of Birth"
    }
  ],
  actions: [ validateChanges ]
};
