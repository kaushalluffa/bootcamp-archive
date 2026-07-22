import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export type CreateConversationInput = {
  groupName?: InputMaybe<Scalars['String']['input']>;
  groupProfilePicUrl?: InputMaybe<Scalars['String']['input']>;
  participants: Array<ParticipantsInput>;
};

export type CreateConversationResponse = {
  __typename?: 'CreateConversationResponse';
  groupName?: Maybe<Scalars['String']['output']>;
  groupProfilePicUrl?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  participants?: Maybe<Array<Maybe<Participants>>>;
};

export type GetConversationOfUserIdInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  userId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetConversationParticipants = {
  __typename?: 'GetConversationParticipants';
  user?: Maybe<Participants>;
};

export type GetConversationsOfUserId = {
  __typename?: 'GetConversationsOfUserId';
  conversations?: Maybe<Array<Maybe<GetConversationsResponse>>>;
  totalCount?: Maybe<Scalars['Int']['output']>;
};

export type GetConversationsResponse = {
  __typename?: 'GetConversationsResponse';
  createdAt?: Maybe<Scalars['Date']['output']>;
  groupName?: Maybe<Scalars['String']['output']>;
  groupProfilePicUrl?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  isGroup?: Maybe<Scalars['Boolean']['output']>;
  latestMessage?: Maybe<Messages>;
  muted?: Maybe<Scalars['Boolean']['output']>;
  participants?: Maybe<Array<Maybe<GetConversationParticipants>>>;
  updatedAt?: Maybe<Scalars['Date']['output']>;
};

export type GetMessagesForConversations = {
  __typename?: 'GetMessagesForConversations';
  messages?: Maybe<Array<Maybe<MessageUpdate>>>;
  totalCount?: Maybe<Scalars['Int']['output']>;
};

export type GetUsers = {
  __typename?: 'GetUsers';
  totalCount?: Maybe<Scalars['Int']['output']>;
  users?: Maybe<Array<Maybe<Users>>>;
};

export enum LogInByEnum {
  Email = 'EMAIL',
  Username = 'USERNAME'
}

export type LoginInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  logInBy?: InputMaybe<LogInByEnum>;
  password: Scalars['String']['input'];
  username?: InputMaybe<Scalars['String']['input']>;
};

export type LoginResponse = {
  __typename?: 'LoginResponse';
  message?: Maybe<Scalars['String']['output']>;
  success?: Maybe<Scalars['Boolean']['output']>;
};

export type MessageUpdate = {
  __typename?: 'MessageUpdate';
  attachments?: Maybe<Scalars['JSON']['output']>;
  body?: Maybe<Scalars['String']['output']>;
  conversationId: Scalars['Int']['output'];
  createdAt?: Maybe<Scalars['Date']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  isDeleted?: Maybe<Scalars['Boolean']['output']>;
  isStarred?: Maybe<Scalars['Boolean']['output']>;
  seenByIds?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  sentByUserId?: Maybe<Scalars['Int']['output']>;
  sentToUserId?: Maybe<Scalars['Int']['output']>;
  tempId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Date']['output']>;
};

