import { v4 as uuidv4 } from "uuid";


const fakeJwt = (payload) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const pl = btoa(
    JSON.stringify({ ...payload, iat: Date.now() / 1000 })
  );
  const signature = btoa("fake-signature"); 
  return `${header}.${pl}.${signature}`;
};


export const FAKE_ACCOUNTS = [
  {
    id: uuidv4(),
    name: "Admin User",
    email: "admin@bookstore.com",
    password: "Admin123!",
    role: "admin",
  },
  {
    id: uuidv4(),
    name: "Alice Assistant",
    email: "alice@bookstore.com",
    password: "Assist123!",
    role: "assistant",
  },
  {
    id: uuidv4(),
    name: "Bob User",
    email: "bob@bookstore.com",
    password: "User123!",
    role: "user",
  },
  {
    id: uuidv4(),
    name: "Carol User",
    email: "carol@bookstore.com",
    password: "User123!",
    role: "user",
  },
];


const SEED_FLAG = "fakeAccountsSeeded";

export const seedFakeAccounts = () => {
  if (localStorage.getItem(SEED_FLAG)) {
    console.info("Fake accounts already seeded – skipping.");
    return;
  }

  FAKE_ACCOUNTS.forEach((acc) => {
    const token = fakeJwt({ sub: acc.id, role: acc.role });

    localStorage.setItem(`authUser_${acc.email}`, JSON.stringify(acc));

    localStorage.setItem(`authToken_${acc.email}`, token);
  });

  localStorage.setItem(SEED_FLAG, "true");
  console.log(`Seeded ${FAKE_ACCOUNTS.length} fake accounts`);
};


export const clearFakeAccounts = () => {
  FAKE_ACCOUNTS.forEach((acc) => {
    localStorage.removeItem(`authUser_${acc.email}`);
    localStorage.removeItem(`authToken_${acc.email}`);
  });
  localStorage.removeItem(SEED_FLAG);
  console.log("All fake accounts cleared");
};