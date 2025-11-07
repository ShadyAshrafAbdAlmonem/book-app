
export const fetchDashboardStats = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    accounts: 1250,
    visitors: 8420,
    authors: 85,
    booksSold: 3240,
    booksNotSold: 760,
    bestSellingBooks: 42,
    leastSellingBooks: 18,
  };
};