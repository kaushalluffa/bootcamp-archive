import { GraphQLError } from "graphql";
import { ObjectId } from "mongodb";
import { QueryGetMessagesForConversationArgs } from "../../generated_types.js";
import { Message } from "../mongoose/models.js";
import { ResolverContext } from "../../index";
export default async function getMessagesForConversationHandler(
  args: QueryGetMessagesForConversationArgs,
  context: ResolverContext
) {
  const prisma = context.prisma;
  if (!context.user.userId) {
    throw new GraphQLError("UNAUTHENTICATED");
  } else {
    try {
      const page = args.page || 1;
      const limit = args.limit || 10;
      const skip = (page - 1) * limit;

      const [messages, totalCount] = await Promise.all([
        prisma.message.findMany({
          where: { conversationId: args.conversationId },
          orderBy: { createdAt: "desc" },
          skip,
          take: limit,
        }),
        prisma.message.count({
          where: { conversationId: args.conversationId },
          orderBy: { createdAt: "desc" },
          skip,
          take: limit,
        }),
      ]);

      return { messages, totalCount };
    } catch (error) {
      throw new GraphQLError(error);
    }
  }
}
