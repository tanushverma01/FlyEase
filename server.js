// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/flyease_travel', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', () => console.log("Error in Connecting to Database"));
db.once('open', () => console.log("Connected to Database"));

// User Schema
const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    phone: String,
    agreeToTerms: Boolean,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Booking Schema
const bookingSchema = new mongoose.Schema({
    destination: String,
    duration: String,
    price: String,
    name: String,
    email: String,
    phone: String,
    travelers: String,
    specialRequests: String,
    createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

// Routes

// User Registration
app.post("/sign_up", async (req, res) => {
    try {
        const { firstName, lastName, email, password, phone, agreeToTerms } = req.body;
        
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists with this email" });
        }

        const newUser = new User({
            firstName,
            lastName,
            email,
            password, // In production, you should hash the password
            phone,
            agreeToTerms
        });

        await newUser.save();
        console.log("User Registered Successfully");
        res.status(200).json({ message: "User registered successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error creating user" });
    }
});

// User Login
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        console.log("User Logged In Successfully");
        res.status(200).json({ 
            message: "Login successful",
            user: {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error during login" });
    }
});

// Create Booking
app.post("/book_trip", async (req, res) => {
    try {
        const { destination, duration, price, name, email, phone, travelers, specialRequests } = req.body;

        const newBooking = new Booking({
            destination,
            duration,
            price,
            name,
            email,
            phone,
            travelers,
            specialRequests
        });

        await newBooking.save();
        console.log("Booking Created Successfully");
        res.status(200).json({ message: "Booking created successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error creating booking" });
    }
});

// Get all users (for testing)
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Error fetching users" });
    }
});

// Get all bookings (for testing)
app.get("/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: "Error fetching bookings" });
    }
});

// Test route
app.get("/", (req, res) => {
    res.json({ message: "FlyEase Travel Backend is running!" });
});

app.listen(3001, () => {
    console.log("Server listening on port 3001");
});