import { v4 as uuidv4 } from "uuid";


const fakeJwt = (payload) =>
  btoa(JSON.stringify({ ...payload, iat: Date.now() / 1000 }));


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


export const seedFakeAccounts = () => {
  const key = "fakeAccountsSeeded";
  if (localStorage.getItem(key)) return; 

  FAKE_ACCOUNTS.forEach((acc) => {
    const token = fakeJwt({ sub: acc.id, role: acc.role });
    const enriched = { ...acc, token };

    localStorage.setItem(`authUser_${acc.email}`, JSON.stringify(enriched));
    localStorage.setItem(`authToken_${acc.email}`, token);
  });

  localStorage.setItem(key, "true");
  console.log("Fake accounts seeded into localStorage");
};