// JSON Web Token banane aur verify karne wali library import hai.
import jwt from "jsonwebtoken";

// Token ki expiry environment se leta hai, warna 1 din rakhta hai.
const ACCESS_TTL = process.env.JWT_EXPIRES_IN || "1d";

// User ki ID/email/role ke saath signed access token banata hai.
export const signAccessToken = (user, role, extra = {}) =>
  jwt.sign(
    { id: user._id, email: user.email, role, ...extra },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn: ACCESS_TTL },
  );

// Token ka signature aur allowed algorithm check karke user data return karta hai.
export const verifyAccessToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
