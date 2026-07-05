import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {

    const navigate = useNavigate();

    const [customers, setCustomers] = useState(0);
    const [suppliers, setSuppliers] = useState(0);
    const [stockItems, setStockItems] = useState(0);
    const [purchases, setPurchases] = useState(0);
    const [sales, setSales] = useState(0);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        const customerRes = await api.get("/customers");
        const supplierRes = await api.get("/suppliers");
        const stockRes = await api.get("/stock-items");
        const purchaseRes = await api.get("/purchases");
        const saleRes = await api.get("/sales");

        setCustomers(customerRes.data.length);
        setSuppliers(supplierRes.data.length);
        setStockItems(stockRes.data.length);
        setPurchases(purchaseRes.data.length);
        setSales(saleRes.data.length);
    };

    const cardStyle = {
        width: "220px",
        height: "120px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f5f5f5",
        cursor: "pointer",
        textAlign: "center",
        padding: "20px",
        boxShadow: "2px 2px 8px gray"
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1 style={{ textAlign: "center" }}>ERP Dashboard</h1>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "20px",
                    justifyContent: "center"
                }}
            >

                <div style={cardStyle}
                    onClick={() => navigate("/customers")}>
                    <h2>Customers</h2>
                    <h1>{customers}</h1>
                </div>

                <div style={cardStyle}
                    onClick={() => navigate("/suppliers")}>
                    <h2>Suppliers</h2>
                    <h1>{suppliers}</h1>
                </div>

                <div style={cardStyle}
                    onClick={() => navigate("/stock-items")}>
                    <h2>Stock Items</h2>
                    <h1>{stockItems}</h1>
                </div>

                <div style={cardStyle}
                    onClick={() => navigate("/purchases")}>
                    <h2>Purchases</h2>
                    <h1>{purchases}</h1>
                </div>

                <div style={cardStyle}
                    onClick={() => navigate("/sales")}>
                    <h2>Sales</h2>
                    <h1>{sales}</h1>
                </div>

                <div style={cardStyle}
                    onClick={() => navigate("/reports")}>
                    <h2>Reports</h2>
                    <h1>📄</h1>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;