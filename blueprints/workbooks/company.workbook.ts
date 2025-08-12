import { Flatfile } from "@flatfile/api";
import { usersSheet } from "../sheets/users.sheet";

export const companyWorkbook: Flatfile.CreateWorkbookConfig = {
  name: "Company Workbook",
  labels: [ "pinned" ],
  sheets: [ usersSheet ],
};
