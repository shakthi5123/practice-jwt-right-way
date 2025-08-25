// Purpose: Connect to MongoDB Atlas once, then reuse the connection.

export const connectDB = async () => {
    try {
        const conn = mongoose.connect(process.env.MONGODB_URI)
        console.log(`MongoDB connected: ${conn.connection.host}`)

    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        process.exit(1); // Fail fast if DB is unavailable
    }
}