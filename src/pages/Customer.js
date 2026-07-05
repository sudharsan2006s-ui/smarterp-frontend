import React, { useEffect, useState } from "react";
import api from "../services/api";

function Customer() {

    const [customers, setCustomers] = useState([]);

    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");

    const [editId, setEditId] = useState(null);

    // Search State
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        const response = await api.get("/customers");
        setCustomers(response.data);
    };

    const saveCustomer = async () => {

        if (editId == null) {

            await api.post("/customers", {
                name,
                mobile,
                address
            });

        } else {

            await api.put(`/customers/${editId}`, {
                name,
                mobile,
                address
            });

            setEditId(null);
        }

        setName("");
        setMobile("");
        setAddress("");

        loadCustomers();
    };

    const deleteCustomer = async (id) => {

        await api.delete(`/customers/${id}`);

        loadCustomers();
    };

    const editCustomer = (customer) => {

        setEditId(customer.id);
        setName(customer.name);
        setMobile(customer.mobile);
        setAddress(customer.address);
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Customer Management</h1>

            <input
                type="text"
                placeholder="Customer Name"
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

            <button onClick={saveCustomer}>
                {editId == null ? "Save Customer" : "Update Customer"}
            </button>

            <br /><br />

            {/* Search Box */}

            <input
                type="text"
                placeholder="Search Customer..."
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

                    {customers
                        .filter((customer) =>
                            customer.name
                                .toLowerCase()
                                .includes(search.toLowerCase())
                        )
                        .map((customer) => (
                            <tr key={customer.id}>
                                <td>{customer.id}</td>
                                <td>{customer.name}</td>
                                <td>{customer.mobile}</td>
                                <td>{customer.address}</td>
                                <td>
                                    <button onClick={() => editCustomer(customer)}>
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteCustomer(customer.id)}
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

export default Customer;