import { CircleChevronDown, CircleChevronUp, Search, X } from "lucide-react";
import { useState, useEffect } from "react";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
}

interface CoinTableProps {
  coins: Coin[];
  startIndex: number;
  search: string;
  lastUpdate: Date;
  onSearchChange: (value: string) => void;
}

export default function CoinTable({
  coins,
  startIndex,
  search,
  lastUpdate,
  onSearchChange,
}: CoinTableProps) {
  const [timeRefresh, setTimeRefresh] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRefresh((prev) => prev + 1); 
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getTimeSinceUpdate = () => {
    const seconds = Math.floor((Date.now() - lastUpdate.getTime()) / 1000);
    return seconds < 5
      ? "Just now"
      : seconds < 60
      ? `${seconds}s ago`
      : `${Math.floor(seconds / 60)}m ago`;
  };

  return (
    <div className="overflow-x-auto pl-8 pr-8 pb-8 pt-4 bg-black/30 text-gray-100 rounded-lg shadow-xl">
      <div className="p-4 flex justify-between items-center border-b border-gray-700">
        <div className="flex">
          <h2 className="text-2xl font-semibold">Live Market</h2>
          <div className="ml-4 text-sm text-gray-600 flex items-center gap-2">
            <span>Last updated: {getTimeSinceUpdate()}</span>
          </div>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />

          <input
            type="text"
            placeholder="Search token..."
            className="w-full pl-9 pr-8 py-2 text-sm rounded-lg border border-gray-700 bg-gray-800 text-gray-100 shadow-sm focus:ring-2 focus:ring-cyan-700 outline-none"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />

          {search && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border-separate border-spacing-y-3">
          <thead className="text-left text-gray-500 text-sm uppercase">
            <tr>
              <th className="p-3 w-1/24">#</th>
              <th className="p-3 w-8/24">Name</th>
              <th className="p-3 w-4/24">Symbol</th>
              <th className="p-3 w-6/24">Price (IDR)</th>
              <th className="p-3 w-4/24">24h Change</th>
            </tr>
          </thead>
          <tbody>
            {coins.length > 0 ? (
              coins.map((coin, index) => (
                <tr
                  key={coin.id}
                  className="h-16 bg-gray-900 rounded-xl shadow-sm"
                  style={{ overflow: "hidden" }}
                >
                  <td className="px-4 py-3 text-gray-400 text-sm font-medium rounded-l-xl">
                    {startIndex + index + 1}
                  </td>
                  <td className="px-4 py-5 align-middle">
                    <div className="flex items-center gap-3">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="w-8 h-8 rounded-full object-contain"
                      />
                      <span className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                        {coin.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 uppercase font-semibold text-gray-100">
                    {coin.symbol}
                  </td>
                  <td className="px-4 py-3 text-gray-100 font-medium">
                    {"Rp. "}{coin.current_price.toLocaleString("id-ID")}{",-"}
                  </td>
                  <td
                    className={`px-4 py-3 font-semibold rounded-r-xl ${
                      coin.price_change_percentage_24h > 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    <div className="flex justify-start items-center gap-1">
                    {
                      coin.price_change_percentage_24h > 0
                        ? <CircleChevronUp/>: <CircleChevronDown/>
                    }{
                      coin.price_change_percentage_24h > 0
                        ? "+": ""
                    }{coin.price_change_percentage_24h.toFixed(2)}%
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="text-center text-gray-500 italic py-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm"
                >
                  No tokens found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
