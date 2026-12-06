import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import Logmax from './pages/Logmax';
import { useState } from "react";
import Login from './pages/Login';






function Groceries() {
  const [description, setDescription] = useState("")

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
        <main className="container">


          <div className="rich">
            <ul >
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt /></span><Link to="/also">Official Store</Link></li>
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/phone_opsz24.png" alt /></span><Link to="/loom">Phones & Tablet</Link></li>
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/Image/beauty_opsz24.png" alt /></span><Link to="/groceries">Health & Beauty</Link></li>
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/home_opsz24.png" alt /></span><Link to="/also">Home &amp; Office</Link></li>
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/Image/devices_opsz24.png" alt /></span><Link to="/appliance">Appliance</Link></li>
              <li style={{ display: "flex" }} ><span><img style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/computig_opsz24.png" alt /></span><Link to="/fashion">Computing</Link></li>
            </ul>


          </div>

          <section className="oli">
            <div className="olin">
              <li><Link to="/Start">Home Groceries</Link></li>
            </div>
          </section>
          <section className="wind">
            <div className="storm">
              <img src="/public/image/bb.png" alt width="100%" height="100%" />
            </div>
            <div className="rain">
              <img src="/public/image/br.png" alt width="100%" height="100%" />
            </div>
            <div className="snow">
              <img src="/public/image/rr.png" alt width="100%" height="100%" />
            </div>
          </section>
          <section className="del">
            <div className="kill">
              <img src="/public/image/shok.jpg" alt width="98%" height="240px%" />
            </div>
          </section>
          <section className="flow">
            <div className="tide">
              <li>
                <h4>
                  Top Deals
                </h4>
              </li>
              <li>See All</li>
            </div>
            <div className="wave">
              <ul className="waved">
                <li><img src="/public/image/str1.jpg" alt width="190px" /></li>
                <li><img src="/public/image/str2.jpg" alt width="190px" /></li>
                <li><img src="/public/image/str3.jpg" alt width="190px" /></li>
                <li><img src="/public/image/str4.jpg" alt width="190px" /></li>
              </ul>
              <ul>
                <li>Baileys Strawberries &amp; Cream..<br />GH445</li>
                <li>Cic Long Grain Rice.. </li>
                <li>Gordon's Ping Berry...</li>
                <li>Frytol Vegetable Oil...</li>
              </ul>
            </div>
          </section>
          <section className="men">
            <div className="pres">
              <li>
                <h4>
                  Shop Smart,Spend Less
                </h4>
              </li>
              <li>See All</li>
            </div>
            <div className="person">
              <ul className="min">
                <li><img src="/public/image/nokia.jpg" alt width="190px" /></li>
                <li><img src="/public/image/tv.jpg" alt width="190px" /></li>
                <li><img src="/public/image/lapholder.jpg" alt width="190px" /></li>
                <li><img src="/public/image/bags.jpg" alt width="190px" /></li>
              </ul>
              <ul>
                <li>Nokia 105 SIM Mobile <br />GH82</li>
                <li>Ai Television</li>
                <li>Adjustable Laptop Holder</li>
                <li>3 1n 1 Multi Function Bag</li>
              </ul>
            </div>
          </section>
          <section className="masted">
            <div className="texted">
              <ul className="place">
                <li><img src="/public/image/gun1.png" alt width="120px" /></li>
                <li><img src="/public/image/gun2.png" alt width="120px" /></li>
                <li><img src="/public/image/gun3.png" alt width="120px" /></li>
                <li><img src="/public/image/gun4.png" alt width="120px" /></li>
                <li><img src="/public/image/gun5.png" alt width="120px" /></li>
                <li><img src="/public/image/gun6.png" alt width="120px" /></li>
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
                <li><img src="/public/image/gun7.png" alt width="120px" /></li>
                <li><img src="/public/image/gun8.png" alt width="120px" /></li>
                <li><img src="/public/image/gun9.png" alt width="120px" /></li>
                <li><img src="/public/image/guni1.png" alt width="120px" /></li>
                <li><img src="/public/image/guni2.png" alt width="120px" /></li>
                <li><img src="/public/image/guni3.png" alt width="120px" /></li>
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

          <section className="pon">
            <div className="dove">
              <h2>JUMIA<img src=" /public/image/jm.png" alt width="20px" /></h2>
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
                <li><img src="/public/image/jn.jpg" alt width="60px" /></li>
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
      </div>

    </>
  )
}

export default Groceries;