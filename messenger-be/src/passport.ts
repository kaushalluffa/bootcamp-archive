import passport from "passport";
import dotenv from "dotenv";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { generateToken } from "./utils/generateToken.js";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
dotenv.config();
const prisma = new PrismaClient();
export function passportMiddleware() {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "http://localhost:4000/auth/google/callback",
      },
      async function (accessToken, refreshToken, profile, cb) {
        const verifiedEmail = profile?.emails?.find(
          (email) => email?.verified
        )?.value;
        const email = profile?.emails?.find((email) => email?.value)?.value;
        if (verifiedEmail) {
          const user = await prisma.user.findFirst({
            where: { email: verifiedEmail },
          });
          if (user) {
            const token = generateToken(user);
            return cb(null, { token });
          } else {
            const hashedPwd = await bcrypt.hash(accessToken, 10);
            const user = await prisma.user.create({
              data: {
                email,
                password: hashedPwd,
                username:
                  profile?.username ||
                  profile?.displayName?.split(" ").join("_"),
                name: profile?.displayName,
              },
            });
            const token = generateToken(user);
            return cb(null, { token });
          }
        } else if (email) {
          const user = await prisma.user.findFirst({ where: { email } });
          if (user) {
            const token = generateToken(user);
            return cb(null, { token });
          } else {
            const hashedPwd = await bcrypt.hash(accessToken, 10);
            const user = await prisma.user.create({
              data: {
                email,
                password: hashedPwd,
                username:
                  profile?.username ||
                  profile?.displayName?.split(" ").join("_"),
                name: profile?.displayName,
              },
            });
            const token = generateToken(user);
            return cb(null, { token });
          }
        } else {
          return cb(null, { profile });
        }
      }
    )
  );
}
