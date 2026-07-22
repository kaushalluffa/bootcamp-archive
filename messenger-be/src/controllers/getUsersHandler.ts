import { QueryGetUsersArgs } from "../../generated_types.js";
import { GraphQLError } from "graphql";
import { User } from "../mongoose/models.js";
import { ResolverContext } from "../../index.js";
export default async function getUsersHanlder(
  args: QueryGetUsersArgs,
  context: ResolverContext
) {
  const prisma = context.prisma;
  if (!context.user.userId) {
    throw new GraphQLError("UNAUTHENTICATED");
  } else {
    const page = args.page || 1;
    const limit = args.limit || 10;
    const skip = (page - 1) * limit;
    const filters = args.search
      ? {
          OR: [
            { email: { contains: args.search } },
            { username: { contains: args.search } },
          ],
        }
      : {};
    try {
      const [users, totalCount] = await Promise.all([
        prisma.user.findMany({
          where: filters,
          skip,
          take: limit,
        }),
        prisma.user.count({ where: filters }),
      ]);

      return { users, totalCount };
    } catch (error) {
      throw new GraphQLError(error);
    }
  }
}
