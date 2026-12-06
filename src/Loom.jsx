import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'

import Logmax from './pages/Logmax';
import { useState } from "react";
import Login from './pages/Login';







function Loom() {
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

            <form  className="searchBar">
             <span className='long'>
              <a><img style={{ width: "16px", height: "16px", display: "flex" }} src='/public/image/search11.png' alt=''/></a>
              <input 
                placeholder="Search products, brands, and categories"
                value={description} 
                type="description"
                onChange={(e) => setDescription(e.target.value)}
                required
              />
              <input type="submit" value="Search" className='search-btn'/>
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
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/applianceopsz24.png" alt /></span><Link to="/also">Official Store</Link></li>
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/phone_opsz24.png" alt /></span><Link to="/loom">Phones & Tablet</Link></li>
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/Image/beauty_opsz24.png" alt /></span><Link to="/groceries">Health & Beauty</Link></li>
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/home_opsz24.png" alt /></span><Link to="/also ">Home &amp; Office</Link></li>
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/Image/devices_opsz24.png" alt /></span><Link to="/appliance">Appliance</Link></li>
              <li style={{ display: "flex" }} ><span><img  style={{ width: "16px", height: "16px", display: "flex" }} src="public/image/computig_opsz24.png" alt /></span><Link to="/fashion">Computing</Link></li>
            </ul>


          </div>


          <section className="don">
            <div className="bom">
              <li>
                <h5>Home &gt; Home &amp; Office &gt; Home &amp; Ktchen &gt; Kitching &amp; Dining &gt; SmallAppliances &gt; Blenders &gt; DB3132
                  in 1 Blender - 1.5Litres-Blue</h5>
              </li>
            </div>
          </section>
          <section className="fon">
            <div className="com">
              <ul className="mon">
                <li><img src="public/image/blend.jpg" alt width="220px" height="250px" /></li>
              </ul>
              <div className="gas">
                <ul className="bomb">
                  <li>SHARE THIS PRODUCT</li>
                  <li><img src="public/image/book.png" alt width="30px" /><img src="public/image/book1.png" alt width="30px" /><img src="image/book2.png" alt="30px" width="40px" /></li>
                  <li><h5>Report incorrect product information</h5></li>
                </ul>
              </div>
            </div>
            <div className="com1">
              <div className="bo">
                <ul className="om">
                  <li><button>
                    <li>Official Store</li></button></li>
                  <p>
                    Delron DB3132 in 1 Blender - 1.5Litres Blue <br />
                  </p>
                  <h5>
                    Brand: Delron|Similar products from other Delron
                  </h5>
                  <section className="half">
                    <div className="quart">
                      <div className="fract">
                        <ul className="rack">
                          <li><img src="public/image/tag.png" alt width="20px" />Flash Sales</li>
                          <li>Time Left : 00h : 00m : 00s</li>
                        </ul>
                      </div>
                      <div className="rock">
                        <p> GH$ 149.00 <br />
                        </p><h6>20 items left <input type="button" defaultValue className="cut" /></h6>
                        <p />
                      </div>
                    </div>
                  </section>
                  <div className="list">
                    <ul className="list1">
                      <li>
                        <h6>Need advice or assistance to place an order? Contact us at 030-556 866 515</h6>
                      </li>
                      <li><img src="public/image/star.png" alt width="20px" /><img src="public/image/star.png" alt width="20px" /><img src="public/image/star.png" alt width="20px" /><img src="public/image/star.png" alt width="20px" /><img src="public/image/star.png" alt width="20px" />(No ratings available)</li>
                    </ul>
                  </div>
                  {/* <section class="zap">
                      <ul class="zip">
                          <li><span class="material-symbols-outlined">
                                  <img src="image/shopping_cart_24dp.png" alt="">
                              </span></li>
                          <li>
                              <h5>Add to cart</h5>
                          </li>
                      </ul>

                  </section> */}
                  <section className="add">
                    <ul className="added">
                      <li><input type="button" defaultValue="-" className="cub" /></li>
                      <li><h4>1</h4></li>
                      <li><input type="button" defaultValue="+" className="tub" /></li>
                      <li><h5>(1 item(s) added)</h5></li>
                    </ul>
                  </section>
                </ul>
              </div>
            </div>
            <div className="com2">
              <p>
              </p><h5>DELIVERY &amp; RETURNS</h5> <br />
              <h6>JUMIA EXPRESS <p>Enjoy fast delivery in main cities Details</p>
              </h6><br />
              <h5>Choose your location</h5>
              <p />
              <div className="dice">
                <label htmlFor="city" />
                <select id="city" name="user_city">
                  <option value="gra">Greater Accra</option>
                  <option value="ash">Ashianti</option>
                  <option value="tema">Tema</option>
                  <option value="gra">Cape Coast</option>
                  <option value="gra">Oforikurom</option>
                </select>
                <option value="gra" />
              </div>
              <div className="ice">
                <label htmlFor="town" />
                <select id="town" name="user_town">
                  <option value="abeka">Abeka Town 4</option>
                  <option value="tech">Techiman</option>
                  <option value="tema">Tema</option>
                  <option value="cape">Cape Coast</option>
                  <option value="ofori">Oforikurom</option>
                </select>
              </div>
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

export default Loom;