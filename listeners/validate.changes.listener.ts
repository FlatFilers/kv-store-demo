import api from "@flatfile/api";

import { jobHandler } from "@flatfile/plugin-job-handler";
import { validateChanges } from "../blueprints/actions/validate.changes.action";
import { kv } from "@flatfile/util-kv-store";
import { DurableMessagesManager } from "../utils/durable-messages";


export const validateChangesListener = jobHandler(`*:${validateChanges.operation}`, async (event, tick) => {
  const { sheetId } = event.context;

  // Acknowledge the job
  try {
    await tick(10, "Starting batch validation");

    // Get the changed records from the kv store
    const changedRecordsIds = await kv.get(`${sheetId}-changed-records-cache`)

    // If there are no records to validate, return
    if (!changedRecordsIds || changedRecordsIds.length === 0) {
      return {
        outcome: {
          message: `No records to validate.`,
        },
      };
    }

    // Get the records from the workbook
    const changedRecordsResponse = await api.records.get(sheetId, {
      ids: changedRecordsIds,
    })
    const changedRecords = changedRecordsResponse.data.records;

    await tick(20, `Processing ${changedRecords.length} changed records`);

    const messageManager = new DurableMessagesManager(`validateChangesListener-${sheetId}`);
    messageManager.clearDurableMessagesForRecords(changedRecords);
    
    for (const record of changedRecords) {
      // Mark every changed record
      messageManager.addDurableMessage(record, "first_name", {
        type: "warn",
        message: "This record was changed.",
      });

      // If the person is under 18, add a warning message
      if (record.values.dob?.value) {
        const date = new Date(record.values.dob.value as string);
        
        if (date > new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000)) {
          messageManager.addDurableMessage(record, "dob", {
            type: "warn",
            message: "This person is under 18.",
          });
        }
      }
    }

    await tick(80, `Updating records`);

    const modifiedRecords = messageManager.getModifiedRecords();

    if (modifiedRecords.length > 0) {
      await api.records.update(sheetId, modifiedRecords);
    }

    // Clear the changed records cache
    await kv.clear(`${sheetId}-changed-records-cache`)

    // Otherwise, complete the job
    return {
      outcome: {
        message: `Data was successfully validated.`,
      },
    };
  } catch (error) {
    // If an error is thrown, fail the job
    console.error(error);
    throw error;
  }
});
