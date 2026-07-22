import { expressMiddleware } from "@apollo/server/express4";
import { readFileSync } from "fs";
import { resolvers } from "./src/resolvers/resolvers.js";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { GraphQLError } from "graphql";
import { MongodbPubSub } from "graphql-mongodb-subscriptions";
import { MongoClient } from "mongodb";
import cors from "cors";
import * as dotenv from "dotenv";
import express from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { ApolloServer } from "@apollo/server";
import mongoose from "mongoose";
import { passportMiddleware } from "./src/passport.js";
import passport from "passport";
import { PrismaClient } from "@prisma/client";
const __filename = fileURLToPath(import.meta.url);
dotenv.config();
const __dirname = path.dirname(__filename);
const url: string = process.env.MONGODB_PUB_SUB_URI as string;
const client = new MongoClient(url);
const schemaFilePath = path.join(__dirname, "src", "schema.graphql");
const typeDefs = readFileSync(schemaFilePath, "utf8");
const prisma = new PrismaClient();
passportMiddleware();
const pubsub = new MongodbPubSub({
  connectionDb: client.db(),
  channelName: "mongo_pub_sub",
  channelOptions: {
    size: 2147483646,
    max: 2147483647,
  },
});
export interface ResolverContext {
  user: { userId: number };
  pubsub?: any;
  prisma: PrismaClient;
  req: Request | any;
  res: Response | any;
}
const main = async () => {
  dotenv.config();
  // Create the schema, which will be used separately by ApolloServer and
  // the WebSocket server.
  mongoose
    .connect(process.env.MONGODB_URI as string)
    .then(() => {
      console.log("Database connected");
    })
    .catch((err) => console.log(err, "error connecting database"));
  const schema = makeExecutableSchema({
    typeDefs,
    resolvers,
  });
  // Create an Express app and HTTP server; we will attach both the WebSocket
  // server and the ApolloServer to this HTTP server.
  const app = express();
  const httpServer = createServer(app);

  // Create our WebSocket server using the HTTP server we just set up.
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql/subscriptions",
  });

  const getSubscriptionContext = async (ctx) => {
    ctx;
    try {
      if (!ctx.connectionParams.Authorization) {
        throw new GraphQLError("UNAUTHENTICATED");
      } else {
        const access_token = ctx.connectionParams.Authorization;
        const user = jwt.decode(access_token);
        return { user, pubsub, prisma };
      }
    } catch (error) {
      throw new GraphQLError("UNAUTHENTICATED");
    }
  };

  // Save the returned server's info so we can shutdown this server later
  const serverCleanup = useServer(
    {
      schema,
      context: (ctx) => {
        // This will be run every time the client sends a subscription request
        // Returning an object will add that information to our
        // GraphQL context, which all of our resolvers have access to.
        return getSubscriptionContext(ctx);
      },
    },
    wsServer
  );
  // Set up ApolloServer.
  const server = new ApolloServer({
    schema,
    csrfPrevention: true,
    plugins: [
      // Proper shutdown for the HTTP server.
      ApolloServerPluginDrainHttpServer({ httpServer }),

      // Proper shutdown for the WebSocket server.
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
  });
  await server.start();

  const corsOptions = {
    origin: true,
    credentials: true,
  };
  app.use("*", cors({ credentials: true, origin: true }));
  app.use(cookieParser());
  app.use(express.json());
  app.get(
    "/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
  );
  app.get(
    "/auth/google/callback",
    passport.authenticate("google", {
      failureRedirect: "/",
      session: false,
    }),
    function (req: any, res, done) {
      if (req?.user && req?.user?.token) {
        res.cookie("access_token", req?.user?.token, {
          expires: new Date(Date.now() + 8 * 3600000),
          domain: process.env.DOMAIN || "localhost",
        });
        res.redirect(process.env.CLIENT_REDIRECT_URL);
        return done(req?.user?.token);
      } else {
        res.redirect("/");
        throw new GraphQLError(
          "Error signing up throug google. Please try again"
        );
      }
    }
  );
  app.use(
    "/graphql",
    cors<cors.CorsRequest>(corsOptions),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req, res }) => {
        try {
          // if (!req?.headers?.authorization) {
          //   throw new GraphQLError("UNAUTHENTICATED");
          // } else {
          const access_token = req.headers.authorization;
          const user = jwt.decode(access_token);
          return { user, pubsub, req, res, prisma };
          // }
        } catch (error) {
          throw new GraphQLError("UNAUTHENTICATED");
        }
      },
    })
  );
  const PORT = process.env.PORT || 4000;

  // Now that our HTTP server is fully set up, we can listen to it.
  await new Promise<void>((resolve) =>
    httpServer.listen({ port: PORT }, resolve)
  );

  if (process.env.NODE_ENV === "production") {
    // Disable or reduce logging in production
    console.log = function () {};
    console.error = function () {};
  }
  console.log(`Server is now running on http://localhost:${PORT}/graphql`);
  prisma.$connect().then(() => console.log("pg connected"));
};

main().catch((err) => console.log(err));
