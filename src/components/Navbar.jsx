
import React from "react";
import { Wallet, Download } from "lucide-react";

export default function Navbar({ onExport }) {
  return (
    <header className="navbar">
      <a className="brand" href="#" aria-label="Moneta home">
        <span className="brand-mark">
          <Wallet size={22} />
        </span>
        <span>
          <strong>moneta</strong>
          <small>PERSONAL FINANCE</small>
        </span>
      </a>

      <div className="nav-actions">
        <span className="nav-caption">
          Your money, in perspective.
        </span>

        <button
          className="button button-primary"
          onClick={onExport}
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>
    </header>
  );
}
