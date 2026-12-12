import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "../../css/AdminLayout.css";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = 
    useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/logIn");
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="above">
            <div className="admin-container">
                {sidebarOpen && (
                    <div className="sidebar-overlay"
                        onClick={closeSidebar}>
                    </div>
                )}
                <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

                    <div className="sidebar-header">
                        <div className="store-brand">
                            <span className="brand-icon">🛒</span>
                            <span>Store Admin</span>
                            <h2></h2>
                        </div>
                        <button className="sidebar-close"
                         onClick={closeSidebar}>
                            *
                        </button>
                    </div>
                    <nav className="sidebar-nav">
                        <NavLink to="/admin" end className="nav-item" onClick={closeSidebar}>
                            <span className="nav-icon">📊</span>
                           <span>Dashboard</span>
                        </NavLink>

                        <NavLink to="/admin/products" className="nav-item" onClick={closeSidebar} >
                            <span>📦</span>
                            <span>Products</span>
                        </NavLink>

                        <NavLink to="/admin/orders" className="nav-item" onClick={closeSidebar} >
                             <span>📑</span>
                           <span>Orders</span>
                        </NavLink>

                        <NavLink to="/admin/customers" className="nav-item" onClick={closeSidebar} >
                            <span>👩🏾‍🤝‍🧑🏿</span>
                           <span>Customers</span>
                        </NavLink>

                        <NavLink to="/admin/shippingAddress" className="nav-item" onClick={closeSidebar} >
                             <span>📍</span>
                           <span>Shipping Address</span>
                        </NavLink>

                        <NavLink to="/admin/shoppingCart" className="nav-item" onClick={closeSidebar} >
                             <span>🛒</span>
                            <span>Shopping Cart</span>
                        </NavLink>
                    </nav>

                    <div className="sidebar-footer">
                        <button onClick={handleLogout} className="logout-btn">
                            <span>🚪</span>
                           <span>Logout</span>
                        </button>
                    </div>
                </aside>

                <div className="admin-main">
                    <header className="admin-topbar">
                        <button 
                        className="menu-btn" 
                        onClick={() => 
                        setSidebarOpen(true)}>
                            <span><img src="" alt="true" /></span>
                        </button>

                        <div className="topbar-title">
                            <h3>Admin Panel</h3>
                            <p>Manage your online store</p>
                        </div>

                        <div className="admin-profile">
                            <div className="notification">
                                🔔
                                <span></span>
                            </div>
                            <div className="profile-avatar">A</div>
                            <div className="profile-details">
                                <strong>Admin</strong>
                                <small>Administrator</small>
                            </div>
                        </div>
                    </header>

                    <main className="admin-content">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;