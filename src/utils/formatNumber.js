
export const formatNumber = (num) =>
  String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ",");


export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

