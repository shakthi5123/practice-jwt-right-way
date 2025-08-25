// middleware/authMiddleware.js
// Purpose: Verify Bearer token on protected routes and attach user to req.

import User from "../models/User";
import { verifyAccessToken } from "../utils/jwt";

export const requireAuth = async (req, res, next) => {
    // Expect: Authorization: Bearer <JWT>
    const auth = req.headers.authorization || " ";
    const isBearer = auth.startsWith("Bearer ");
    if (!isBearer) return res.status(401).json({ message: "Missing Bearer token" });

    const token = auth.split(" ")[1]
    try {
        const payload = verifyAccessToken(token); // validates signature, iat/exp, aud/iss

        // payload.sub is our user id (the token's subject)
        const user = await User.findById(payload.sub).select(".-password")
        if (!user) return res.status(401).json({ message: "User no longer exists" });
        req.user = user; // downstream handlers can trust req.user
        next()
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}