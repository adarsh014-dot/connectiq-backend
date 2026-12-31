// Day 5 homework: add at least five accounts to the database through the signup API.
// Run the backend first, then: node scripts/seed-test-accounts.mjs
// Safe to run again: existing accounts are reported and skipped.
const API = process.env.API_URL || "http://localhost:8000";

const accounts = [
  { name: "Priya Sharma", username: "priya_sharma", email: "priya.sharma@example.com", password: "Test@1234" },
  { name: "Rahul Verma", username: "rahul_verma", email: "rahul.verma@example.com", password: "Test@1234" },
  { name: "Ananya Iyer", username: "ananya_iyer", email: "ananya.iyer@example.com", password: "Test@1234" },
  { name: "Karan Mehta", username: "karan_mehta", email: "karan.mehta@example.com", password: "Test@1234" },
  { name: "Sneha Patil", username: "sneha_patil", email: "sneha.patil@example.com", password: "Test@1234" },
];

let created = 0;
let existing = 0;

for (const account of accounts) {
  const res = await fetch(`${API}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(account),
  });
  const body = await res.json().catch(() => ({}));

  if (res.status === 201) {
    created++;
    console.log(`✅ created  ${account.username} (${account.email})`);
  } else if (res.status === 409) {
    existing++;
    console.log(`↩️  exists   ${account.username} (${account.email})`);
  } else {
    console.error(`❌ failed   ${account.username}: ${res.status} ${body.message || ""}`);
  }
}

console.log(`\nDone: ${created} created, ${existing} already existed, ${accounts.length} accounts in the list.`);
