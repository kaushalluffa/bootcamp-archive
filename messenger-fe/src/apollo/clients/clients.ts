import { ApolloClient, HttpLink, InMemoryCache, split } from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import { createClient } from "graphql-ws";
import { setContext } from "@apollo/client/link/context";
import { getAccessToken } from "../../utilities/getAccessToken";
const wsLink = new GraphQLWsLink(
  createClient({
    url:
      import.meta.env.VITE_WS_URL ||
      "ws://localhost:4000/graphql/subscriptions",
    connectionParams: {
      Authorization: getAccessToken(),
    },
  })
);

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || `http://localhost:4000/graphql`,
  credentials: "include",
});
const authLink = setContext((_, { headers }) => {
  // get the authentication token from local storage if it exists

  // return the headers to the context so httpLink can read them
  return {
    headers: {
      ...headers,
      authorization: getAccessToken(),
    },
  };
});
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  wsLink,
  httpLink
);

export const client = new ApolloClient({
  link: authLink.concat(splitLink),
  cache: new InMemoryCache(),
});
