import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { useState } from "react";
import Login from './pages/Login';
import "./Script.css";
import "./Style.css";
import "./Fixes.css";
import "./Surf.css";
import "./css/ClearancePage.css";


  
  function ClearancePage({ onAddToCart }) {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState([]);
    const [maxPrice, setMaxPrice] = useState(500);
    const [minimumRating, setMinimumRating] = ("popular");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");

    const [description, setDescription] = useState("");

  const categories = [
    { name: "Mens Fashion" },
    { Name: "Women's Fshion" },
    { name: "Phones & Accessories" },
    { name: "Personal Care" },
    { name: "Computer" },
    { name: "Home & Store" },
    { name: "Electronics" },
  ];

  const products = [
    {
      id: 1,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
    {
      id: 2,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
    {
      id: 1,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
    {
      id: 1,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
    {
      id: 1,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
    {
      id: 1,
      name: "Stainless Steal Cross",
      categories: "jewelry",
      brands: "fashion",
      oldPrice: 180,
      rating: 4.5,
      discount: 84,
      image: <img src='image/public/Brums.gif' alt='' />
    },
  ];


    const toggleBrand = (brand) => {
      setSelectedBrand((previous) =>
        previous.includes(brand)
          ? previous.filter((item) =>
            item !== brand)
          : [...previous, brand]);
    };

    const filteredProducts = products
      .filter((product) =>
        selectedCategory === "All" ||
        product.category === selectedCategory)

      .filter((product) => selectedBrand.length === 0 ||
        selectedBrand.includes(product.brand))

      .filter((product) => product.price <= maxPrice)
      .filter((product) => product.rating >= minimumRating)
      .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "low") return
        a.price - b.price;
        if (sortBy === "high") return
        b.price - a.price;
        if (sortBy === "discount") return
        b.discount - a.discount;
        return 0;
      });

    return (
      <>
        <div>
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Jumia</title>
          <link rel="stylesheet" href="style.css" />
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=person" />
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=help" />
          <header>

            <nav className="container">
              <ul className="Line">
                <img src="public/image/BF.gif" alt="" width="970" height="40" />

              </ul>
              <ul className="mine">
                <li> <img src="public/image/jm.png" alt="" width="20" height="20" />Sell on Jumia</li>
                <li className="wee">
                  <h6>PAY</h6>
                </li>
                <li className="wee">
                  <h5>DELIVERY</h5>
                </li>
                <li className="wee">
                  <h5 />
                </li>
                <li className="wee">
                  <h5 />
                </li>
              </ul>
            </nav>
            <ul className="container">
              <nav className="navbar">
                <div className="icon">

                  <span>
                    <img src="/public/image/menu.png" alt="" style={{ width: "20px" }} />
                  </span>

                  <div className="icons">
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="/logmax" >Offficial Stores </Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/phone_opsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Phones & Tablets</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/beauty_opsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Health & Beauty</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/home_opsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Home & Office</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/devices_opsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Appliances</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Electronics</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/computig_opsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Computing</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Fashion</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Sporting Goods</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Baby Products</Link>
                    </li>
                    <li style={{ display: "flex" }}>
                      <span>
                        <img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt />
                      </span>
                      <Link style={{ textDecoration: "none", color: "black", fontSize: "11px" }} to="" >Other Categories</Link>
                    </li>
                  </div>

                </div>


                <ul className="slik">
                  <img style={{ width: "100px" }} src="/public/image/jumm.png" alt />
                </ul>

                <form className="searchBar">
                  <span className='long'>
                    <a><img style={{ width: "16px", height: "16px", display: "flex" }} src='/public/image/search11.png' alt='' /></a>
                    <input
                      placeholder="Search products, brands, and categories"
                      value={description}
                      type="description"
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                    <input type="submit" value="Search" className='search-btn' />
                  </span>
                </form>


                <ul className="endless" style={{ display: "flex", justifyContent: "space-evenly" }}>

                  <li style={{ display: "flex" }} className='links'>
                    <span className="material-symbols-outlined">
                      <img style={{ width: "16px", height: "16px", display: "flex" }} src="/public/image/person_24dp.png" alt />
                    </span>

                    <div className="zop">
                      <div className="myaccount">
                        Accounts
                        <div className="accounts-drop">


                          <Login />
                          <Link to="/Logmax" ><button className='max'>Logmax</button></Link>
                          <Link to="" >Orders</Link>
                        </div>
                      </div>
                    </div>

                    <span>
                      <img style={{ width: "16px", height: "16px", display: "flex" }} src="/public/image/arrow_opsz24.png" alt />
                    </span>
                  </li>


                  <li style={{ display: "flex" }} className='links'>
                    <span className="material-symbols-outlined">
                      <img style={{ width: "16px", height: "16px", display: "flex" }} src="/public/image/help_24dp.png" alt />
                    </span>

                    <div className="zop">
                      <div className="myaccounts">
                        Help
                        <div className="accounts-drops">
                          <Link to="" >Help Center</Link>
                          <Link to="" >Place an order</Link>
                          <Link to="" >Pay for Your Order</Link>
                          <Link to="" >Delivery Timeline & Track <br />your order</Link>
                          <Link to="" >Cancle an Order</Link>
                          <Link to="" >Returns & Refunds</Link>
                        </div>
                      </div>
                    </div>

                    <span>
                      <img style={{ width: "16px", height: "16px" }} src="/public/image/arrow_opsz24.png" alt />
                    </span>
                  </li>


                  <li style={{ display: "flex" }} className='links'>
                    <span className="material-symbols-outlined">
                      <img style={{ width: "16px", height: "16px", display: "flex" }} src="/public//image/shopping_cart_24dp.png" alt />
                    </span>
                    <Link to="/cart" style={{ textDecoration: "none", color: "black" }}>Cart</Link>
                  </li>
                </ul>
              </nav>
            </ul>

          </header>

          <div className="container">

            <div className='clearance-page'>
              <div className='breadcrumb'>
                Home <span>,</span> Clearance Sales
                <span>,</span> Fashion
                <span>,</span> Women's Fashion
              </div>

              <section className='clearance-banner'>
                <h2>Clearance Sales | Up to 70% Offficial</h2>
                <div className='category-slider'>
                  {categories.map((category) => (
                    <button className='category-card'
                      key={category.name}
                      onClick={() => {
                        setSelectedCategory(
                          category.name === "women's Fashion" ? "Clothing"
                            : category.name ===
                              "Men's Fashion" ? "All"
                              : category.name
                        );
                      }
                      }>
                      <div className='category-image'>
                        {category.icon}
                      </div>
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </section>

              <div className='shop-layout'>
                <aside className='shop-sidebar'>
                  <h4>CATEGORY</h4>

                  <button onClick={() => setSelectedCategory("All")}>
                    All Categories
                  </button>

                  <button onClick={() => setSelectedCategory("Clothing")}>
                    Fashion
                  </button>

                  <button onClick={() => setSelectedCategory("Clothing")}>
                    Women's Fashion
                  </button>

                  <button onClick={() => setSelectedCategory("Clathing")}>
                    Clothing
                  </button>

                  <button onClick={() => setSelectedCategory("Handbags")}>
                    Handbags & Wallets
                  </button>

                  <button onClick={() => setSelectedCategory("Jewelry")}>
                    Jewelry
                  </button>

                  <hr />

                  <h4>EXPRESS DELIVERY</h4>
                  <lable className="filter-label">
                    <input type='checkbox' />
                    JUMIA EXPRESS
                  </lable>
                  <hr />

                  <h4>BRAND</h4>
                  {["Angel","Choices", "Fashion", "Generic", "SA"].map(
                    (brand) => (
                      <label className='filter-label' key={brand}>
                        <input type='checkbox' checked={selectedBrand.includes(brand)}
                          onChange={() => toggleBrand(brand)} />
                        {brand}
                      </label>
                    )
                  )}
                  <hr />

                  <h4>PRICE (GH)</h4>
                  <div className='price-range'>
                    <input
                      type='range'
                      min="10"
                      max="500"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))} />

                    <div className='price-values'>
                      <span>GH10</span>
                      <strong>GH{maxPrice}</strong>
                    </div>
                  </div>
                  <hr />
                  <h4>PRODUCT RATING</h4>

                  {[4, 3, 2, 1].map((rating) => (
                    <label className='filter-lable' key={rating}>
                      <input type='radio'
                        name='rating'
                        checked={minimumRating === rating}
                        onChange={() => setMinimumRating(rating)} />

                      <span className='stars'>
                        {"\u2605".repeat(rating)}
                        {"\u2606".repeat(5 - rating)}
                      </span>
                      & above
                    </label>
                  ))}

                  <button className='reset-filters'
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedBrand([]);
                      setMaxPrice(500);
                      setMinimumRating(0);
                      setSearch("");
                    }}>
                    Reset Filters
                  </button>
                </aside>

                <main className='shop-products'>
                  <div className='products-heading'>
                    <div>
                      <h2>Clearance Sales</h2>
                      <span>{filteredProducts.lenth} products found</span>
                    </div>

                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="popular">
                        Popularity
                      </option>
                      <option value="low">Price:Low to High</option>
                      <option value="high">Price:High to Low</option>
                      <option value="discount">Biggest Discount</option>
                    </select>
                  </div>

                  <div className='product-toolbar'>
                    <span>🚚Express </span>
                    <input type='text'
                      placeholder='Search products...'
                      value={search}
                      onChange={(e) => setSearch(e.target.value)} />
                  </div>

                  <div className='product-grid'>
                    {filteredProducts.map((product) => (
                      <div className='product-card' key={product.id}>
                        <span className='discount-tag'>
                          -{product.discount} &
                        </span>

                        <button className='favorite-btn'>
                          🤍
                        </button>
                        <img src={product.image}
                          alt={product.name} />

                        <div className='product-info'>
                          <h3>{product.name}</h3>
                          <div className='product-rating'>
                            <span>/u2605</span>
                            {product.rating}
                          </div>
                          <h3 className='product-price'>
                            GH {product.price}
                          </h3>
                          <del>GH {product.oldPrice}</del>
                          <button className='add-cart-btn' onClick={() => onAddToCart?.(product)}>
                            + Add to CArt
                          </button>

                        </div>
                      </div>
                    ))}

                    {filteredProducts.length === 0 && (
                      <div className='no-products'>
                        <h3>No products found</h3>
                        <p>Try changing your filters.</p>
                      </div>
                    )}
                  </div>
                </main>
              </div>
            </div>
          </div>


          {/*  */}
        </div>

      </>
    );

  };

export default ClearancePage;