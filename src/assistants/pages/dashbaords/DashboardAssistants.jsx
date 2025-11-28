import React, { useEffect, useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { fetchDashboardStats } from "../../../api/dashboardStats/dashboardStats"; 
import "./DashboardAssistants.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
      } catch (err) {
        setError("Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const statsData = useMemo(
    () =>
      stats
        ? [
            { name: "Existing Accounts", value: stats.accounts, key: "accounts" },
            { name: "Visitors", value: stats.visitors, key: "visitors" },
            { name: "Authors", value: stats.authors, key: "authors" },
            { name: "Books Sold", value: stats.booksSold, key: "booksSold" },
            { name: "Books Not Sold", value: stats.booksNotSold, key: "booksNotSold" },
            { name: "Best-selling Books", value: stats.bestSellingBooks, key: "best" },
            { name: "Least-selling Books", value: stats.leastSellingBooks, key: "least" },
          ]
        : [],
    [stats]
  );

  const columns = useMemo(
    () => {
      const columnHelper = createColumnHelper();
      return [
        columnHelper.accessor("name", {
          header: "Statistic",
          cell: (info) => {
            const row = info.row.original;
            return (
              <span
                style={{
                  cursor: row.key === "accounts" ? "pointer" : "default",
                  color: row.key === "accounts" ? "blue" : "inherit",
                }}
                onClick={() => row.key === "accounts" && navigate("/accounts")}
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
    },
    [navigate]
  );

  const table = useReactTable({
    data: statsData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-spinner">Loading dashboard…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error-message">{error}</div>
      </div>
    );
  }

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