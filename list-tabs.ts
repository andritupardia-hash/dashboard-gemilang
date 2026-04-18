import { google } from "googleapis";

async function listSheetTabs() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID!;

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: email, private_key: privateKey },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const res = await sheets.spreadsheets.get({ spreadsheetId });
  const tabNames = res.data.sheets?.map(s => s.properties?.title) ?? [];
  console.log("\n📋 Daftar Tab/Sheet di Spreadsheet Anda:");
  tabNames.forEach((name, i) => console.log(`  ${i + 1}. "${name}"`));
  console.log("\nTotal:", tabNames.length, "tab\n");
}

require("dotenv").config({ path: ".env.local" });
listSheetTabs().catch(console.error);
