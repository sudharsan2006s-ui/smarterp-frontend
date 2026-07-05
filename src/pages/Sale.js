import React, { useEffect, useState } from "react";
import api from "../services/api";

function Sale() {

    const [sales, setSales] = useState([]);

    const [customers, setCustomers] = useState([]);
    const [items, setItems] = useState([]);

    const [customerId, setCustomerId] = useState("");
    const [itemId, setItemId] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [saleDate, setSaleDate] = useState("");

    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadSales();
    }, []);

    const loadSales = async () => {

        const saleRes = await api.get("/sales");
        const customerRes = await api.get("/customers");
        const itemRes = await api.get("/stock-items");

        // Save dropdown data
        setCustomers(customerRes.data);
        setItems(itemRes.data);

        // Create customer map
        const customerMap = {};
        customerRes.data.forEach(customer => {
            customerMap[customer.id] = customer.name;
        });

        // Create item map
        const itemMap = {};
        itemRes.data.forEach(item => {
            itemMap[item.id] = item.itemName;
        });

        // Add names to sales
        const updatedSales = saleRes.data.map(sale => ({
            ...sale,
            customerName: customerMap[sale.customerId],
            itemName: itemMap[sale.itemId]
        }));

        setSales(updatedSales);
    };

    const saveSale = async () => {

        const sale = {
            customerId,
            itemId,
            quantity,
            price,
            saleDate
        };

        if (editId == null) {
            await api.post("/sales", sale);
        } else {
            await api.put(`/sales/${editId}`, sale);
            setEditId(null);
        }

        setCustomerId("");
        setItemId("");
        setQuantity("");
        setPrice("");
        setSaleDate("");

        loadSales();
    };

    const editSale = (sale) => {
        setEditId(sale.id);
        setCustomerId(sale.customerId);
        setItemId(sale.itemId);
        setQuantity(sale.quantity);
        setPrice(sale.price);
        setSaleDate(sale.saleDate);
    };

    const deleteSale = async (id) => {
        await api.delete(`/sales/${id}`);
        loadSales();
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Sales Management</h1>

            <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
            >
                <option value="">Select Customer</option>

                {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                        {customer.name}
                    </option>
                ))}
            </select>

            <br /><br />

            <select
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
            >
                <option value="">Select Item</option>

                {items.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.itemName}
                    </option>
                ))}
            </select>

            <br /><br />

            <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <br /><br />

            <input
                type="date"
                value={saleDate}
                onChange={(e) => setSaleDate(e.target.value)}
            />

            <br /><br />

            <button onClick={saveSale}>
                {editId == null ? "Save Sale" : "Update Sale"}
            </button>

            <br /><br />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Sale Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {sales.map((sale) => (
                        <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.customerName}</td>
                            <td>{sale.itemName}</td>
                            <td>{sale.quantity}</td>
                            <td>{sale.price}</td>
                            <td>{sale.saleDate}</td>
                            <td>
                                <button onClick={() => editSale(sale)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteSale(sale.id)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Sale;