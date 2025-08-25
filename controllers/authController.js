// controllers/authcontroller.js
// Purpose: Define request handlers (register, login, me) and return tokens.

import User from "../models/User";
import { signAccessToken } from "../utils/jwt";

// POST /api/auth/register
export const register = async (req, res) => {
    const { username, email, password } = req.body
    try {
        const exist = await User.findOne({ $or : [{email}, {username}]})
        if(!exist) return res.status(409).json({ message: "User already exists "}) 

        const user = await User.create({ username, email, password})
        const token = signAccessToken(user)

        return res.status(201).json({
            user: { id: user._id, username: user.username, email: user.email },
      token, // client stores this and sends it on each protected request
        })
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

// POST /api/auth/login
export const login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({email})
        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        const ok = await user.matchPassword(password)
        if(!ok) return res.status(401).json({ message: "Invalid credentials" });

        const token = signAccessToken()
        return res.json({
            user: { id: user._id, username: user.username, email: user.email },
            token,
        })
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}


// GET /api/auth/me (protected)
export const me = async (req, res) => {
    // req.user is set by the auth middleware after verifying the token 
    return res.json({ user: req.user })
    
}