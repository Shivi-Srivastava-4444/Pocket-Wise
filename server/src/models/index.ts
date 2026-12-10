import mongoose, { Schema, InferSchemaType } from "mongoose";

const timestamps = { timestamps: true };
const ObjectId = Schema.Types.ObjectId;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  username: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  pinHash: { type: String },
  role: { type: String, enum: ["parent", "child"], required: true },
  familyId: { type: ObjectId, ref: "Family" },
  status: { type: String, enum: ["active", "disabled"], default: "active" }
}, timestamps);

const familySchema = new Schema({
  parentId: { type: ObjectId, ref: "User", required: true },
  childIds: [{ type: ObjectId, ref: "User" }],
  familySettings: {
    weeklyAllowanceEnabled: { type: Boolean, default: true },
    requireChoreApproval: { type: Boolean, default: true },
    investmentEnabled: { type: Boolean, default: true },
    notificationsEnabled: { type: Boolean, default: true }
  }
}, timestamps);

const childProfileSchema = new Schema({
  userId: { type: ObjectId, ref: "User", required: true, unique: true },
  familyId: { type: ObjectId, ref: "Family", required: true },
  displayName: { type: String, required: true },
  ageBand: { type: String, enum: ["8-12", "13-15", "16-17"], required: true },
  dateOfBirth: Date,
  avatar: { type: String, default: "sprout" },
  learningPreferences: { type: [String], default: [] },
  parentalControls: {
    investmentEnabled: { type: Boolean, default: true },
    spendingLimitMinor: { type: Number, default: 5000 },
    savingsEnabled: { type: Boolean, default: true }
  },
  onboardingCompleted: { type: Boolean, default: false }
}, timestamps);

const walletSchema = new Schema({
  familyId: { type: ObjectId, ref: "Family", required: true },
  childId: { type: ObjectId, ref: "User", required: true, unique: true },
  availableBalance: { type: Number, default: 0, min: 0 },
  savedBalance: { type: Number, default: 0, min: 0 },
  virtualCurrency: { type: String, default: "VCOIN" }
}, timestamps);

const ledgerSchema = new Schema({
  familyId: { type: ObjectId, ref: "Family", required: true },
  childId: { type: ObjectId, ref: "User", required: true },
  walletId: { type: ObjectId, ref: "Wallet", required: true },
  type: { type: String, required: true },
  amount: { type: Number, required: true, min: 1 },
  direction: { type: String, enum: ["credit", "debit"], required: true },
  description: { type: String, required: true },
  referenceType: String,
  referenceId: ObjectId,
  idempotencyKey: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now, immutable: true }
});

