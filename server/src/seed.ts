import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { env } from "./config/env";
import {
  User, Family, ChildProfile, Wallet, LedgerEntry, Chore, ChoreSubmission,
  Allowance, SavingsGoal, Track, Course, Lesson, Activity, Badge, UserBadge,
  LearningStreak, InvestmentAsset, InvestmentPortfolio, Notification
} from "./models";

async function seed() {
  await mongoose.connect(env.mongoUri);
  const demoEmail = "parent@pocketwise.demo";
  await User.deleteMany({ email: { $in: [demoEmail, "maya@child.pocketwise.local", "leo@child.pocketwise.local"] } });

  const parent = await User.create({ name: "Jordan Morgan", email: demoEmail, passwordHash: await bcrypt.hash("Parent123!", 12), role: "parent" });
  const family = await Family.create({ parentId: parent._id, childIds: [], familySettings: { weeklyAllowanceEnabled: true, requireChoreApproval: true, investmentEnabled: true, notificationsEnabled: true } });
  parent.familyId = family._id;
  await parent.save();

  const children = [];
  for (const [displayName, username, ageBand, avatar, balance] of [
    ["Maya", "maya", "8-12", "sprout", 1250],
    ["Leo", "leo", "13-15", "rocket", 2840]
  ] as const) {
    const child = await User.create({ name: displayName, email: `${username}@child.pocketwise.local`, username, passwordHash: await bcrypt.hash("1234", 12), pinHash: await bcrypt.hash("1234", 12), role: "child", familyId: family._id });
    await ChildProfile.create({ userId: child._id, familyId: family._id, displayName, ageBand, dateOfBirth: new Date(ageBand === "8-12" ? "2017-04-12" : "2012-09-23"), avatar, onboardingCompleted: true });
    const wallet = await Wallet.create({ familyId: family._id, childId: child._id, availableBalance: balance, savedBalance: balance > 2000 ? 900 : 400, virtualCurrency: "VCOIN" });
    await LearningStreak.create({ childId: child._id, currentStreak: username === "maya" ? 5 : 3, longestStreak: 12, lastActivityDate: new Date() });
    await LedgerEntry.create({ familyId: family._id, childId: child._id, walletId: wallet._id, type: "demo_seed", amount: balance, direction: "credit", description: "Demo opening virtual balance", referenceType: "Seed", idempotencyKey: `seed:${child._id}:opening` });
    await InvestmentPortfolio.create({ familyId: family._id, childId: child._id, virtualCashBalance: 100000, holdings: [], totalInvested: 0, simulatedValue: 100000 });
    children.push(child);
  }
  family.childIds = children.map((child) => child._id);
  await family.save();

  await Chore.create([
    { familyId: family._id, childId: children[0]._id, title: "Make your bed", description: "Tidy your room each morning", instructions: "Straighten sheets and pillows.", rewardAmount: 150, dueDate: new Date(Date.now() + 86400000), frequency: "daily", status: "Submitted", createdBy: parent._id },
    { familyId: family._id, childId: children[1]._id, title: "Help prepare dinner", description: "Set the table and wash vegetables", rewardAmount: 300, dueDate: new Date(Date.now() + 172800000), frequency: "weekly", status: "Assigned", createdBy: parent._id }
  ]);
  await ChoreSubmission.create({ choreId: (await Chore.findOne({ title: "Make your bed" }))!._id, childId: children[0]._id, familyId: family._id, submissionDetails: "Bed is made and room is tidy.", status: "Submitted" });
  await Allowance.create({ familyId: family._id, childId: children[0]._id, amount: 500, frequency: "weekly", startDate: new Date(), nextDueDate: new Date(Date.now() + 604800000), status: "active" });

  await SavingsGoal.create([
    { familyId: family._id, childId: children[0]._id, title: "Bicycle", description: "Save for a shiny new bike", targetAmount: 5000, currentAmount: 400, targetDate: new Date(Date.now() + 7776000000), status: "active", icon: "bike" },
    { familyId: family._id, childId: children[1]._id, title: "Gaming headset", description: "A better headset for online friends", targetAmount: 8000, currentAmount: 900, targetDate: new Date(Date.now() + 7776000000), status: "active", icon: "headphones" }
  ]);

  const track = await Track.create({ title: "Money Explorers", description: "Build confident money habits.", ageBand: "8-12", order: 1, status: "published" });
  const course = await Course.create({ trackId: track._id, title: "Needs, Wants & Saving", description: "Learn the essentials.", order: 1 });
  const lesson = await Lesson.create({ courseId: course._id, title: "The Money Garden", description: "Discover how every money choice helps a goal grow.", version: 1, estimatedDuration: 6, ageBand: "8-12", rewardPoints: 100, status: "published", steps: [{ title: "Hook", body: "Imagine planting a seed for a future goal." }, { title: "Concept", body: "Needs keep us safe; wants make life fun." }, { title: "Try It", body: "Sort each item." }, { title: "Apply", body: "Choose the best plan." }] });
  await Activity.create({ lessonId: lesson._id, type: "multiple-choice", question: "Which item is usually a need?", options: ["Lunch", "New toy", "Concert ticket"], correctAnswer: "Lunch", explanation: "Food is a need because our bodies need it.", points: 10 });

  await Badge.create([
    { title: "First Steps", description: "Complete your first lesson", category: "First Steps", icon: "sprout", criteria: { lessonsCompleted: 1 }, rewardPoints: 50 },
    { title: "Smart Saver", description: "Save toward a goal", category: "Smart Saver", icon: "piggy-bank", criteria: { savingsDeposit: 1 }, rewardPoints: 75 },
    { title: "Responsible Earner", description: "Complete approved chores", category: "Responsible Earner", icon: "handshake", criteria: { approvedChores: 1 }, rewardPoints: 75 }
  ]);
  await UserBadge.create({ childId: children[0]._id, badgeId: (await Badge.findOne({ category: "First Steps" }))!._id });

  await InvestmentAsset.create([
    { name: "Sprout Green Fund", symbol: "SGF", category: "Index Fund", description: "A simulated diversified fund.", educationalPriceData: [100, 103, 102, 108, 111], riskLevel: "medium" },
    { name: "Sunshine Solar", symbol: "SUN", category: "Fictional Stock", description: "A simulated clean-energy company.", educationalPriceData: [50, 52, 49, 55, 58], riskLevel: "high" },
    { name: "Future Treasury", symbol: "FTB", category: "Educational Bond", description: "A simulated low-risk bond.", educationalPriceData: [25, 25.5, 25.8, 26, 26.2], riskLevel: "low" }
  ]);

  await Notification.create([
    { recipientId: children[0]._id, familyId: family._id, type: "chore_assigned", title: "New chore", message: "Make your bed is ready to complete.", isRead: false },
    { recipientId: parent._id, familyId: family._id, type: "chore_submitted", title: "Chore submitted", message: "Maya submitted Make your bed.", isRead: false }
  ]);

  console.log("Seed complete");
  console.log("Demo parent: parent@pocketwise.demo / Parent123!");
  console.log("Demo child Maya: maya / 1234");
  console.log("Demo child Leo: leo / 1234");
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
