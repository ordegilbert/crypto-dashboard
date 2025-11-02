import React, { useEffect, useState, useRef, useMemo } from "react";
import Pagination from "../components/Pagination";
import CoinTable from "../components/CoinTable";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
}

interface HomeProps {
  coins: Coin[];
}

export const getServerSideProps = async () => {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=idr&per_page=100&page=1"
    );

    const coins = await res.json();

    if (!Array.isArray(coins)) {
      console.error("Unexpected API response:", coins);
      return { props: { coins: [] } };
    }

    return { props: { coins } };
  } catch (error) {
    console.error("Fetch error:", error);
    return { props: { coins: [] } };
  }
};

export default function Home({ coins }: HomeProps) {
  const [data, setData] = useState(coins);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const controller = useRef<AbortController | null>(null);
  const itemsPerPage = 10;

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        if (controller.current) controller.current.abort();
        controller.current = new AbortController();

        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=idr&per_page=100&page=1",
          { signal: controller.current.signal }
        );
        const newData: Coin[] = await res.json();

        if (Array.isArray(newData)) {
          const hasChanged = newData.some(
            (coin, i) => coin.current_price !== data[i]?.current_price
          );
          if (hasChanged) {
            setData(newData);
            setLastUpdated(new Date());
          }
        } else {
          console.warn("Skipping update, API did not return array:", newData);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          console.error(err.message);
        }
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [data]);

  const filteredCoins = useMemo(() => {
    return data.filter((coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredCoins.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCoins = filteredCoins.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-900 to-gray-950 to-80% p-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </div>

      <CoinTable
        coins={paginatedCoins}
        startIndex={startIndex}
        search={search}
        lastUpdate={lastUpdated}
        onSearchChange={setSearch}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}
