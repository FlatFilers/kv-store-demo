import "@flatfile/http-logger/init"

import FlatfileListener from "@flatfile/listener";
import { ExcelExtractor } from "@flatfile/plugin-xlsx-extractor";
import { spaceConfig } from "./listeners/configure-space.listener";
import { validateChangesListener } from "./listeners/validate.changes.listener";
import { cacheChangedRecordsListener } from "./listeners/record-changed.listener";

export default function (listener: FlatfileListener) {
  // Globally installed plugins
  listener.use(ExcelExtractor());

  listener.use(spaceConfig);
  listener.use(validateChangesListener);
  listener.use(cacheChangedRecordsListener);

  // Disabled for deployed agents
  if (!process.env.LAMBDA_TASK_ROOT) {
    listener.on("**", (event) => {
      console.log(`Received event: ${event.topic}`);
    });
  }
}
