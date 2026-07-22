import bcrypt from "bcrypt";
import { Response, Request } from "express";
import jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
import { IUser, User } from "../mongoose/models.js";
import { GraphQLError } from "graphql";
import { MutationSignUpArgs } from "../../generated_types.js";
import { ResolverContext } from "../../index.js";
dotenv.config();
export default async function signUp(
  args: MutationSignUpArgs,
  context: ResolverContext
) {
  const res = context.res;
  const prisma = context.prisma;
  if (args && !args?.input) {
    throw new GraphQLError("Please provide email/password/username to signup");
  } else if (
    args &&
    args?.input &&
    !args?.input?.email &&
    !args?.input?.password &&
    !args.input.username
  ) {
    throw new GraphQLError("Please provide email/password/username to signup");
  } else if (args && !args?.input?.email) {
    throw new GraphQLError("Please provide an email to signup");
  } else if (args && !args?.input?.password) {
    throw new GraphQLError("Please provide a password to signup");
  } else if (args && !args?.input?.username) {
    throw new GraphQLError("Please provide a username to signup");
  } else {
    const { email, password, username } = args?.input;
    try {
      const existingUser = await prisma.user.findFirst({ where: { email } });
      if (existingUser) {
        throw new GraphQLError("User already exists with that email");
      } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        const createdUser = await prisma.user.create({
          data: {
            email,
            password: hashedPassword,
            username,
            name: args.input.name,
          },
        });
        if (!createdUser) {
          throw new GraphQLError("Error signing up the user");
        } else if (createdUser) {
          const token = jwt.sign(
            {
              userId: createdUser?.id,
              email: createdUser.email,
              username: createdUser.username,
              name: createdUser.name,
            },
            process.env.SECRET as string,
            { expiresIn: "7d" }
          );
          res.cookie("access_token", token, {
            expires: new Date(Date.now() + 8 * 3600000),
            domain: process.env.DOMAIN || "localhost",
          });
          return { success: true, message: "User successfully created" };
        } else {
          throw new GraphQLError("Error signin up user please try again.");
        }
      }
    } catch (error) {
      console.log(error);
      throw new GraphQLError(error.message);
    }
  }
}
