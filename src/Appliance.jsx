import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { useState } from "react";
import Login from './pages/Login';





function Appliance() {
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


          <section className="menu">
            <div className="press">
              <ul>
                <li><img src="/public/image/tag.png" alt width="30px" />Flash Sales</li>
                <li>Time Left: 03h : 23m : 06s</li>
                <li>
                  <h5>See All</h5>
                </li>
              </ul>
            </div>
            <div className="person">
              <ul className="mini">
                <li><img src="/public/image/nas2.jpg" alt width="160px" /></li>
                <li><img src="/public/image/str3.jpg" alt width="160px" /></li>
                <li><img src="/public/image/blend.jpg" alt width="160px" /></li>
                <li><img src="/public/image/bags.jpg" alt width="160px" /></li>
              </ul>
              <ul>
                <li>Wireless Wifi 5G <br />GH82</li>
                <li>Gordon Smirnoff</li>
                <li>Blender 445</li>
                <li>3 1n 1 Multi Function Bag</li>
              </ul>
            </div>
          </section>
          <section className="open">
            <div className="view">
              <ul className="max">
                <li><img src="/public/image/big.png" alt width="120px" /></li>
                <li><img src="image/truck.png" alt width="120px" /></li>
                <li><img src="/public/image/lady.png" alt width="120px" /></li>
                <li><img src="/public/image/donkomi.png" alt width="120px" /></li>
                <li><img src="/public/image/recomended.png" alt width="120px" /></li>
                <li><img src="/public/image/JForce.png" alt width="120px" /></li>
              </ul>
              <ul>
                <li>Half price store</li>
                <li>Send packages <br />securely</li>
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
                <li><img src="/public/image/gh2.jpg" alt width="150px" /></li>
                <li><img src="/public/image/gh1.jpg" alt width="150px" /></li>
                <li><img src="/public/image/gh4.jpg" alt width="150px" /></li>
                <li><img src="/public/image/gh5.jpg" alt width="150px" /></li>
                <li><img src="/public/image/gh3.jpg" alt width="150px" /></li>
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
          <section className="master">
            <div className="text">
              <h4>We saved this for you</h4>
              <ul className="texts">
                <li><img src="/public/image/page1.jpg" alt width="160px" /></li>
                <li><img src="/public/image/page2.jpg" alt width="160px" /></li>
                <li><img src="/public/image/page3.jpg" alt width="160px" /></li>
                <li><img src="/public/image/page4.jpg" alt width="160px" /></li>
              </ul>
              <ul className="type">
                <li>Micro minimike</li>
                <li>V8 Bluetooth Wireless <br />GH 177</li>
                <li>V8 ecolink pad</li>
                <li>Bomge Ai microphone</li>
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
            <div className="cooked">
              <ul className="live">
                <li><img src="/public/image/on1.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on2.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on3.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on4.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on5.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>Roch washable</li>
                <li>Bod sented spray</li>
                <li>Samsung A16</li>
                <li>Room difuser</li>
                <li>Smeco HD Tv</li>
              </ul>
              <ul className="live">
                <li><img src="/public/image/on6.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on7.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on8.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on9.jpg" alt width="140px" /></li>
                <li><img src="vimage/on10.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>Micro Wave m8</li>
                <li>Sound Set</li>
                <li>Nasco Aircondition</li>
                <li>Folderble Wardrop</li>
                <li>Potable Microwave k9</li>
              </ul>
              <ul className="live">
                <li><img src="/public/image/gb3.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on11.jpg" alt width="140px" /></li>
                <li><img src="/public/image/on12.jpg" alt width="140px" /></li>
                <li><img src="/public/image/gb4.jpg" alt width="140px" /></li>
                <li><img src="/public/image/gb2.jpg" alt width="140px" /></li>
              </ul>
              <ul className="liver">
                <li>USB Cable connecter</li>
                <li>Mac Book Pro</li>
                <li>Gas Stove</li>
                <li>Camera Lens</li>
                <li>PC Set</li>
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
        {/*  */}
      </div>

    </>
  )
}
export default Appliance;