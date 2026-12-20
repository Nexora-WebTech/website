UPDATE "audit_events" SET "details" = NULL WHERE "action" IN ('enquiry.deleted', 'portal.granted');
