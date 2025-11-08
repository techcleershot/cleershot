import { google } from "googleapis";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];
const SPREADSHEET_ID = process.env.SHEET_ID as string;

export async function appendToGoogleSheet(data: any, sheetName = "Sheet1") {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: SCOPES,
  });

  const sheets = google.sheets({ version: "v4", auth });

  // 1️⃣ Check if sheet is empty
  const readRes = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1:Z1`,
  });

  if (!readRes.data.values || readRes.data.values.length === 0) {
    // Sheet is empty → set headers first
    const headers = [
      ["Date", "Name", "Email", "Phone", "Company", "Website", "Services", "Referral", "Message"],
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A1`,
      valueInputOption: "USER_ENTERED",
      requestBody: { values: headers },
    });
  }

  // 2️⃣ Append the actual data
  const values = [
    [
      new Date().toLocaleString(),
      data.name,
      data.email,
      data.phone || "",
      data.company || "",
      data.website || "",
      data.services?.join(", ") || "",
      data.referral || "",
      data.message || "",
    ],
  ];

//   await sheets.spreadsheets.values.append({
//     spreadsheetId: SPREADSHEET_ID,
//     range: `${sheetName}!A:Z`,
//     valueInputOption: "USER_ENTERED",
//     requestBody: { values },
//   });
    try {
    await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: `${sheetName}!A:Z`,
            valueInputOption: "USER_ENTERED",
            requestBody: { values },
         });
  } catch (err) {
    console.error("Sheets API error:", err);
    throw err;
  }
}
