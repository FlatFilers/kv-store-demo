import api from "@flatfile/api";
import FlatfileListener, { FlatfileEvent } from "@flatfile/listener";
import { kv } from "@flatfile/util-kv-store";


export const cacheChangedRecordsListener = (listener: FlatfileListener) => {
  listener.on("commit:created", async (event: FlatfileEvent) => {
    const changedRecords = await api.records.get(event.context.sheetId, {
      for: event.src.id,
    });

    const changedRecordsIds = changedRecords.data.records.map((record: any) => {
      return record.id
    })

    await kv.list.append(`${event.context.sheetId}-changed-records-cache`, changedRecordsIds, { unique: true });
  });
};