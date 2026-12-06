import { useState } from "react";
import { createPortal } from "react-dom";
import "../css/Product.css";


function Product(props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="loginx-button"
                onClick={() => setIsOpen(true)}>

                Product

            </button>
            <LoginPortal isOpen={isOpen}
                onClose={() => setIsOpen(false)}>
                
                {props.children}
            </LoginPortal>
        </>
    );
} 

function LoginPortal({ isOpen, onClose }) {
    const [products, setProducts] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    // const [instock, setInstock] = useState("");
    const [imageUrl, setImageUrl] = useState("");

     const handleChange = async (e) => {
    e.preventDefault();

    const productInfo = {
     products,
     price,
     description,
     category,
     imageUrl,
    };

    try {
      const response = await fetch("http://localhost:4000/api/products",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials:"include",
          body: JSON.stringify(productInfo),
        });

      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        console.log("Saved customer:", data.customer);
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Failed to connect:", error);
      alert("Cannot reach server. Make sure server.js is running.");
    };

  };

    if (!isOpen) return null;
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({
            products,
            price,
            description,
            category,
            // instock,
            imageUrl,
        });

        
        onClose();
    };

    return createPortal(
        <div className="login-overlay"
            onClick={onClose}>
            <div className="login-model"
                onClick={(e) => e.stopPropagation()}>

                
                <div onChange={handleChange}>
                    
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="products">Product</label>
                        <input
                            // id="name"
                            type="text"
                            placeholder="Enter Product"
                            value={products}
                            onChangeCapture={(e) =>
                                setProducts(e.target.value)} required />
                    </div>


                    <div className="input-group">
                        <label htmlFor="price">Enter Amount</label>
                        <input
                            // id="email"
                            type="price"
                            placeholder="Amount Gh&"
                            value={price}
                            onChange={(e) =>
                                setPrice(e.target.value)
                            } required />
                    </div>

                    <div className="input-group">
                         <label htmlFor="description">Product Info</label>
                        <input
                          placeholder="Product Info"
                            value={description}
                         
                            // id="password"
                            type="description"
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="category">Category</label>

                        <input
                            // id="phone"
                            type="tel"
                            placeholder="Items,Goods"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                            required
                        />
                    </div>
                    {/* <div className="input-group">
                        <label htmlFor="instock">Available</label>
                        <input
                            // id="location"
                            type="text"
                            placeholder="Selected"
                            value={instock}
                            onChange={(e) =>
                                setInstock(e.target.value)
                            }
                            required
                        />
                    </div> */}

                    <div className="input-group">
                        <label htmlFor="imageUrl">Image</label>
                        <input
                            // id="location"
                            type="text"
                            placeholder="Enter imagUrl Here "
                            value={imageUrl}
                            onChange={(e) =>
                                setImageUrl(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-buttons">
                        <button type="submit"
                        className="signin-button">
                        Sign In
                    </button>

                    <button type="button"
                    className="close-button"
                    onClick={onClose}>
                        close
                    </button>
                    </div>

                </form>

                {/* <p className="signup-text">
                    Don't have an account
                    <span>Sign Up</span>
                </p> */}
            </div>
        </div>,
        document.body
    );
}


export default Product;