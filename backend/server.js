import conectionDB from "./config/database.js";
import express from "express";
import dotenv from "dotenv";
import Product from "./models/products.js";
import Customer from "./models/customers.js";
import ShippingAddress from "./models/shippingAddress.js";
import Order from "./models/orders.js";
import cors from "cors";
import validateProduct from "./middlewares/validateProduct.js";
import errorHandler from "./middlewares/errorHandler.js";
import MongoStore from "connect-mongo";
import session from "express-session";


dotenv.config();


const app = express();

const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));




app.use(session({
    secret: process.env.SESSION_SECRET,

    resave:false,

    saveUninitialized: false,
    
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        collectionName: "sessions"
    }),
    cookie:{
        httpOnly: true,
        secure:process.env.NODE_EN === "development",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.get("/api/products", async(req, res, next) =>{
 try { 
        const products = await Product.find();

        return res.status(200).json({
            message: "Products retrieved Successfully",
            count: products.length,
            products
        });
    } catch (error) {
        next(error);
    }
});


app.put("/api/products/:id", validateProduct, async (req, res, next) => {

    try { 
        const { id } = req.params;
        const { products, price, description, category, inStock, imageUrl,productId } = req.body;
         
        const updateProduct = await Product.findByIdAndUpdate(
            id,
            {
                products, 
                price,
                description,
                category,
                inStock,
                imageUrl,
                productId
            },
            { new: true, runValidators: true }
        );

        if (!updateProduct) {
            return res.status(404).json({ message: "Product not found"});
        }

        return res.status(200).json({
            message: "Product Successfully Updated",
            product: updateProduct
        });
    } catch (error) {
        next(error);
    }
});

app.post("/api/products", validateProduct, async (req, res, next) => {

    try {
        const { name, price, description, category, inStock, imageUrl, productId } = req.body;

        const newProduct = await Product.create({
            name,
            price,
            description,
            category,
            inStock,
            imageUrl,
            productId
        });

        return res.status(201).json({
            message: "Product Successfully Received",
            product: newProduct
        });
    } catch (error) {
        next(error);
    }
});


app.post("/api/customers", async (req, res, next) => {

    try {

        const { name, email, password, phoneNumber, location, role } = req.body;

        const customer = await Customer.create({
            name,
            email,
            password,
            phoneNumber,
            location,
            role
        });

        return res.status(201).json({
            message: "Customer Credencials Successfully Received",
            customer
        });
    } catch (error) {
        
        next(error);
    }
});


app.post("/api/login", async (req, res, next) => {

   try {
    const {email, password} = req.body;

    const newLogin = await Customer.findOne({ email }).select("+password");
    if(!newLogin){
        return res.status(401).json({
            message: "Invalid email",
        }); 
    }

    const isCorrect = await newLogin.comparePassword(password);

    if(!isCorrect){
        return res.status(401).json({
            message: "Invalid Password",
        });
    }

    req.session.userId = newLogin._id;
    req.session.role = newLogin.role;

    req.session.save((error) => {
        if (error) {
            return next(error);
        }

         return res.status(201).json({
            message: "Login Successfully",
            customer: {
                id: newLogin._id,
                name: newLogin.name,
                email: newLogin.email,
                location: newLogin.location,
                phoneNumber: newLogin.phoneNumber
            }
        });
    });



    

   } catch (error) {
      next (error);
   }
  
});
 
app.post("/api/logout", (req, res, next) => {

    req.session.destroy((error) => {

        if (error) {
            return next(error);
        }

        res.clearCookie("connect.sid", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "development",
            sameSite: "lax"
        });

        return res.status(200).json({
            message: "Loguot successful"
        });
    });
})

app.post("/api/orders", async (req, res) => {

    try {

        const { name, paymentStatus, price, totalAmount, quantity, status } = req.body;

        const newOrder = await Order.create({
            name,
            paymentStatus,
            price,
            totalAmount,
            quantity,
            status,
        });
        return res.status(201).json ({
            message: "Order Successfully Received",
            order: newOrder
        })
    } catch (error) {
        console.log(error.message)
    }
});


app.post("/api/shippingAddress", async (req, res) => {
    
    try {

        const { street, city, region, phone, email } = req.body;

        const newShippingAddress = await ShippingAddress.create({
            street,
            city,
            region,
            phone,
            email
        });

        return res.status(201).json({
            message: "Address Successfully Received",
            shippingAddress: newShippingAddress
        });
    } catch (error) {
        console.log(error.message)
    }
});



app.use(errorHandler);


const startServer = async () => {
    await conectionDB();
    app.listen(port, () => {

        console.log(`server running at http://localhost:${port}`);
    });

}



startServer();
