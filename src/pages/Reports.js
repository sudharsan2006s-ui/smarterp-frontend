import React, { useEffect, useState } from "react";
import api from "../services/api";

function Reports() {

    const [customers, setCustomers] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [stockItems, setStockItems] = useState([]);
    const [purchases, setPurchases] = useState([]);
    const [sales, setSales] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {
        const customerRes = await api.get("/customers");
        const supplierRes = await api.get("/suppliers");
        const stockRes = await api.get("/stock-items");
        const purchaseRes = await api.get("/purchases");
        const saleRes = await api.get("/sales");

        setCustomers(customerRes.data);
        setSuppliers(supplierRes.data);
        setStockItems(stockRes.data);
        setPurchases(purchaseRes.data);
        setSales(saleRes.data);
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>ERP Reports</h1>

            <h2>Customer Report</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map(customer => (
                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{customer.name}</td>
                            <td>{customer.mobile}</td>
                            <td>{customer.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <h2>Supplier Report</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    {suppliers.map(supplier => (
                        <tr key={supplier.id}>
                            <td>{supplier.id}</td>
                            <td>{supplier.name}</td>
                            <td>{supplier.mobile}</td>
                            <td>{supplier.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <h2>Stock Item Report</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Item Name</th>
                        <th>Purchase Price</th>
                        <th>Selling Price</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {stockItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.itemName}</td>
                            <td>{item.purchasePrice}</td>
                            <td>{item.sellingPrice}</td>
                            <td>{item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <h2>Purchase Report</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Supplier ID</th>
                        <th>Item ID</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Purchase Date</th>
                    </tr>
                </thead>
                <tbody>
                    {purchases.map(purchase => (
                        <tr key={purchase.id}>
                            <td>{purchase.id}</td>
                            <td>{purchase.supplierId}</td>
                            <td>{purchase.itemId}</td>
                            <td>{purchase.quantity}</td>
                            <td>{purchase.price}</td>
                            <td>{purchase.purchaseDate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <h2>Sales Report</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer ID</th>
                        <th>Item ID</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Sale Date</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map(sale => (
                        <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.customerId}</td>
                            <td>{sale.itemId}</td>
                            <td>{sale.quantity}</td>
                            <td>{sale.price}</td>
                            <td>{sale.saleDate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Reports;