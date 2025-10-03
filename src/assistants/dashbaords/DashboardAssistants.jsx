import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom"; // ✅ add this
import "./DashboardAssistants.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = {
    accounts: 1250,
    visitors: 8420,
    authors: 85,
    booksSold: 3240,
    booksNotSold: 760,
    bestSellingBooks: 42,
    leastSellingBooks: 18,
  };

  const statsData = [
    { name: "Existing Accounts", value: stats.accounts, key: "accounts" },
    { name: "Visitors", value: stats.visitors, key: "visitors" },
    { name: "Authors", value: stats.authors, key: "authors" },
    { name: "Books Sold", value: stats.booksSold, key: "booksSold" },
    { name: "Books Not Sold", value: stats.booksNotSold, key: "booksNotSold" },
    { name: "Best-selling Books", value: stats.bestSellingBooks, key: "best" },
    { name: "Least-selling Books", value: stats.leastSellingBooks, key: "least" },
  ];

  const columnHelper = createColumnHelper();
  const columns = [
    columnHelper.accessor("name", {
      header: "Statistic",
      cell: (info) => {
        const row = info.row.original;
        return (
          <span
            style={{ cursor: row.key === "accounts" ? "pointer" : "default", color: row.key === "accounts" ? "blue" : "inherit" }}
            onClick={() => {
              if (row.key === "accounts") {
                navigate("/accounts"); // ✅ navigate on click
              }
            }}
          >
            {info.getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("value", {
      header: "Value",
      cell: (info) => info.getValue(),
    }),
  ];

  const table = useReactTable({
    data: statsData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      <table className="stats-table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
