export const sum = (transactions, type) => {
  return transactions
    .filter((item) => item.type === type)
    .reduce((total, item) => total + Number(item.amount), 0);
};