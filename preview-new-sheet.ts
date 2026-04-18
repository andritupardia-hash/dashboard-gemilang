import { google } from "googleapis";

async function previewNewSheet() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID!;

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: email, private_key: privateKey },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
  const tabs = spreadsheet.data.sheets?.map(s => s.properties?.title ?? "").filter(Boolean) ?? [];
  console.log("Tabs:", tabs);

  for (const tab of tabs) {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `'${tab}'!A1:H10`,
    });
    const rows = res.data.values ?? [];
    console.log(`\n=== Tab: "${tab}" ===`);
    rows.forEach((row, i) => console.log(`Row ${i + 1}:`, JSON.stringify(row)));
  }
}

require("dotenv").config({ path: ".env.local" });
previewNewSheet().catch(console.error);
