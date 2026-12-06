import React, { useState } from "react";
import "../../css/AdminPages.css";

const Products = () => {

    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Wireless Headphones",
            category: "Electronics",
            price: 450,
            instock: 25,
            status: "Active"
        },
        {
            id: 2,
            name: "Smart Watch",
            category: "Electronics",
            price: 780,
            instock: 12,
            status: "Active"
        },
        {
            id: 3,
            name: "Nike Sneakers",
            category: "Fashion",
            price: 650,
            instock: 8,
            status: "Low Stock"
        },
        {
            id: 4,
            name: "Laptop Backpack",
            category: "Accessories",
            price: 320,
            instock: 30,
            status: "Active"
        },
    ]);
    
    const deleteProduct = (id) => {
        setProducts(
            products.filter(product => product.id
                !== id)
        );
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Products</h1>
                    <p>Manage products in your store.</p>
                </div>
                <button className="primary-btn">
                    +Add Product
                </button>
            </div>
            <div className="page-card">
                <div className="table-header">
                    <h2>All Products</h2>

                    <input 
                    type="text" placeholder="Search products...."
                    />
                </div>
                <div className="table-wrapper">
                    <table className="Admin-table">
                        <thead>
                            <tr>
                                <th>Products</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>inStock</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <strong>{product.name}</strong>
                                    </td>

                                    <td>
                                        <strong>{product.category}</strong>
                                    </td>

                                    <td>
                                        <strong>{product.price}</strong>
                                    </td>

                                    <td>
                                        <strong>{product.instock}</strong>
                                    </td>
                                    <td>
                                        <span className={product.status ===
                                            "Low Stock" ? "badge warning"
                                            : "badge success"
                                            }
                                        >
                                            {product.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="delete-btn"
                                        onClick={() => 
                                            deleteProduct(product.id)
                                        }>
                                            Delete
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


export default Products;