export type Messages = {
  __typename?: 'Messages';
  attachments?: Maybe<Scalars['JSON']['output']>;
  body?: Maybe<Scalars['String']['output']>;
  conversationId: Scalars['Int']['output'];
  createdAt?: Maybe<Scalars['Date']['output']>;
  id: Scalars['Int']['output'];
  isDeleted?: Maybe<Scalars['Boolean']['output']>;
  isStarred?: Maybe<Scalars['Boolean']['output']>;
  seenByIds?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  sentByUserId?: Maybe<Scalars['Int']['output']>;
  sentToUserId?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['Date']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createConversation?: Maybe<CreateConversationResponse>;
  login?: Maybe<LoginResponse>;
  sendMessageToUserId?: Maybe<Messages>;
  signUp?: Maybe<SignupResponse>;
  somethingChangesTrigger?: Maybe<Scalars['String']['output']>;
  updateSeenByIds?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationCreateConversationArgs = {
  input: CreateConversationInput;
};


export type MutationLoginArgs = {
  input?: InputMaybe<LoginInput>;
};


export type MutationSendMessageToUserIdArgs = {
  input?: InputMaybe<SendMessageToUserIdInput>;
};


export type MutationSignUpArgs = {
  input?: InputMaybe<SignupInput>;
};


export type MutationUpdateSeenByIdsArgs = {
  conversationId?: InputMaybe<Scalars['String']['input']>;
};

export type Participants = {
  __typename?: 'Participants';
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type ParticipantsInput = {
  userId: Scalars['Int']['input'];
};

export type Query = {
  __typename?: 'Query';
  getConversationsOfUserId?: Maybe<GetConversationsOfUserId>;
  getMessagesForConversation?: Maybe<GetMessagesForConversations>;
  getUsers?: Maybe<GetUsers>;
};


export type QueryGetConversationsOfUserIdArgs = {
  input?: InputMaybe<GetConversationOfUserIdInput>;
};


export type QueryGetMessagesForConversationArgs = {
  conversationId?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetUsersArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};

export type SendMessageToUserIdInput = {
  body?: InputMaybe<Scalars['String']['input']>;
  conversationId: Scalars['Int']['input'];
  tempId?: InputMaybe<Scalars['String']['input']>;
};

export type SignupInput = {
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type SignupResponse = {
  __typename?: 'SignupResponse';
  message?: Maybe<Scalars['String']['output']>;
  success?: Maybe<Scalars['Boolean']['output']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  conversationUpdate?: Maybe<GetConversationsResponse>;
  messageUpdate?: Maybe<MessageUpdate>;
};


export type SubscriptionMessageUpdateArgs = {
  conversationId?: InputMaybe<Scalars['Int']['input']>;
};

export type User = {
  __typename?: 'User';
  conversationId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Date']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  emailVerified?: Maybe<Scalars['Date']['output']>;
  id: Scalars['Int']['output'];
  image?: Maybe<Scalars['String']['output']>;
  messages?: Maybe<Array<Maybe<Messages>>>;
  name?: Maybe<Scalars['String']['output']>;
  participants?: Maybe<Array<Maybe<Participants>>>;
  password?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Date']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type Users = {
  __typename?: 'Users';
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type AdditionalEntityFields = {
  path?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  CreateConversationInput: CreateConversationInput;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  CreateConversationResponse: ResolverTypeWrapper<CreateConversationResponse>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Date: ResolverTypeWrapper<Scalars['Date']['output']>;
  GetConversationOfUserIdInput: GetConversationOfUserIdInput;
  GetConversationParticipants: ResolverTypeWrapper<GetConversationParticipants>;
  GetConversationsOfUserId: ResolverTypeWrapper<GetConversationsOfUserId>;
  GetConversationsResponse: ResolverTypeWrapper<GetConversationsResponse>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  GetMessagesForConversations: ResolverTypeWrapper<GetMessagesForConversations>;
  GetUsers: ResolverTypeWrapper<GetUsers>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  LogInByEnum: LogInByEnum;
  LoginInput: LoginInput;
  LoginResponse: ResolverTypeWrapper<LoginResponse>;
  MessageUpdate: ResolverTypeWrapper<MessageUpdate>;
  Messages: ResolverTypeWrapper<Messages>;
  Mutation: ResolverTypeWrapper<{}>;
  Participants: ResolverTypeWrapper<Participants>;
  ParticipantsInput: ParticipantsInput;
  Query: ResolverTypeWrapper<{}>;
  SendMessageToUserIdInput: SendMessageToUserIdInput;
  SignupInput: SignupInput;
  SignupResponse: ResolverTypeWrapper<SignupResponse>;
  Subscription: ResolverTypeWrapper<{}>;
  User: ResolverTypeWrapper<User>;
  Users: ResolverTypeWrapper<Users>;
  AdditionalEntityFields: AdditionalEntityFields;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  CreateConversationInput: CreateConversationInput;
  String: Scalars['String']['output'];
  CreateConversationResponse: CreateConversationResponse;
  Int: Scalars['Int']['output'];
  Date: Scalars['Date']['output'];
  GetConversationOfUserIdInput: GetConversationOfUserIdInput;
  GetConversationParticipants: GetConversationParticipants;
  GetConversationsOfUserId: GetConversationsOfUserId;
  GetConversationsResponse: GetConversationsResponse;
  Boolean: Scalars['Boolean']['output'];
  GetMessagesForConversations: GetMessagesForConversations;
  GetUsers: GetUsers;
  JSON: Scalars['JSON']['output'];
  LoginInput: LoginInput;
  LoginResponse: LoginResponse;
  MessageUpdate: MessageUpdate;
  Messages: Messages;
  Mutation: {};
  Participants: Participants;
  ParticipantsInput: ParticipantsInput;
  Query: {};
  SendMessageToUserIdInput: SendMessageToUserIdInput;
  SignupInput: SignupInput;
  SignupResponse: SignupResponse;
  Subscription: {};
  User: User;
  Users: Users;
  AdditionalEntityFields: AdditionalEntityFields;
};

export type UnionDirectiveArgs = {
  discriminatorField?: Maybe<Scalars['String']['input']>;
  additionalFields?: Maybe<Array<Maybe<AdditionalEntityFields>>>;
};

export type UnionDirectiveResolver<Result, Parent, ContextType = any, Args = UnionDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type AbstractEntityDirectiveArgs = {
  discriminatorField: Scalars['String']['input'];
  additionalFields?: Maybe<Array<Maybe<AdditionalEntityFields>>>;
};

export type AbstractEntityDirectiveResolver<Result, Parent, ContextType = any, Args = AbstractEntityDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type EntityDirectiveArgs = {
  embedded?: Maybe<Scalars['Boolean']['input']>;
  additionalFields?: Maybe<Array<Maybe<AdditionalEntityFields>>>;
};

export type EntityDirectiveResolver<Result, Parent, ContextType = any, Args = EntityDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ColumnDirectiveArgs = {
  overrideType?: Maybe<Scalars['String']['input']>;
};

export type ColumnDirectiveResolver<Result, Parent, ContextType = any, Args = ColumnDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type IdDirectiveArgs = { };

export type IdDirectiveResolver<Result, Parent, ContextType = any, Args = IdDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type LinkDirectiveArgs = {
  overrideType?: Maybe<Scalars['String']['input']>;
};

export type LinkDirectiveResolver<Result, Parent, ContextType = any, Args = LinkDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type EmbeddedDirectiveArgs = { };

export type EmbeddedDirectiveResolver<Result, Parent, ContextType = any, Args = EmbeddedDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type MapDirectiveArgs = {
  path: Scalars['String']['input'];
};

export type MapDirectiveResolver<Result, Parent, ContextType = any, Args = MapDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type CreateConversationResponseResolvers<ContextType = any, ParentType extends ResolversParentTypes['CreateConversationResponse'] = ResolversParentTypes['CreateConversationResponse']> = {
  groupName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  groupProfilePicUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  participants?: Resolver<Maybe<Array<Maybe<ResolversTypes['Participants']>>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface DateScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Date'], any> {
  name: 'Date';
}

export type GetConversationParticipantsResolvers<ContextType = any, ParentType extends ResolversParentTypes['GetConversationParticipants'] = ResolversParentTypes['GetConversationParticipants']> = {
  user?: Resolver<Maybe<ResolversTypes['Participants']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GetConversationsOfUserIdResolvers<ContextType = any, ParentType extends ResolversParentTypes['GetConversationsOfUserId'] = ResolversParentTypes['GetConversationsOfUserId']> = {
  conversations?: Resolver<Maybe<Array<Maybe<ResolversTypes['GetConversationsResponse']>>>, ParentType, ContextType>;
  totalCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GetConversationsResponseResolvers<ContextType = any, ParentType extends ResolversParentTypes['GetConversationsResponse'] = ResolversParentTypes['GetConversationsResponse']> = {
  createdAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  groupName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  groupProfilePicUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  isGroup?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  latestMessage?: Resolver<Maybe<ResolversTypes['Messages']>, ParentType, ContextType>;
  muted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  participants?: Resolver<Maybe<Array<Maybe<ResolversTypes['GetConversationParticipants']>>>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GetMessagesForConversationsResolvers<ContextType = any, ParentType extends ResolversParentTypes['GetMessagesForConversations'] = ResolversParentTypes['GetMessagesForConversations']> = {
  messages?: Resolver<Maybe<Array<Maybe<ResolversTypes['MessageUpdate']>>>, ParentType, ContextType>;
  totalCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GetUsersResolvers<ContextType = any, ParentType extends ResolversParentTypes['GetUsers'] = ResolversParentTypes['GetUsers']> = {
  totalCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  users?: Resolver<Maybe<Array<Maybe<ResolversTypes['Users']>>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export type LoginResponseResolvers<ContextType = any, ParentType extends ResolversParentTypes['LoginResponse'] = ResolversParentTypes['LoginResponse']> = {
  message?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  success?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MessageUpdateResolvers<ContextType = any, ParentType extends ResolversParentTypes['MessageUpdate'] = ResolversParentTypes['MessageUpdate']> = {
  attachments?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType>;
  body?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  conversationId?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  createdAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  isDeleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  isStarred?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  seenByIds?: Resolver<Maybe<Array<Maybe<ResolversTypes['Int']>>>, ParentType, ContextType>;
  sentByUserId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  sentToUserId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  tempId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MessagesResolvers<ContextType = any, ParentType extends ResolversParentTypes['Messages'] = ResolversParentTypes['Messages']> = {
  attachments?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType>;
  body?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  conversationId?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  createdAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  isDeleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  isStarred?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  seenByIds?: Resolver<Maybe<Array<Maybe<ResolversTypes['Int']>>>, ParentType, ContextType>;
  sentByUserId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  sentToUserId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createConversation?: Resolver<Maybe<ResolversTypes['CreateConversationResponse']>, ParentType, ContextType, RequireFields<MutationCreateConversationArgs, 'input'>>;
  login?: Resolver<Maybe<ResolversTypes['LoginResponse']>, ParentType, ContextType, Partial<MutationLoginArgs>>;
  sendMessageToUserId?: Resolver<Maybe<ResolversTypes['Messages']>, ParentType, ContextType, Partial<MutationSendMessageToUserIdArgs>>;
  signUp?: Resolver<Maybe<ResolversTypes['SignupResponse']>, ParentType, ContextType, Partial<MutationSignUpArgs>>;
  somethingChangesTrigger?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updateSeenByIds?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, Partial<MutationUpdateSeenByIdsArgs>>;
};

export type ParticipantsResolvers<ContextType = any, ParentType extends ResolversParentTypes['Participants'] = ResolversParentTypes['Participants']> = {
  email?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  username?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  getConversationsOfUserId?: Resolver<Maybe<ResolversTypes['GetConversationsOfUserId']>, ParentType, ContextType, Partial<QueryGetConversationsOfUserIdArgs>>;
  getMessagesForConversation?: Resolver<Maybe<ResolversTypes['GetMessagesForConversations']>, ParentType, ContextType, Partial<QueryGetMessagesForConversationArgs>>;
  getUsers?: Resolver<Maybe<ResolversTypes['GetUsers']>, ParentType, ContextType, Partial<QueryGetUsersArgs>>;
};

export type SignupResponseResolvers<ContextType = any, ParentType extends ResolversParentTypes['SignupResponse'] = ResolversParentTypes['SignupResponse']> = {
  message?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  success?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = {
  conversationUpdate?: SubscriptionResolver<Maybe<ResolversTypes['GetConversationsResponse']>, "conversationUpdate", ParentType, ContextType>;
  messageUpdate?: SubscriptionResolver<Maybe<ResolversTypes['MessageUpdate']>, "messageUpdate", ParentType, ContextType, Partial<SubscriptionMessageUpdateArgs>>;
};

export type UserResolvers<ContextType = any, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = {
  conversationId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  email?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  emailVerified?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  image?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  messages?: Resolver<Maybe<Array<Maybe<ResolversTypes['Messages']>>>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  participants?: Resolver<Maybe<Array<Maybe<ResolversTypes['Participants']>>>, ParentType, ContextType>;
  password?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  username?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type UsersResolvers<ContextType = any, ParentType extends ResolversParentTypes['Users'] = ResolversParentTypes['Users']> = {
  email?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  username?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  CreateConversationResponse?: CreateConversationResponseResolvers<ContextType>;
  Date?: GraphQLScalarType;
  GetConversationParticipants?: GetConversationParticipantsResolvers<ContextType>;
  GetConversationsOfUserId?: GetConversationsOfUserIdResolvers<ContextType>;
  GetConversationsResponse?: GetConversationsResponseResolvers<ContextType>;
  GetMessagesForConversations?: GetMessagesForConversationsResolvers<ContextType>;
  GetUsers?: GetUsersResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  LoginResponse?: LoginResponseResolvers<ContextType>;
  MessageUpdate?: MessageUpdateResolvers<ContextType>;
  Messages?: MessagesResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Participants?: ParticipantsResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  SignupResponse?: SignupResponseResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
  Users?: UsersResolvers<ContextType>;
};

export type DirectiveResolvers<ContextType = any> = {
  union?: UnionDirectiveResolver<any, any, ContextType>;
  abstractEntity?: AbstractEntityDirectiveResolver<any, any, ContextType>;
  entity?: EntityDirectiveResolver<any, any, ContextType>;
  column?: ColumnDirectiveResolver<any, any, ContextType>;
  id?: IdDirectiveResolver<any, any, ContextType>;
  link?: LinkDirectiveResolver<any, any, ContextType>;
  embedded?: EmbeddedDirectiveResolver<any, any, ContextType>;
  map?: MapDirectiveResolver<any, any, ContextType>;
};

import { ObjectId } from 'mongodb';