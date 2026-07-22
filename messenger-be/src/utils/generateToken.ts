import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export function generateToken(user) {
  const token = jwt.sign(
    {
      userId: user?.id,
      email: user.email,
      username: user.username,
      name: user.name,
    },
    process.env.SECRET as string,
    { expiresIn: "7d" }
  );
  return token;
}
