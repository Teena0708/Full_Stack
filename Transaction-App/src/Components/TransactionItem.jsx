const TransactionItem = ({ transaction, deleteTransaction }) => {
  const { id, text, amount, type } = transaction;

  return (
    <div>
      <span>
        {text} - ₹{amount} ({type})
      </span>

      <button onClick={() => deleteTransaction(id)}>
        Delete
      </button>
    </div>
  );
};

export default TransactionItem;