import React, { useEffect, useState } from "react";
import api from "../services/api";

function Supplier() {

    const [suppliers, setSuppliers] = useState([]);

    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");

    const [editId, setEditId] = useState(null);

    // Search State
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadSuppliers();
    }, []);

    const loadSuppliers = async () => {
        const response = await api.get("/suppliers");
        setSuppliers(response.data);
    };

    const saveSupplier = async () => {

        if (editId == null) {

            await api.post("/suppliers", {
                name,
                mobile,
                address
            });

        } else {

            await api.put(`/suppliers/${editId}`, {
                name,
                mobile,
                address
            });

            setEditId(null);
        }

        setName("");
        setMobile("");
        setAddress("");

        loadSuppliers();
    };

    const editSupplier = (supplier) => {
        setEditId(supplier.id);
        setName(supplier.name);
        setMobile(supplier.mobile);
        setAddress(supplier.address);
    };

    const deleteSupplier = async (id) => {
        await api.delete(`/suppliers/${id}`);
        loadSuppliers();
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Supplier Management</h1>

            <input
                type="text"
                placeholder="Supplier Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Mobile"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
            />

            <br /><br />

            <button onClick={saveSupplier}>
                {editId == null ? "Save Supplier" : "Update Supplier"}
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Search Supplier..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {suppliers
                        .filter((supplier) =>
                            supplier.name
                                .toLowerCase()
                                .includes(search.toLowerCase())
                        )
                        .map((supplier) => (
                            <tr key={supplier.id}>
                                <td>{supplier.id}</td>
                                <td>{supplier.name}</td>
                                <td>{supplier.mobile}</td>
                                <td>{supplier.address}</td>
                                <td>
                                    <button onClick={() => editSupplier(supplier)}>
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteSupplier(supplier.id)}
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

export default Supplier;