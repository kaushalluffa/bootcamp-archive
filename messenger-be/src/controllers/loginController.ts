import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
import { GraphQLError } from "graphql";
import { IUser, User } from "../mongoose/models.js";
import { LogInByEnum, MutationLoginArgs } from "../../generated_types.js";
import { generateToken } from "../utils/generateToken.js";
import { ResolverContext } from "../../index.js";
dotenv.config();
export default async function login(
  args: MutationLoginArgs,
  context: ResolverContext
) {
  const res = context.res;
  const prisma = context.prisma;
  if (args && !args?.input) {
    throw new GraphQLError("Please provide email/password/username to login");
  } else if (
    args.input.logInBy === LogInByEnum.Username &&
    args &&
    args?.input &&
    !args?.input?.password &&
    !args.input.username
  ) {
    throw new GraphQLError("Please provide password/username to login");
  } else if (
    args.input.logInBy === LogInByEnum.Email &&
    args &&
    args?.input &&
    !args?.input?.email &&
    !args?.input?.password
  ) {
    throw new GraphQLError("Please provide email/password to login");
  } else if (
    args.input.logInBy === LogInByEnum.Email &&
    args &&
    !args?.input?.email
  ) {
    throw new GraphQLError("Please provide an email to login");
  } else if (args && !args?.input?.password) {
    throw new GraphQLError("Please provide a password to login");
  } else if (
    args.input.logInBy === LogInByEnum.Username &&
    args &&
    !args?.input?.username
  ) {
    throw new GraphQLError("Please provide a username to login");
  } else {
    const { email, password, username } = args.input;
    try {
      let user: any;
      if (email) {
        user = await prisma.user.findFirst({ where: { email } });
      }
      if (username) {
        user = await prisma.user.findFirst({ where: { username } });
      }
      if (!user) {
        throw new GraphQLError(
          "Couldnt find user with that email. Please enter correct email"
        );
      } else if (user) {
        const isPwdMatch = await bcrypt.compare(password, user.password);
        if (isPwdMatch) {
          const token = generateToken(user);
          res.cookie("access_token", token, {
            expires: new Date(Date.now() + 8 * 3600000),
            domain: process.env.DOMAIN || "localhost",
          });
          return { success: true, message: "User successfully loggedin" };
        }
      } else {
        throw new GraphQLError("Error signin in the user please try again.");
      }
    } catch (error) {
      throw new GraphQLError(error.message);
    }
  }
}
