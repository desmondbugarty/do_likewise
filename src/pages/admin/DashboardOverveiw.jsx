import React from "react";
import "../../css/DashboardOverview.css";

const DashboardOverview = () => {
    
const stats = [
    {
        title: "Total Sales",
        value: "GH 24,580",
        Change: "+12.5%",
        type: "green"
    },

    {
        title: "Total Orders",
        value: "1,248",
        Change: "+8.2%",
        type: "blue"
    },

    {
        title: "Customers",
        value: "856",
        Change: "+5.5%",
        type: "purple"
    },

    {
        title: "Products",
        value: "324",
        Change: "+3.5%",
        type: "orange"
    },
];

const recentOrders = [
    {
        id: "#ORD-001",
        customer: "Kwame Mensah",
        product: "Wierless Headphones",
        amount: "GH 450",
        status: "Pending"
    },

    {
        id: "#ORD-002",
        customer: "Ama Boateng",
        product: "Smart Watch",
        amount: "GH 780",
        status: "Delivered"
    },

    {
        id: "#ORD-003",
        customer: "John Smith",
        product: "Nike Sneakers",
        amount: "GH 670",
        status: "Processing"
    },

    {
        id: "#ORD-004",
        customer: "Akosua Asante",
        product: "Laptop Backpack",
        amount: "GH 360",
        status: "Delivered"
    },

    {
        id: "#ORD-005",
        customer: "Micheal Doe",
        product: "Bluetooth Speaker",
        amount: "GH 450",
        status: "Pending"
    },
];

return (
    <div className="dashboard">
        <div className="dashboard-header">
            <div>
                <h1>Dashboard Overview</h1>
                <p>
                    Welcome back! Here's what's happening
                    with your store today.
                </p>
            </div>
            <button className="add-product-btn">
                + Add Product
            </button>
        </div>
        <div className="sats-grid">
            {stats.map((stat, index) => (
                <div className="stat-card"
                key={index}>
                    <div className={`stat-icon $ {stat.type}`}>
                        {stat.icon}
                    </div>
                    <div className="stat-information">
                        <p>{stat.title}</p>
                        <h2>{stat.value}</h2>
                        <span className="stat-change">
                            {stat.Change}
                        </span>
                        <small>from last month</small>
                    </div>

                </div>
            ))}
        </div>

        <div className="dashboard-grid">
            <div className="dashboard-card
            sales-card">
                <div className="card-header">
                    <div>
                        <h2>Sales Overview</h2>
                        <p>Monthly sales performance</p>
                    </div>
                    <select>
                        <option>Last 7 months</option>
                        <option>Last 30 days</option>
                        <option>This year</option>
                    </select>
                </div>
                <div className="sales-chart">
                    <div className="chart-value">
                        GH24,455
                    </div>
                    <div className="chart-bars">
                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "45%"}}>
                            </div>
                            <span>Jun</span>
                        </div>

                       <div className="bar-container">
                            <div className="bar"
                            style={{ height: "65%"}}>
                            </div>
                            <span>Jul</span>
                        </div>

                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "50%"}}>
                            </div>
                            <span>Aug</span>
                        </div>

                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "80%"}}>
                            </div>
                            <span>Sep</span>
                        </div>

                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "70%"}}>
                            </div>
                            <span>Oct</span>
                        </div>

                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "90%"}}>
                            </div>
                            <span>Nov</span>
                        </div>

                        <div className="bar-container">
                            <div className="bar"
                            style={{ height: "100%"}}>
                            </div>
                            <span>Dec</span>
                        </div>

                    </div>

                </div>

            </div>

            <div className="dashboard-card
            summary-card">
                <div className="card-header">
                    <div>
                        <h2>Quick Summary</h2>
                        <p>Store performance</p>
                    </div>
                </div>

                <div className="summary-item">
                    <span>Conversion Rate</span>
                    <strong>4.8%</strong>
                </div>

                <div className="summary-item">
                    <span>Average Order</span>
                    <strong>GH 423</strong>
                </div>

                <div className="summary-item">
                    <span>Pending Orders</span>
                    <strong>56</strong>
                </div>

                <div className="summary-item">
                    <span>Low Stock Products</span>
                    <strong>12</strong>
                </div>
            </div>
        </div>

        <div className="dashboard-card
        orders-card">
            <div className="card-header">
                <div>
                    <h2>Recent Orders</h2>
                    <p>Latest orders from your customers</p>
                </div>
                <button className="view-all-btn">
                    View All
                </button>
            </div>

            <div className="order-table-container">
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentOrders.map((order) => (
                            <tr key={order.id}>
                                <td>
                                    <strong>{order.id}</strong>
                                </td>

                                <td>
                                    <strong>{order.customer}</strong>
                                </td>

                                <td>
                                    <strong>{order.product}</strong>
                                </td>

                                <td>
                                    <strong>{order.amount}</strong>
                                </td>
                                <td>
                                    <span className={`order-status ${order.status
                                        .toLowerCase()
                                        .replace("", "-")
                                    }`}>
                                        {order.status}
                                    </span>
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

export default DashboardOverview;

