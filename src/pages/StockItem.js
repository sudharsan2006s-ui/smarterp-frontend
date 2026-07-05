import React, { useEffect, useState } from "react";
import api from "../services/api";

function StockItem() {

    const [stockItems, setStockItems] = useState([]);

    const [itemName, setItemName] = useState("");
    const [purchasePrice, setPurchasePrice] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [quantity, setQuantity] = useState("");

    const [editId, setEditId] = useState(null);

    // Search State
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadStockItems();
    }, []);

    const loadStockItems = async () => {
        const response = await api.get("/stock-items");
        setStockItems(response.data);
    };

    const saveStockItem = async () => {

        const stockItem = {
            itemName,
            purchasePrice,
            sellingPrice,
            quantity
        };

        if (editId == null) {
            await api.post("/stock-items", stockItem);
        } else {
            await api.put(`/stock-items/${editId}`, stockItem);
            setEditId(null);
        }

        setItemName("");
        setPurchasePrice("");
        setSellingPrice("");
        setQuantity("");

        loadStockItems();
    };

    const editStockItem = (item) => {
        setEditId(item.id);
        setItemName(item.itemName);
        setPurchasePrice(item.purchasePrice);
        setSellingPrice(item.sellingPrice);
        setQuantity(item.quantity);
    };

    const deleteStockItem = async (id) => {
        await api.delete(`/stock-items/${id}`);
        loadStockItems();
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Stock Item Management</h1>

            <input
                type="text"
                placeholder="Item Name"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Purchase Price"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Selling Price"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />

            <br /><br />

            <button onClick={saveStockItem}>
                {editId == null ? "Save Stock Item" : "Update Stock Item"}
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Search Stock Item..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Item Name</th>
                        <th>Purchase Price</th>
                        <th>Selling Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {stockItems
                        .filter((item) =>
                            item.itemName
                                .toLowerCase()
                                .includes(search.toLowerCase())
                        )
                        .map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.itemName}</td>
                                <td>{item.purchasePrice}</td>
                                <td>{item.sellingPrice}</td>
                                <td>{item.quantity}</td>
                                <td>
                                    <button onClick={() => editStockItem(item)}>
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteStockItem(item.id)}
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

export default StockItem;