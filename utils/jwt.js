// utils/jwt.js
// Purpose: central place to issue and verify tokens so options are consistent.
import jwt from "jsonwebtoken"

// Issue an access token with standard claims.
export const signAccessToken = (user) => {
    // Common registered claims:
    // - sub: subject (who the token refers to)
    // - iat: issued-at (added by library automatically)
    // - exp: expiration time (we set via expiresIn)
    // Optional context claims can be added (e.g., username, roles)

    return jwt.sign(
        {
            sun: user._id.toString(),
            username: user.username,

        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h", //  time: token auto-expires 15 minutes after iat
            issuer: "jwt-auth-starter", // helps validate token origin
            audience: "jwt-auth-client", // helps ensure intended recipient

        }
    )
}

export const verifyAccessToken = (token) => {
    jwt.verify(token, process.env.JWT_SECRET), {
        issuer: "jwt-auth-starter",
        audience: "jwt-auth-client",
    }
}