import { auth } from "./src/lib/auth";
import { db } from "./src/db";
import { user, account, session } from "./src/db/schema";
import { eq } from "drizzle-orm";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });

async function seed() {
  console.log("⏳ Menyiapkan akun admin...");
  try {
    // Delete existing user if exists (cascade manually)
    const existingUser = await db.select().from(user).where(eq(user.email, "admin@suksesbersama.com"));
    if (existingUser.length > 0) {
        await db.delete(account).where(eq(account.userId, existingUser[0].id));
        await db.delete(session).where(eq(session.userId, existingUser[0].id));
        await db.delete(user).where(eq(user.email, "admin@suksesbersama.com"));
    }

    const res = await auth.api.signUpEmail({
      body: {
        email: "admin@suksesbersama.com",
        password: "password123",
        name: "Pemilik Sukses Bersama",
      }
    });
    console.log("✅ Berhasil membuat akun!");
    console.log("-----------------------------------------");
    console.log("Email    : admin@suksesbersama.com");
    console.log("Password : password123");
    console.log("-----------------------------------------");
    process.exit(0);
  } catch (error: any) {
    console.error("❌ Gagal membuat akun:");
    if (error?.body?.message) {
      console.error(error.body.message);
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

seed();
