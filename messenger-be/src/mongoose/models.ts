import mongoose, { Document, Model } from "mongoose";
// Define the User interface
export interface IUser extends Document {
  name?: string;
  email?: string;
  emailVerified?: Date;
  image?: string;
  username?: string;
  createdAt: Date;
  updatedAt: Date;
  password: string;
}

// Define the Conversations interface
export interface IConversations extends Document {
  participants: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  isGroup?: boolean;
  groupName?: string;
  muted?: boolean;
  groupProfilePicUrl?: string;
  latestMessageId?: mongoose.Types.ObjectId;
  latestMessage?: mongoose.Types.ObjectId;
}

// Define the Messages interface
export interface IMessages extends Document {
  conversationId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  body: string;
  sentByUserId: mongoose.Types.ObjectId;
  sentToUserId?: mongoose.Types.ObjectId;
  isLatestMessage?: mongoose.Types.ObjectId;
  attachments?: Record<string, any>;
  isDeleted?: boolean;
  isStarred?: boolean;
  seenByIds: string[];
}

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  emailVerified: Date,
  image: String,
  username: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, required: true, default: Date.now },
  password: { type: String, required: true },
});
const messageSchema = new mongoose.Schema({
  conversationId: mongoose.Schema.Types.ObjectId,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  body: String,
  sentByUserId: mongoose.Schema.Types.ObjectId,
  sentToUserId: mongoose.Schema.Types.ObjectId,
  isLatestMessage: Boolean,
  attachments: mongoose.Schema.Types.Mixed,
  isDeleted: Boolean,
  isStarred: Boolean,
  seenByIds: [String],
});
messageSchema.index({ createdAt: -1 });
const conversationSchema = new mongoose.Schema({
  participants: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId },
      name: String,
      email: String,
      username: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
  updateAt: { type: Date, default: Date.now },
  isGroup: Boolean,
  groupName: String,
  muted: Boolean,
  groupProfilePicUrl: String,
  latestMessage: { type: messageSchema },
});

const User = mongoose.model("User", userSchema);
const Conversation = mongoose.model("Conversation", conversationSchema);
const Message = mongoose.model("Message", messageSchema);

export { User, Conversation, Message };
