import React, { useState } from "react";
import "../../css/adminPages.css";

const Orders = () => {

    const orders = [
        {
            id: "#ORD-001",
            customer: "Kwame Mensah",
            product: "Wireless Headphones",
            amount: 450,
            status: "Delivered"
        },
        {
            id: "#ORD-002",
            customer: "Ama Boateng",
            product: "Smart Watch",
            amount: 780,
            status: "pending"
        },
        {
            id: "#ORD-003",
            customer: "John Smith",
            product: "Nike Sneakers",
            amount: 650,
            status: "proccessing"
        },
        {
            id: "#ORD-004",
            customer: "Akosua Asante",
            product: "Laptop Backpack",
            amount: 320,
            status: "Delivered"
        },
    ];

    return (
        <div className="admin-page">
            <div className="page-header  ">
                <div>
                    <h1>Orders</h1>
                    <p>View and manage customer orders.</p>
                </div>
            </div>
            <div className="order-stat-grid">
                <div className="mini-card">
                    <span></span>
                    <div>
                        <small>Total orders</small>
                        <h2>1,248</h2>
                    </div>
                </div>

               <div className="mini-card">
                    <span></span>
                    <div>
                        <small>Pending</small>
                        <h2>248</h2>
                    </div>
                </div>

                <div className="mini-card">
                    <span></span>
                    <div>
                        <small>Processing</small>
                        <h2>1,248</h2>
                    </div>

                    <div className="mini-card">
                    <span></span>
                    <div>
                        <small>Delivered</small>
                        <h2>1,248</h2>
                    </div>
                </div>
                </div>
                <div className="page-card">
                    <div className="table-header">
                        <h2>Recent Orders</h2>
                    </div>
                    <div className="table-wrapper">
                        <table className="admin-table">

                            <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td>
                                        <strong>{order.id}</strong>
                                    </td>

                                    <td>
                                        {order.customer}
                                    </td>

                                    <td>
                                        {order.product}
                                    </td>

                                    <td>
                                        Gh {order.amount}
                                    </td>
                                    <td>
                                        <span 
                                        className={`badge ${
                                            order.status === 
                                            "Delivered" ? "sucess" : order.status ===
                                            "Pending" ? "warning" : "info"                                     
                                        }`}
                                        >
                                            {order.status}
                                        </span>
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

        </div>
    )
}

export default Orders;

    