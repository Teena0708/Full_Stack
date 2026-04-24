import React, { useState } from "react";
import Form from "./Components/Form";
import TransactionItem from "./Components/TransactionItem";
import TransactionList from "./Components/TransactionList";
import { sum } from "./Components/Utils";

function App() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  };

  const totalIncome = sum(transactions, "income");
  const totalExpense = sum(transactions, "expense");

  return (
    <div>
      <h2>Expense Tracker</h2>

      <h3>Total Income: ₹{totalIncome}</h3>
      <h3>Total Expense: ₹{totalExpense}</h3>

      <Form addTransaction={addTransaction} />
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}

export default App;