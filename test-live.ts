import { getLiveSalesData } from "./src/lib/google-sheets";

require("dotenv").config({ path: ".env.local" });

async function test() {
  console.log("⏳ Fetching live data...");
  const data = await getLiveSalesData();
  console.log(`\n✅ Total records: ${data.length}`);
  
  if (data.length === 0) {
    console.log("⚠️  Tidak ada data ditemukan");
    return;
  }

  console.log("\n📊 Sample 3 records pertama:");
  data.slice(0, 3).forEach(d => {
    console.log(`  - [${d.date}] ${d.storeId}: cashless=Rp${d.cashlessAmount.toLocaleString()}, nonCashless=Rp${d.nonCashlessAmount.toLocaleString()}, qty=${d.totalOrders}`);
  });

  // Unique stores
  const stores = [...new Set(data.map(d => d.storeId))];
  console.log(`\n🏪 Toko ditemukan (${stores.length}):`);
  stores.forEach(s => console.log(`  - "${s}"`));
}

test().catch(console.error);
