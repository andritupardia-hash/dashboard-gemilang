const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, ".env.local");

// Read existing content
let existing = fs.readFileSync(envPath, "utf8");

// The private key - using the one from user's .env.local
const privateKey = [
  "-----BEGIN PRIVATE KEY-----",
  "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCuUB/si7mohBT2",
  "Zp5vQkIXLyRyZw2NgHrdmWL1pEkfT23cI9L+aMnPc0OCP/HOwtpcHrKuTCEqrNS8",
  "z24tSp8YvA5Squ7PXDl3d45KTD0nGk9WwbzN69E1oPUvbFzsNofZEXjcsHi7FMAX",
  "P/6rrrc+SAQJxziFKNFFU51sKZo+WkxS16oOF0k8/qgeNCLDYcFrxOiAvjE3KPXr",
  "22D25IVNocnVbjC0y2kqxhckPqepEQLnVDlXReWJTYGZNL88wC1Ozsub9ESY7moT",
  "30n7zkPTQZlI7Rnbfnh+/VUzLg/FLOX4snsYWViQkeCe2BOaRzVG229KMuGVBK0N",
  "veXrw9YnAgMBAAECggEAAfmueEPCatfJqlvSAnjBvvmDHuNuvTfDggIG+Q76NSdK",
  "m2qx2BLf6+s7zJy6OhmYgoq72PXL5RaS9+tx2C7hoVTK5MJDH95vrZw75I5QncIn",
  "5q0eB/IFgOdotTeJJgly01GQs7oxjrfW0BdNj4HUrxlUfQ02OsFnqF12NI+UITi9",
  "RwSNSzQDfD9dplTb6rnd8A45p+2zyYD7Ak2rrYJVnzGZqy2FX/CUrQMpU1HI1O6m",
  "Ckj1pQ91xH3vkjbMhURfNaKE5S8mXCQFvdWRHzsDUWQLPMJOpw/RkzFq9HQC3isU",
  "IPiayrpydOodoMoq5L/CtxTqf0WMXv6ptHTpMbg14QKBgQDdWKQStcPWFF2kX425",
  "u0f5glv/8OjQSWxGpZ0bPymn+zMz55D67yp5zdmJ7oec0bGpw198QASF/RFFVvfS",
  "Bq6P816rv8nLf/PNe612lwROsTl+8j8ZNG/WFXY07+We6iqe1HfJw+QeE58Gt66Q",
  "kG1VKhvCqY690N5PYm591FrFqwKBgQDJmm7F2XvjNlqALBcoXs+OQg6yC7A/prF6",
  "NQDr6vjATLmp4jGWPr/52Cd+kQYK0vSdTL79MukSz3Cbzg9m+9nWk1+gMS1jR/To",
  "P7qwMFjven7sj5kQRE84H+DthVzlw1uRlJRluZqB8mkDL2P9qreW+Xx8w44zqkkO",
  "AFrJikl9dQKBgC++RuWiPzOWAPzLf45oTwYKkD2MgSssKyax4klWPm31SP4RHLyD",
  "ie3r8NhHkwjIUkID2jy6sj8Ubv093QZ4Wn7CR9FT9ProBnZ0Dt5dhJhUscooBmQx",
  "Y04SIwUYGbdFWxwXSB9FGZdDNDIGvKiB/pM4GfTLDfbzboBBAwQxIcMxAoGAOoyA",
  "KTN9OEJ7zAeB/jZyvtTOYcTlPccSefRUvS8zaN2fegf38LNum4e8CJTjlVcotVop",
  "iW00pULbaFRSwszXuep49hPyI4gtRxnjBPI1ke8YV2lowYGlJB6V+0Uk8pFm0YO+",
  "CUD670xQVR15Q51FzjHMhotgi/6jUs6ljyx7JVUCgYEAi+Xq5YYY8zgqm3vTTaQ3",
  "hUgFW1m7q/Oi0QzMAmthDeEXuy+7JKWY6liNJVWhiXn5oBitDqk0Q5O1tTaPnKSi",
  "zBbNfTf6+RPw7mHEgdenmWVGWuObp+3AXs9IKicMu/CLzmQc7RfwzzYTuamHMCJV",
  "shmwOZk5qsq8Dr6USMwaIAM=",
  "-----END PRIVATE KEY-----",
  "",
].join("\n");

// Format as dotenv-compatible value (escape actual newlines as \n)
const keyForEnv = `GOOGLE_PRIVATE_KEY="${privateKey.replace(/\n/g, "\\n")}"`;

// Append to existing content
const finalContent = existing.trimEnd() + "\n" + keyForEnv + "\n";
fs.writeFileSync(envPath, finalContent, "utf8");

console.log("✅ .env.local updated successfully!");
console.log("File size:", fs.statSync(envPath).size, "bytes");

// Quick verification
const written = fs.readFileSync(envPath, "utf8");
const lines = written.split("\n").filter(Boolean);
console.log("Total variables:", lines.filter(l => l.includes("=") && !l.startsWith("#")).length);
lines.forEach(line => {
  if (line.includes("=") && !line.startsWith("#")) {
    const [key] = line.split("=");
    console.log(` - ${key}: SET ✅`);
  }
});
