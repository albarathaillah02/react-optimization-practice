export const expensiveCalculation = (products, filter) => {
  console.log("⚠️ Komputasi berat berjalan...");
  let result = [...products];
  for (let i = 0; i < 10000000; i++) {} // delay simulasi
  if (filter === "expensive") {
    result = result.filter(p => p.price > 100);
  }
  return result;
};
