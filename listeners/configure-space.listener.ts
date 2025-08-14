import { companyWorkbook } from "../blueprints/workbooks/company.workbook";
import { configureSpace } from "@flatfile/plugin-space-configure";

export const spaceConfig = configureSpace({
  workbooks: [ companyWorkbook ]
});