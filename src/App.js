import React, { useState, useMemo, useTransition } from "react"; // 1. Tambahkan useTransition di sini
import { useProducts } from "./hooks/useProducts";
import { expensiveCalculation } from "./utils/helpers";
import ProductList from "./components/ProductList";
import FilterBar from "./components/FilterBar";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  const { products, loading, error } = useProducts();
  const [filter, setFilter] = useState("all");
  
  // 2. Inisialisasi useTransition
  const [isPending, startTransition] = useTransition();
  
  // ✅ useMemo: hanya hitung ulang jika products atau filter berubah
  const filteredProducts = useMemo(() => {
    console.log("Menjalankan expensiveCalculation");
    return expensiveCalculation(products, filter);
  }, [products, filter]);
  
  console.log("App render");

  // 3. Fungsi handler baru untuk mengubah filter menggunakan transition
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  // Pengondisian loading dan error ditaruh di sini sebelum return utama
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Product Dashboard</h1>
      {/* 4. Ubah setFilter menjadi handleFilterChange */}
      <FilterBar filter={filter} setFilter={handleFilterChange} />
      
      {/* 5. BONUS: Beri indikator transparan tipis jika proses filter sedang loading di background */}
      <div style={{ opacity: isPending ? 0.5 : 1, transition: "opacity 0.2s" }}>
        <ErrorBoundary>
          <ProductList products={filteredProducts} />
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default App;