import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from "react";
import AdminLayout from './components/admin/AdminLayout';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllProducts } from './features/products/productsSlice';
import { logoutUser } from './features/authentication/authSlice';

import Logmax from './pages/Logmax';
import Login from './pages/Login';



function Home() {
  const [description, setDescription] = useState("");
  const { products, status, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const { user, isAuthenticated, logoutStatus, logoutError } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    status === "idle" && dispatch(fetchAllProducts());
  }, [dispatch, status]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();

      navigate("/login", { replace: true });

    } catch (error) {
      console.error("Logout failed", error);
    }

  };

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
              <img src="public/image/BF.gif" alt="" width="973" height="40" />

            </ul>
            <ul className="mine">
              <li> <img src="public/image/jm.png" alt="" width="15" height="13" />Sell on Jumia</li>
              <li>
                <h4 style={{ fontSize: 15, color: 'black' }}>JUMIA <img src="public/image/jm.png" alt="" width="15" height="13" /></h4>
              </li>
              <li className="wee">
                <h6> <svg width="24" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
                        <circle cx="12" cy="12" r="11" fill="#757575" />
                        <path d="M12 5.2L13.9 9.6L18.7 10.1L15.1 13.3L16.1 18L12 15.5L7.9 18L8.9 13.3L5.3 10.1L10.1 9.6L12 5.2Z" fill="#FFFFFF" />
                      </svg>PAY
                </h6>
              </li>
              <li className="wee">
                <h5> <svg width="24" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
                        <circle cx="12" cy="12" r="11" fill="#757575" />
                        <path d="M12 5.2L13.9 9.6L18.7 10.1L15.1 13.3L16.1 18L12 15.5L7.9 18L8.9 13.3L5.3 10.1L10.1 9.6L12 5.2Z" fill="#FFFFFF" />
                      </svg>
                  DELIVERY
                </h5>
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
              <ul className="slik">
                <Link to="/admin"> <img style={{ width: "100px" }} src="/Image/jumm.png" alt='img' /></Link>
              </ul>

              <form className="searchBar">
                <span className='long'>
                  <a><img style={{ width: "16px", height: "16px", display: "flex" }} src='/Image/search11.png' alt='' /></a>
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
                    <img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/person_24dp.png" alt='img' />
                  </span>

                  <div className="zop">
                    <div className="myaccount">
                      {isAuthenticated ? (
                        <>
                          Hi, {user?.name}
                          <div className="accounts-drop">
                            <Link to="" >Orders</Link>
                            <button onClick={handleLogout} disabled={logoutStatus === "loading"}>
                              {logoutStatus === "loading" ? "Loging out..." : "Logout"}
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          Accounts
                          <div className="accounts-drop">
                            <Link to="/Logmax" ><button className='max'>SignUp</button></Link>
                            <Login />
                          </div>
                        </>
                      )
                      }

                    </div>
                  </div>

                  <span>
                    <img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/arrow_opsz24.png" alt='img' />
                  </span>
                </li>


                <li style={{ display: "flex" }} className='links'>
                  <span className="material-symbols-outlined">
                    <img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/help_24dp.png" alt='img' />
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
                    <img style={{ width: "16px", height: "16px" }} src="/Image/arrow_opsz24.png" alt='img' />
                  </span>
                </li>


                <li style={{ display: "flex" }} className='links'>
                  <span className="material-symbols-outlined">
                    <img style={{ width: "16px", height: "16px", display: "flex" }} src="/public//image/shopping_cart_24dp.png" alt='img' />
                  </span>
                  <Link to="/cart" style={{ textDecoration: "none", color: "black" }}>Cart</Link>
                </li>
              </ul>
            </nav>
          </ul>

        </header>
        <main className="container">


          <div className="rich">
            <ul >
              <li  className='mega-parent' style={{ display: "flex" }} >
                <span>
                  <img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/applianceopsz24.png" alt="true" />
                </span>
                <Link style={{ fontSize: "14px" }} to="/also">Official Stores</Link>
                <div className='mega-dropdown'>
                  <div className='mega-grid'>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
                </li>
              <li style={{ display: "flex" }} className='mega-parent' ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/phone_opsz24.png" alt="true" /></span><Link style={{ fontSize: "14px" }} to="/loom">Phones & Tablet</Link>
                <div className='mega-dropdown'>
                  <div className='mega-grid'>
                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li  className='mega-parent' style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/beauty_opsz24.png" alt="true" /></span><Link style={{ fontSize: "14px" }} to="/clearancePage">Health & Beauty</Link>
               <div className='mega-dropdown'>
                  <div className='mega-grid'>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li  className='mega-parent' style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/home_opsz24.png" alt="true" /></span><Link style={{ fontSize: "14px" }} to="/also">Home &amp; Office</Link>
               <div className='mega-dropdown'>
                  <div className='mega-grid'>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li  className='mega-parent' style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/devices_opsz24.png" alt="true" /></span><Link style={{ fontSize: "14px" }} to="/appliance">Appliance</Link>
               <div className='mega-dropdown'>
                  <div className='mega-grid'>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li  className='mega-parent' style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="/Image/computig_opsz24.png" alt="true" /></span><Link style={{ fontSize: "14px" }} to="/fashion">Computing</Link>
               <div className='mega-dropdown'>
                  <div className='mega-grid'>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>

                    <div className='mega-col'>
                      <h4>MOBILE PHONE</h4>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                      <Link to="/phonestablets">Smartphones</Link>
                    </div>
                  </div>
                </div>
              </li>
            </ul>


          </div>

          <section className="moke">
            <div className="smoke">
              <Link to="/fashion"><img src="/Image/rt.jpg" alt width="98%" height="240px" /></Link>
            </div>
          </section>

          <section className="gang">
            <div className="gang1">
              <h2>Your essencials all in one place</h2>
            </div>
            <div className="gang2">
              <Link to="/circle"><img src="/Image/orio3.png" alt width="180px" height /></Link>
              <Link to="/news"><img src="/Image/orio5.png" alt width="180px" height /></Link>
              <Link to="/also"><img src="/Image/orio1.png" alt width="180px" height /></Link>
              <Link to="/cart"><img src="/Image/orio4.png" alt width="180px" height /></Link>
              <Link to="/fashion"><img src="/Image/orio2.png" alt width="180px" height /></Link>
            </div>
            <ul className="map">
              <li><h2>Just For You</h2></li>
              <li><h2>Top Picks</h2></li>
              <li><h2>New Arrivals</h2></li>
              <li><h2>Best Sellers</h2></li>
              <li><h2>Deals of the Day</h2></li>
            </ul>
          </section>

          <section className="hand">

            <div className="hand1">
              <li><img src="/Image/slider1.png" alt width="430px" height="180px" /></li>


            </div>
            <div className="hand2">
              <li><img src="/Image/slider2.png" alt width="430px" height="180px" />
              </li>
            </div>


          </section>




          <section className="menu">
            <div className="press">
              <ul>
                <li><img src="/Image/tag.png" alt width="30px" />Flash Sales</li>
                <li>Time Left: 03h : 23m : 06s</li>
                <li>
                  <h5>See All</h5>
                </li>
              </ul>
            </div>
            <div className="person">
              <ul className="mini">
                <li><Link to="/start"><img src="/Image/nokia.jpg" alt width="160px" /></Link></li>
                <li><img src="/Image/tv.jpg" alt width="160px" /></li>
                <li><img src="/Image/lapholder.jpg" alt width="160px" /></li>
                <li><img src="/Image/bags.jpg" alt width="160px" /></li>
              </ul>
              <ul >
                <li >Nokia 3310 GH82</li>
                <li>Ai Television</li>
                <li>Adjustable Laptop Holder</li>
                <li>3 1n 1 Multi Function Bag</li>
              </ul>
            </div>
          </section>
          <section className="open">
            <div className="view">
              <ul className="max">
                <li><img src="/Image/big.png" alt width="120px" /></li>
                <li><img src="/Image/truck.png" alt width="120px" /></li>
                <li><img src="/Image/lady.png" alt width="120px" /></li>
                <li><img src="/Image/donkomi.png" alt width="120px" /></li>
                <li><img src="/Image/recomended.png" alt width="120px" /></li>
                <li><img src="/Image/JForce.png" alt width="120px" /></li>
              </ul>
              <ul>
                <li>Half price store</li>
                <li>Send packages</li>
                <li>Call to order</li>
                <li>Donkomi sales</li>
                <li>Recomended for you</li>
                <li>Make extra cash</li>
              </ul>
            </div>
          </section>
          <section className="close">
            <div className="small">
              <h4>Sponsored product</h4>
              <ul className="upon">
                <li><img src="/Image/gh2.jpg" alt width="150px" /></li>
                <li><img src="/Image/gh1.jpg" alt width="150px" /></li>
                <li><img src="/Image/gh4.jpg" alt width="150px" /></li>
                <li><img src="/Image/gh5.jpg" alt width="150px" /></li>
                <li><img src="/Image/gh3.jpg" alt width="150px" /></li>
              </ul>
              <ul>
                <li>Trasilation Earbud</li>
                <li>Simple lifestyle</li>
                <li>Aultimate Earbud</li>
                <li>General Budloudest</li>
                <li>20amps Earbud</li>
              </ul>
            </div>
          </section>
          <section className="mas">
            <div className="exit">
              <h4>We saved this for you</h4>
              <ul className="exits">
                <li><img src="/Image/page1.jpg" alt width="160px" /></li>
                <li><img src="/Image/page2.jpg" alt width="160px" /></li>
                <li><img src="/Image/page3.jpg" alt width="160px" /></li>
                <li><img src="/Image/page4.jpg" alt width="160px" /></li>
                <li><img src="/Image/fas4.jpg" alt width="160px" /></li>
              </ul>
              <ul>
                <li>Micro minimike</li>
                <li>V8 Bluetooth Wireless <br />GH 177</li>
                <li>V8 ecolink pad</li>
                <li>Bomge Ai microphone</li>
                <li>Tuophy T-Top</li>
              </ul>
            </div>
          </section>
          <section className="masted">
            <div className="texted">
              <ul className="place">
                <li><img src="/Image/gun1.png" alt width="120px" /></li>
                <li><img src="/Image/gun2.png" alt width="120px" /></li>
                <li><img src="/Image/gun3.png" alt width="120px" /></li>
                <li><img src="/Image/gun4.png" alt width="120px" /></li>
                <li><img src="/Image/gun5.png" alt width="120px" /></li>
                <li><img src="/Image/gun6.png" alt width="120px" /></li>
              </ul>
              <ul>
                <li>Kumasi Maketplace</li>
                <li>New Arrival</li>
                <li>Groceries</li>
                <li>fashion</li>
                <li>New This Week</li>
                <li>Sell on jumia</li>
              </ul>
              <ul className="place">
                <li><img src="/Image/gun7.png" alt width="120px" /></li>
                <li><img src="/Image/gun8.png" alt width="120px" /></li>
                <li><img src="/Image/gun9.png" alt width="120px" /></li>
                <li><img src="/Image/guni1.png" alt width="120px" /></li>
                <li><img src="/Image/guni2.png" alt width="120px" /></li>
                <li><img src="/Image/guni3.png" alt width="120px" /></li>
              </ul>
              <ul>
                <li>Television</li>
                <li>Official Stories</li>
                <li>computing</li>
                <li>Men Sneakers</li>
                <li>Trending Now</li>
                <li>Appliances</li>
              </ul>
            </div>
          </section>
          <section className="cook">
            <div className="fame">
              <ul>
                <li>
                  <h4>Deals You Don't Want To Miss|Up To 70% Off</h4>
                </li>
                <li>
                  <h5>See All</h5>
                </li>
              </ul>
            </div>
            <ul className="cooked">

              {status === "loading" && (<p>Loading Products...</p>)}

              {status === "failed" && (<p>{error}</p>)}

              {status === "succeeded" &&
                products.map((product) =>
                  <li key={product._id}>
                    <img src="/Image/on1.jpg" alt width="140px" />
                    <h4>{product.name}</h4>
                  </li>
                )
              }
              {/* <ul className="live">
                <li><img src="/Image/on1.jpg" alt width="140px" /></li>
                <li><img src="/Image/on2.jpg" alt width="140px" /></li>
                <li><img src="/Image/on3.jpg" alt width="140px" /></li>
                <li><img src="/Image/on4.jpg" alt width="140px" /></li>
                <li><img src="/Image/on5.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>Roch washable</li>
                <li>Bod sented spray</li>
                <li>Samsung A17</li>
                <li>Room difuser</li>
                <li>Smeco HD Tv</li>
              </ul>
              <ul className="live">
                <li><img src="/Image/on6.jpg" alt width="140px" /></li>
                <li><img src="/Image/on7.jpg" alt width="140px" /></li>
                <li><img src="/Image/on8.jpg" alt width="140px" /></li>
                <li><img src="/Image/on9.jpg" alt width="140px" /></li>
                <li><img src="/Image/on10.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>Micro Wave m8</li>
                <li>Sound Set</li>
                <li>Nasco Aircondition</li>
                <li>Folderble Wardrop</li>
                <li>Potable Microwave k9</li>
              </ul>
              <ul className="live">
                <li><img src="/Image/gb3.jpg" alt width="140px" /></li>
                <li><img src="/Image/on11.jpg" alt width="140px" /></li>
                <li><img src="/Image/on12.jpg" alt width="140px" /></li>
                <li><img src="/Image/gb4.jpg" alt width="140px" /></li>
                <li><img src="/Image/gb2.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>USB Cable connecter</li>
                <li>Mac Book Pro</li>
                <li>Gas Stove</li>
                <li>Camera Lens</li>
                <li>PC Set</li>
              </ul> */}
            </ul>
          </section>
          <section className="pon">
            <div className="dove">
              <h2>JUMIA<img src=" /Image/jm.png" alt width="20px" /></h2>
            </div>
            <div className="bird">
              <div className="fly">
                <p>
                </p><h3>NEW TO JUMIA?</h3> <br />
                <h5>
                  Subscribe to our newsletter to get updates on our latest offers, you can
                  unsubscribe at anytime as discribed in privacy policy.
                </h5> <br />
                <h5>To subscribe to our newsletter, you must first read the agree to Jumai's</h5>
                <h4>I accept the legal Term</h4>
                <p />
              </div>
              <div className="flat">
                <h5>
                  <input type="checkbox" /> I agree to Jumia's Privacy and Cookie Policy.You <br />
                  can unsubscribe from newsletters at any time.
                </h5>
              </div>
              <div className="bold">
                <ul className="italy">
                  <li><span><input type="email" defaultValue="Enter E-mail Address" className="pin" /></span></li>
                  <li><span><input type="submit" defaultValue="subscribe" className="some" /></span></li>
                </ul>
              </div>
              <div className="oral">
                <h5>You can unsubscribe at any time as discribed in policy</h5>
              </div>
            </div>
            <div className="goose">
              <ul className="shell">
                <li><img src="/Image/jn.jpg" alt width="60px" /></li>
                <li><h5>DOWNLOAD JUMIA FREE <br />
                  APP
                </h5> <h4>Get access to exclusive offers!</h4></li>
              </ul>
              <div>
              </div>
            </div></section>
          <section className="vap">
            <div className="vape">
              <ul className="vapor">
                <h4>NEED HELP?</h4>
                <p>
                  Chart with us <br />
                  Order by Phone 0302740642 <br />
                  Help Center <br />
                  Returns &amp; Refunds <br />
                  Contact Us <br />
                  Site Map <br />
                </p>
              </ul>
              <ul className="vapure">
                <h4>USEFUL LINKS</h4>
                <p>
                  Service Centers <br />
                  How to buy on Jumia <br />
                  Pick Up Stations <br />
                  Delivery timelines and fees <br />
                  How to track your order <br />
                  Corporate and Bulk Purchases <br />
                  Report a Product <br />
                  Dispute Resolution Policy <br />
                  Returns &amp; Refunds terms and conditions <br />
                  Warranty Policy <br />
                </p>
              </ul>
            </div>
            <div className="dave">
              <ul className="daver">
                <h4>ABOUT JUMIA GHANA</h4>
                <p>
                  About Us <br />
                  Jumia Careers <br />
                  Terms and Conditions <br />
                  Jumia Payment Information Guidelines<br />
                  Black Friday <br />
                  Jumia Store Credit Terms &amp; Conditions <br />
                  Privacy Notice <br />
                  Cookire Notice <br />
                  Ship your product with Jumia <br />
                  Flash Sales <br />
                  Official Stores
                </p>
              </ul>
            </div>
            <div className="sage">
              <ul className="sager">
                <h4>MAKE MONEY WITH JUMIA</h4>
                <p>
                  Sell on Jumia <br />
                  Vendor Hub <br />
                  Service Charges <br />
                  Become a Sales Consultant <br />
                  Become a Jumia Express Partner <br />
                </p>
              </ul>
            </div>
            <div className="gum">
              <ul className="gummy">
                <h4>JUMIA INTERNATIONAL</h4>
                <p>
                  Cote d'Ivoire <br />
                  Egypt <br />
                  Nigeria <br />
                  Ghana <br />
                  Rwanda <br />
                  Senegal <br />
                  Morocco <br />
                  Uganda <br />
                </p>
              </ul>
            </div>
          </section>
        </main>
        {/*  */}
      </div >



    </>
  )
}

export default Home;

