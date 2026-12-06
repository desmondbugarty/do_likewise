import React, { useState } from "react";
import "../../css/AdminPages.css";

const Customers = () => {

    const customers = [
        {
            id: "1",
            name: "Kwame Mensah",
            email: "kwame@gmail.com",
            password: "bangarb",
            phoneNumber: "03555262678",
            status: "Delivered",
            orders: 6,
            location: "Atonsu"
        },
        {
           id: "2",
            name: "Ama Boateng",
            email: "Ama@gmail.com",
            password: "bangarb",
            phoneNumber: "03555262678",
            status: "Pending",
            orders: 6,
            location: "Adum"
        },
        {
            id: "3",
            name: "John Smith",
            email: "Smith@gmail.com",
            password: "bangarb",
            phoneNumber: "0636353535",
            status: "Processing",
            orders: 34,
            location: "Agogo"
        },
        {
            id: "4",
            name: "Akosua Asante",
            email: "Akosua@gmail.com",
            password: "bangarb",
            phoneNumber: "03555262678",
            status: "Delivered",
            orders: 9,
            location: "Kuwiat"
        },
    ];

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Customers</h1>
                    <p>Manage your customers.</p>
                </div>
                <div className="page-count">
                    {Customers.lenth} Customers
                </div>

            </div>
            <div className="page-card">
                <div className="table-header">
                    <h2>Customers List</h2>
                    <input
                    type="text"
                    placeholder="Search customers..."
                    />
                
                </div>
                <div className="table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Customers</th>
                                <th>Email</th>
                                <th>Password</th>
                                <th>PhoneNumber</th>
                                <th>Status</th>
                                <th>Orders</th>
                                <th>Location</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map(customer => (
                                <tr key={customer.id}>
                                    <td>
                                        <strong>{customer.name}</strong>
                                    </td>

                                    <td>
                                        {customer.email}
                                    </td>

                                    <td>
                                        {customer.password}
                                    </td>

                                    <td>
                                        {customer.phoneNumber}
                                    </td>

                                    <td>
                                        {customer.status}
                                    </td>

                                    <td>
                                        {customer.orders}
                                    </td>

                                    <td>
                                        {customer.location}
                                    </td>

                                    <td>
                                        {customer.role}
                                    </td>

                                    <td>
                                        <button className="edit-btn">
                                            View
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
};

export default Customers;

    