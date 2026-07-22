import { GraphQLError } from "graphql";
import { Conversation } from "../mongoose/models.js";
import { ResolverContext } from "../../index";
import { QueryGetConversationsOfUserIdArgs } from "../../generated_types";
export default async function getConversationsOfUserIdHandler(
  args: QueryGetConversationsOfUserIdArgs,
  context: ResolverContext
) {
  if (!context.user.userId) {
    throw new GraphQLError("UNAUTHENTICATED");
  } else {
    const prisma = context.prisma;
    const page = args?.input?.page || 1;
    const limit = args?.input?.limit || 10;
    const skip = (page - 1) * limit;
    try {
      const [conversations, totalCount] = await Promise.all([
        prisma.conversations.findMany({
          where: {
            participants: {
              some: { userId: args?.input?.userId || context.user.userId },
            },
          },
          skip,
          take: limit,
          include: {
            participants: {
              select: {
                user: {
                  select: { email: true, username: true, name: true, id: true },
                },
              },
            },
          },
        }),
        prisma.conversations.count({
          where: {
            participants: {
              some: { userId: args?.input?.userId || context.user.userId },
            },
          },
        }),
      ]);
      return { conversations, totalCount };
    } catch (error) {
      throw new GraphQLError(error);
    }
  }
}
