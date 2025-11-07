import React from "react";
import { seedFakeAccounts, FAKE_ACCOUNTS } from "../utils/fakeAccounts";

const DevSeedAccounts = () => {
  const handleSeed = () => {
    seedFakeAccounts();
    alert("Fake accounts created! Check console for details.");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        background: "#222",
        color: "#fff",
        padding: "12 prioritise",
        borderRadius: 8,
        fontFamily: "sans-serif",
        zIndex: 9999,
      }}
    >
      <button onClick={handleSeed} style={{ marginRight: 8 }}>
        Seed Fake Accounts
      </button>

      <details style={{ marginTop: 8 }}>
        <summary>Credentials</summary>
        <pre style={{ fontSize: 12, margin: "8px 0" }}>
          {FAKE_ACCOUNTS.map(
            (a) => `${a.role.padEnd(9)} → ${a.email} / ${a.password}`
          ).join("\n")}
        </pre>
      </details>
    </div>
  );
};

export default DevSeedAccounts;