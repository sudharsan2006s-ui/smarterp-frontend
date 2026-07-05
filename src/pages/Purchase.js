import React, { useEffect, useState } from "react";
import api from "../services/api";

function Purchase() {

    const [purchases, setPurchases] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [items, setItems] = useState([]);

    const [supplierId, setSupplierId] = useState("");
    const [itemId, setItemId] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [purchaseDate, setPurchaseDate] = useState("");

    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadPurchases();
    }, []);

    const loadPurchases = async () => {

        const purchaseRes = await api.get("/purchases");
        const supplierRes = await api.get("/suppliers");
        const itemRes = await api.get("/stock-items");

        // Store dropdown data
        setSuppliers(supplierRes.data);
        setItems(itemRes.data);

        // Create supplier map
        const supplierMap = {};
        supplierRes.data.forEach(supplier => {
            supplierMap[supplier.id] = supplier.name;
        });

        // Create item map
        const itemMap = {};
        itemRes.data.forEach(item => {
            itemMap[item.id] = item.itemName;
        });

        // Add supplierName and itemName
        const updatedPurchases = purchaseRes.data.map(purchase => ({
            ...purchase,
            supplierName: supplierMap[purchase.supplierId],
            itemName: itemMap[purchase.itemId]
        }));

        setPurchases(updatedPurchases);
    };

    const savePurchase = async () => {

        const purchase = {
            supplierId,
            itemId,
            quantity,
            price,
            purchaseDate
        };

        if (editId == null) {
            await api.post("/purchases", purchase);
        } else {
            await api.put(`/purchases/${editId}`, purchase);
            setEditId(null);
        }

        setSupplierId("");
        setItemId("");
        setQuantity("");
        setPrice("");
        setPurchaseDate("");

        loadPurchases();
    };

    const editPurchase = (purchase) => {
        setEditId(purchase.id);
        setSupplierId(purchase.supplierId);
        setItemId(purchase.itemId);
        setQuantity(purchase.quantity);
        setPrice(purchase.price);
        setPurchaseDate(purchase.purchaseDate);
    };

    const deletePurchase = async (id) => {
        await api.delete(`/purchases/${id}`);
        loadPurchases();
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Purchase Management</h1>

            <select
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
            >
                <option value="">Select Supplier</option>

                {suppliers.map((supplier) => (
                    <option key={supplier.id} value={supplier.id}>
                        {supplier.name}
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
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
            />

            <br /><br />

            <button onClick={savePurchase}>
                {editId == null ? "Save Purchase" : "Update Purchase"}
            </button>

            <br /><br />

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Supplier</th>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Purchase Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {purchases.map((purchase) => (
                        <tr key={purchase.id}>
                            <td>{purchase.id}</td>
                            <td>{purchase.supplierName}</td>
                            <td>{purchase.itemName}</td>
                            <td>{purchase.quantity}</td>
                            <td>{purchase.price}</td>
                            <td>{purchase.purchaseDate}</td>
                            <td>
                                <button onClick={() => editPurchase(purchase)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => deletePurchase(purchase.id)}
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

export default Purchase;