import { Flatfile } from "@flatfile/api";

export const validateChanges: Flatfile.Action = {
    label: "Validate Changed Records",
    operation: "validate-changed-records",
    mode: Flatfile.ActionMode.Foreground,
    primary: true,
    description: "Validates the changed records"
  }

