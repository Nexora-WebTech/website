export const CHATWOOT_URL = process.env.NEXT_PUBLIC_CHATWOOT_URL ?? "https://nguyen-ngo-sve14a27cxh.tail81d4dd.ts.net:8443";

const ACCOUNT_ID = process.env.CHATWOOT_ACCOUNT_ID ?? "2";

export function chatwootConversationUrl(conversationId: string): string {
  return `${CHATWOOT_URL}/app/accounts/${ACCOUNT_ID}/conversations/${encodeURIComponent(conversationId)}`;
}