const choreSchema = new Schema({
  familyId: { type: ObjectId, ref: "Family", required: true },
  childId: { type: ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: String,
  instructions: String,
  rewardAmount: { type: Number, required: true, min: 1 },
  dueDate: Date,
  frequency: { type: String, enum: ["once", "daily", "weekly", "monthly"], default: "once" },
  status: { type: String, enum: ["Assigned", "Submitted", "Approved", "Rejected"], default: "Assigned" },
  createdBy: { type: ObjectId, ref: "User", required: true }
}, timestamps);

const submissionSchema = new Schema({
  choreId: { type: ObjectId, ref: "Chore", required: true },
  childId: { type: ObjectId, ref: "User", required: true },
  familyId: { type: ObjectId, ref: "Family", required: true },
  submissionDetails: String,
  status: { type: String, enum: ["Submitted", "Approved", "Rejected"], default: "Submitted" },
  reviewedBy: ObjectId,
  feedback: String
}, timestamps);

const allowanceSchema = new Schema({
  familyId: { type: ObjectId, ref: "Family", required: true },
  childId: { type: ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true, min: 1 },
  frequency: { type: String, enum: ["once", "weekly", "monthly"], required: true },
  startDate: { type: Date, required: true },
  nextDueDate: { type: Date, required: true },
  status: { type: String, enum: ["active", "paused", "completed"], default: "active" }
}, timestamps);

const savingsSchema = new Schema({
  familyId: { type: ObjectId, ref: "Family", required: true },
  childId: { type: ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: String,
  targetAmount: { type: Number, required: true, min: 1 },
  currentAmount: { type: Number, default: 0, min: 0 },
  targetDate: Date,
  status: { type: String, enum: ["active", "completed", "paused"], default: "active" },
  icon: { type: String, default: "piggy-bank" }
}, timestamps);

const trackSchema = new Schema({
  title: String, description: String,
  ageBand: { type: String, enum: ["8-12", "13-15", "16-17"] },
  order: Number, status: { type: String, default: "published" }
}, timestamps);

const courseSchema = new Schema({
  trackId: { type: ObjectId, ref: "Track" },
  title: String, description: String, order: Number,
  prerequisites: [{ type: ObjectId, ref: "Course" }]
}, timestamps);

const lessonSchema = new Schema({
  courseId: { type: ObjectId, ref: "Course" },
  title: String, description: String, version: { type: Number, default: 1 },
  estimatedDuration: { type: Number, default: 5 }, ageBand: String,
  steps: { type: [mongoose.Schema.Types.Mixed], default: [] },
  activities: [{ type: ObjectId, ref: "Activity" }],
  rewardPoints: { type: Number, default: 100 },
  status: { type: String, default: "published" }
}, timestamps);

const activitySchema = new Schema({
  lessonId: { type: ObjectId, ref: "Lesson" },
  type: { type: String, enum: ["multiple-choice", "multi-select", "true-false", "fill-in", "scenario"], required: true },
  question: String,
  options: [String],
  correctAnswer: mongoose.Schema.Types.Mixed,
  explanation: String,
  points: { type: Number, default: 10 }
}, timestamps);

const lessonProgressSchema = new Schema({
  childId: { type: ObjectId, ref: "User", required: true },
  lessonId: { type: ObjectId, ref: "Lesson", required: true },
  version: Number, status: { type: String, enum: ["started", "completed"], default: "started" },
  currentStep: { type: Number, default: 0 }, completionPercentage: { type: Number, default: 0 },
  completedAt: Date
}, timestamps);

lessonProgressSchema.index({ childId: 1, lessonId: 1, version: 1 }, { unique: true });

const badgeSchema = new Schema({
  title: String, description: String, category: String, icon: String,
  criteria: mongoose.Schema.Types.Mixed, rewardPoints: { type: Number, default: 50 }
}, timestamps);

const userBadgeSchema = new Schema({
  childId: { type: ObjectId, ref: "User", required: true },
  badgeId: { type: ObjectId, ref: "Badge", required: true },
  earnedAt: { type: Date, default: Date.now }
}, timestamps);
userBadgeSchema.index({ childId: 1, badgeId: 1 }, { unique: true });

const streakSchema = new Schema({
  childId: { type: ObjectId, ref: "User", required: true, unique: true },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActivityDate: Date
}, timestamps);

const assetSchema = new Schema({
  name: String, symbol: String, category: String, description: String,
  educationalPriceData: { type: [Number], default: [] },
  riskLevel: { type: String, enum: ["low", "medium", "high"], default: "medium" }
}, timestamps);

const portfolioSchema = new Schema({
  familyId: ObjectId, childId: { type: ObjectId, required: true, unique: true },
  virtualCashBalance: { type: Number, default: 100000 },
  holdings: [{ assetId: ObjectId, quantity: Number, averagePrice: Number }],
  totalInvested: { type: Number, default: 0 }, simulatedValue: { type: Number, default: 100000 }
}, timestamps);

const orderSchema = new Schema({
  childId: ObjectId, portfolioId: ObjectId, assetId: ObjectId,
  orderType: { type: String, enum: ["buy", "sell"] },
  quantity: Number, executionPrice: Number, totalAmount: Number,
  status: { type: String, enum: ["filled", "cancelled"], default: "filled" },
  idempotencyKey: { type: String, unique: true, sparse: true }
}, timestamps);

const notificationSchema = new Schema({
  recipientId: { type: ObjectId, ref: "User", required: true },
  familyId: ObjectId, type: String, title: String, message: String,
  isRead: { type: Boolean, default: false }
}, timestamps);

export const User = mongoose.model("User", userSchema);
export const Family = mongoose.model("Family", familySchema);
export const ChildProfile = mongoose.model("ChildProfile", childProfileSchema);
export const Wallet = mongoose.model("Wallet", walletSchema);
export const LedgerEntry = mongoose.model("LedgerEntry", ledgerSchema);
export const Chore = mongoose.model("Chore", choreSchema);
export const ChoreSubmission = mongoose.model("ChoreSubmission", submissionSchema);
export const Allowance = mongoose.model("Allowance", allowanceSchema);
export const SavingsGoal = mongoose.model("SavingsGoal", savingsSchema);
export const Track = mongoose.model("Track", trackSchema);
export const Course = mongoose.model("Course", courseSchema);
export const Lesson = mongoose.model("Lesson", lessonSchema);
export const Activity = mongoose.model("Activity", activitySchema);
export const LessonProgress = mongoose.model("LessonProgress", lessonProgressSchema);
export const Badge = mongoose.model("Badge", badgeSchema);
export const UserBadge = mongoose.model("UserBadge", userBadgeSchema);
export const LearningStreak = mongoose.model("LearningStreak", streakSchema);
export const InvestmentAsset = mongoose.model("InvestmentAsset", assetSchema);
export const InvestmentPortfolio = mongoose.model("InvestmentPortfolio", portfolioSchema);
export const SimulatedOrder = mongoose.model("SimulatedOrder", orderSchema);
export const Notification = mongoose.model("Notification", notificationSchema);
