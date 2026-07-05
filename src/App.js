import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customer from "./pages/Customer";
import Supplier from "./pages/Supplier";
import StockItem from "./pages/StockItem";
import Purchase from "./pages/Purchase";
import Sale from "./pages/Sale";
import Reports from "./pages/Reports";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customers" element={<Customer />} />  
        <Route path="/suppliers" element={<Supplier />} />   
        <Route path="/stock-items" element={<StockItem />} />
        <Route path="/purchases" element={<Purchase />} />
        <Route path="/sales" element={<Sale />} />
        <Route path="/reports" element={<Reports />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;