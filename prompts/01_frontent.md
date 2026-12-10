Build a complete, modern, premium children's financial literacy and virtual micro-investing platform in the working directory.

STACK: MERN (MongoDB + Express.js + React.js + Node.js) + TypeScript throughout. Frontend: React + Vite + TypeScript + React Router. Backend: Node.js + Express.js + TypeScript + Mongoose. Use Tailwind CSS for styling, React Context API for global state, Axios for API requests, React Hook Form + Zod for form validation, Recharts for charts, Framer Motion for animations, and Lucide React for icons. Use a clean client/server architecture. No Next.js, no Firebase, no Supabase, no PostgreSQL, no Prisma. All application data and business logic must be handled through the Express backend and MongoDB. Authentication must use JWT with secure HTTP-only cookies, bcrypt password hashing, role-based authorization, and server-side validation.

BRAND: A modern financial literacy and supervised virtual micro-investing platform called "POCKET-WISE" (designed for children aged 8–17 and their parents/guardians). The product should feel like a premium fintech + edtech platform: trustworthy, educational, friendly, playful, and modern. Core journey: Learn → Earn → Allocate → Save → Simulate → Grow. All money, wallets, rewards, transactions, allowances, and investments are VIRTUAL ONLY. No real money movement, payment gateways, banking integrations, brokerage connections, or actual investments.

PAGES (React Router routes):

1. `/` — Homepage / Custom onboarding landing page:
   - Premium landing page with a welcoming hero section, headline "Small Money Habits. Big Future Dreams.", supporting description, CTAs ("Get Started" / "Explore How It Works"), and an animated financial garden illustration featuring coins, growing plants, savings jars, and friendly characters.
   - Navigation links (Home, How It Works, Features, Financial Academy, For Parents, Login).
   - Parent and Child introduction cards explaining their respective experiences.
   - How It Works section (Learn, Earn, Grow).
   - Feature highlights (Financial Literacy Academy, Virtual Wallet, Smart Savings, Chores & Allowances, Investment Simulator, Badges & Streaks).
   - Dashboard preview section showcasing parent and child dashboards.
   - Promotional educational banners and CTA sections.
   - FAQ section and footer.
   - Smooth scroll reveals, subtle animations, floating financial illustrations, and responsive layouts.

2. `/how-it-works` — Platform explanation page:
   - Explain the complete Learn → Earn → Save → Simulate → Grow journey.
   - Visual step-by-step illustrations.
   - Explain how parents supervise children's financial activities.
   - Separate explanations for parents and children.

3. `/register` — Registration page:
   - Parent/Guardian registration with name, email, password, and confirm password.
   - Child profiles must be created and linked through a parent account; no unrestricted independent child registration.
   - Parent can add multiple children with display name, age/date of birth, avatar, and secure child login credentials/PIN.
   - Form validation, password strength indicator, error handling, and success states.
   - Secure password hashing and account creation through backend APIs.

4. `/login` — Authentication page:
   - Clean login interface with email/username and password or child login identifier and PIN.
   - Role-aware authentication (Parent / Child).
   - JWT-based authentication with HTTP-only secure cookies.
   - Forgot password and password reset flow for parent accounts.
   - Redirect users to their respective dashboards after successful login.

5. `/onboarding` — Guided onboarding:
   - Parent onboarding: Create family profile, add children, configure virtual allowance preferences, set chore approval preferences, and configure parental controls.
   - Child onboarding: Choose avatar, select age-appropriate experience, explore the virtual money garden, complete an introductory financial lesson, and create the first savings goal.
   - Multi-step onboarding with progress indicators and persistent progress.

6. `/parent/dashboard` — Parent Dashboard:
   - Welcome section with parent profile and family overview.
   - Summary cards: Number of children, combined virtual balances, total virtual earnings, total savings, pending chore approvals, and learning progress.
   - Individual child overview cards with avatar, balance, savings goals, learning progress, badges, and recent activity.
   - Pending chore approvals and child requests.
   - Recent family transactions.
   - Charts: Savings over time, virtual earnings, learning progress, chore completion, and allocation breakdown.
   - Quick actions (Add Child, Assign Chore, Set Allowance, Review Activity).
   - Sidebar navigation to all parent modules.

7. `/parent/children` and `/parent/children/:childId` — Child Management:
   - Display all linked child profiles with avatar, name, age band, virtual balance, savings progress, and learning completion.
   - Detailed child profile with wallet overview, learning history, chore history, savings goals, badges, streaks, and investment simulator activity.
   - Parent can manage child profiles, update permitted settings, and configure age-appropriate access.

8. `/parent/chores` — Chore Management:
   - Create chores with title, description, instructions, virtual reward amount, due date, frequency, and assigned child.
   - Display assigned, pending, submitted, approved, and rejected chores.
   - Parent can approve or reject completed chores and provide feedback.
   - On approval, generate exactly one virtual reward through the backend ledger.
   - Chore status workflow: Assigned → Submitted → Approved / Rejected.

9. `/parent/allowance` — Virtual Allowance Management:
   - Configure one-time or recurring virtual allowances for children.
   - Set amount, frequency, start date, and optional allocation preferences.
   - Display allowance history and upcoming allowance schedules.
   - Automatically credit virtual allowances through backend-controlled scheduled operations.
   - No real money transfers or payment processing.

10. `/parent/controls` — Parental Controls:
   - Configure child permissions and age-appropriate content access.
   - Enable/disable investment simulator access.
   - Configure virtual spending limits and savings permissions.
   - Manage chore approvals, learning restrictions, notifications, and family settings.
   - Parents must have exclusive control over these settings.

11. `/parent/analytics` — Family Analytics:
   - Detailed family financial and educational analytics.
   - Savings trends, virtual income breakdown, allocation patterns, chore performance, and learning progress.
   - Individual child comparisons within the family.
   - Date filters and interactive charts using Recharts.

12. `/child/dashboard` — Child Dashboard:
   - A colorful, friendly, interactive personal money garden.
   - Personalized greeting, avatar, virtual coin balance, weekly earnings, savings progress, learning progress, and daily streak.
   - Dashboard cards: My Money, My Savings, Learn & Earn, My Chores, Investment Lab, and My Achievements.
   - Recommended lessons, active chores, savings goals, recent rewards, and achievements.
   - Interactive financial garden where completing lessons, saving virtual coins, and maintaining learning streaks unlock visual growth, decorations, and achievements.
   - Friendly animations, progress indicators, and age-appropriate explanations.

13. `/child/wallet` — Virtual Wallet:
   - Display available virtual balance, total earned, total saved, and virtual spending.
   - Transaction history with allowance credits, chore rewards, lesson rewards, achievement rewards, savings deposits, and simulated purchases.
   - Transaction filters and detailed transaction views.
   - All balance information must come from backend wallet/ledger APIs; never calculate or modify financial balances only on the frontend.

14. `/child/chores` — My Chores:
   - Display assigned chores, descriptions, due dates, virtual rewards, and completion status.
   - Child can submit completed chores for parent approval.
   - Display approved/rejected submissions and parent feedback.
   - Only parent-approved chores generate virtual rewards.

15. `/child/savings` — Savings Goals:
   - Create personalized savings goals with title, description, target virtual amount, target date, and icon/image.
   - Display current savings, target amount, progress percentage, and remaining amount.
   - Allow virtual deposits and permitted withdrawals.
   - Animated progress bars, goal milestones, and completion celebrations.
   - Prevent deposits exceeding available wallet balance and withdrawals exceeding the saved amount.

16. `/child/academy` — Financial Literacy Academy:
   - Interactive financial education platform with age-based learning tracks.
   - Track 1: Money Explorers (8–12): What is money, Needs vs Wants, Earning, Saving, Spending, and Budgeting basics.
   - Track 2: Smart Savers (13–15): Budgeting, Income and Expenses, Emergency Savings, Banking Concepts, Interest, Inflation, and Introduction to Investing.
   - Track 3: Future Investors (16–17): Compound Interest, Risk and Return, Diversification, Stocks, Bonds, Index Funds, Portfolio Allocation, and Long-term Financial Planning.
   - Display courses, lessons, progress percentage, completed lessons, locked lessons, and recommended learning paths.
   - Lessons should be approximately 4–8 minutes and follow the structure: Hook → Concept → Try It → Check → Apply → Celebrate.
   - Support interactive activities: multiple choice, multi-select, drag-and-drop, scenario-based questions, fill-in-the-blanks, matching, and true/false.
   - Save progress, track attempts, validate answers server-side, and award virtual learning points only once per eligible lesson completion.

17. `/child/academy/tracks/:trackId` and `/child/academy/lessons/:lessonId` — Course and Lesson Player:
   - Course overview with lessons, prerequisites, completion status, and progress.
   - Interactive lesson player with step-by-step navigation, educational illustrations, quizzes, explanations, and progress indicator.
   - Correct/incorrect answer feedback and final completion screen.
   - Lesson rewards, badges, and streak updates.
   - Support versioned lessons and prevent duplicate completion rewards.

18. `/child/investments` — Virtual Investment Simulator:
   - Educational simulation environment with a virtual portfolio and virtual starting capital.
   - Display simulated assets such as fictional stocks, index funds, and other educational instruments.
   - Asset details, educational market data, simulated buy/sell operations, virtual order history, holdings, portfolio allocation, and profit/loss charts.
   - Explain risk, return, volatility, diversification, and compound growth.
   - All orders must be processed and validated on the backend.
   - Use seeded educational/mock market data; no real brokerage APIs, real market orders, actual securities transactions, or real money.
   - Display a clear "Simulation Only — No Real Money or Investments" disclaimer.

19. `/child/rewards` — Achievements and Rewards:
   - Display earned badges, available achievements, virtual reward points, and achievement history.
   - Badge categories: First Steps, Smart Saver, Consistency Champion, Responsible Earner, Budget Master, Investment Explorer, Diversification Pro, and Goal Getter.
   - Animated badge unlocking, achievement cards, milestone progress, and celebrations.
   - Prevent duplicate badge rewards.

20. `/child/profile` — Child Profile:
   - Display avatar, display name, age band, learning progress, current streak, longest streak, achievements, and financial journey summary.
   - Allow permitted profile customizations.

21. `/notifications` — Notification Center:
   - In-app notifications for chore assignments, chore approvals/rejections, allowance credits, lesson completion, badges, savings milestones, and parent announcements.
   - Read/unread state, timestamps, and notification preferences.
   - Parent and child notifications must be isolated by user and family permissions.

22. `/about`, `/privacy`, `/terms`, `/contact` — Static informational pages:
   - Explain the platform's mission, educational purpose, privacy principles, and terms of use.
   - Clearly state that all financial activity and investment functionality are virtual simulations with no real monetary value.

SHARED COMPONENTS (`components/`):
- Navbar (client): POCKET-WISE logo, navigation links, role-aware account menu, notification icon, login/signup actions, mobile hamburger with responsive slide-in drawer.
- Footer: Brand description, navigation links (Platform, Academy, Parents, Support & Legal), social icons, copyright with current year.
- ParentSidebar and ChildSidebar with role-specific navigation.
- DashboardLayout, StatCard, BalanceCard, ProgressCard, ChartCard.
- ChildCard, FamilyOverview, TransactionList, TransactionItem.
- ChoreCard, ChoreForm, ChoreApprovalModal.
- SavingsGoalCard, SavingsProgress, GoalCreationForm.
- LessonCard, CourseCard, TrackCard, LessonPlayer, QuizRenderer, ActivityRenderer.
- BadgeCard, StreakIndicator, AchievementModal, RewardCard.
- InvestmentCard, PortfolioChart, AssetAllocationChart, VirtualOrderForm.
- NotificationPanel, AvatarSelector, ConfirmationModal, LoadingSkeleton, EmptyState, ErrorState, ToastProvider.
- FinancialGarden illustration component with animated growth states.
- ProtectedRoute and RoleGuard for authentication and authorization.
- Use React Router for navigation, Axios through a centralized API service, and reusable typed components throughout.
- Use Lucide React icons consistently.

CODE STRUCTURE (important — designed for independent frontend/backend deployment and clean separation):
```text
POCKET-WISE/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── auth/
│   │   │   ├── parent/
│   │   │   ├── child/
│   │   │   └── shared/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── schemas/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── jobs/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
├── package.json
├── README.md
└── .gitignore
```

BACKEND DATA MODELS (Mongoose):
- User: name, email, passwordHash, role (parent|child), familyId, status, timestamps.
- Family: parentId, childIds, familySettings, timestamps.
- ChildProfile: userId, familyId, displayName, ageBand, dateOfBirth or appropriately protected age information, avatar, learningPreferences, parentalControls, onboardingCompleted.
- Chore: familyId, childId, title, description, rewardAmount, dueDate, frequency, status, createdBy.
- ChoreSubmission: choreId, childId, familyId, submissionDetails, status, reviewedBy, feedback, timestamps.
- Allowance: familyId, childId, amount, frequency, startDate, nextDueDate, status.
- Wallet: familyId, childId, availableBalance, savedBalance, virtualCurrency.
- LedgerEntry: familyId, childId, walletId, type, amount, direction, description, referenceType, referenceId, idempotencyKey, createdAt.
- SavingsGoal: familyId, childId, title, description, targetAmount, currentAmount, targetDate, status, icon.
- Allocation: childId, familyId, savePercentage, spendPercentage, investPercentage, sharePercentage.
- Track: title, description, ageBand, courses, order, status.
- Course: trackId, title, description, lessons, prerequisites, order.
- Lesson: courseId, title, description, version, estimatedDuration, ageBand, steps, activities, rewardPoints, status.
- Activity: lessonId, type, question, options, correctAnswer, explanation, points.
- LessonProgress: childId, lessonId, version, status, currentStep, completionPercentage, completedAt.
- CourseProgress: childId, courseId, completedLessons, totalLessons, completionPercentage.
- QuizAttempt: childId, activityId, answers, score, submittedAt.
- Badge: title, description, category, icon, criteria, rewardPoints.
- UserBadge: childId, badgeId, earnedAt.
- LearningStreak: childId, currentStreak, longestStreak, lastActivityDate.
- InvestmentPortfolio: familyId, childId, virtualCashBalance, holdings, totalInvested, simulatedValue.
- InvestmentAsset: name, symbol, category, description, educationalPriceData, riskLevel.
- SimulatedOrder: childId, portfolioId, assetId, orderType, quantity, executionPrice, totalAmount, status.
- Notification: recipientId, familyId, type, title, message, isRead, createdAt.

All financial operations must use an append-only ledger, integer minor units for virtual currency, backend validation, idempotency keys, and MongoDB transactions where supported. Never allow negative balances, duplicate rewards, unauthorized transactions, or modification/deletion of historical ledger entries. Every balance-changing operation must generate a corresponding ledger entry.

API STRUCTURE:
- Use REST APIs under `/api/v1`.
- Authentication: `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/me`.
- Family: `/families`, `/families/me`, `/families/children`, `/families/children/:childId`.
- Chores: `/chores`, `/chores/:id/submit`, `/chores/:id/approve`, `/chores/:id/reject`.
- Wallet: `/wallet`, `/wallet/transactions`, `/wallet/summary`, `/wallet/allocate`.
- Allowance: `/allowances`, `/allowances/history`.
- Savings: `/savings/goals`, `/savings/goals/:id/deposit`, `/savings/goals/:id/withdraw`.
- Academy: `/academy/tracks`, `/academy/courses`, `/academy/lessons/:id`, `/academy/lessons/:id/start`, `/academy/lessons/:id/complete`, `/academy/activities/:id/submit`, `/academy/progress`.
- Achievements: `/achievements`, `/achievements/badges`, `/achievements/streak`.
- Investments: `/investments/portfolio`, `/investments/assets`, `/investments/orders`, `/investments/performance`.
- Notifications: `/notifications`, `/notifications/:id/read`.
- Analytics: `/analytics/parent`, `/analytics/children/:childId`, `/analytics/savings`, `/analytics/learning`.

AUTHORIZATION AND SECURITY:
- Parent and child role-based access control.
- Parent can access and manage only their own family.
- Child can access only their own profile, wallet, learning progress, savings, and permitted simulator.
- Parent approval required for chore rewards.
- Children cannot approve their own chores, credit their own balances, alter ledger entries, or modify parental controls.
- Validate family ownership on every relevant API request.
- JWT access/refresh token handling using secure HTTP-only cookies, password hashing, session revocation, rate limiting, Helmet, CORS, Zod validation, and centralized error handling.
- Never trust frontend-submitted balances, reward amounts, roles, or authorization claims.
- Use server-side business logic for every financial operation.
- Apply appropriate privacy protections for minors and minimize collection of personal information.

DESIGN SYSTEM:
- Palette: deep forest green (#174C3C), primary green (#3B8B68), soft leaf green (#B8D9A8), sunshine yellow (#F6C85F), peach (#F5B49B), sky blue (#A9D5E8), warm cream (#FAF8F1), white (#FFFFFF), near-black green text (#20352D), muted text (#75847B), subtle borders (#E7E9E1).
- Overall aesthetic: premium fintech + modern edtech. Generous whitespace, rounded cards, subtle shadows, clean layouts, soft gradients, polished illustrations, and clear visual hierarchy.
- Typography: Google Fonts — "Plus Jakarta Sans" for headings and "DM Sans" for body text.
- Parent dashboard: professional, minimal, trustworthy, data-focused, with clean charts, structured cards, and subtle green accents.
- Child dashboard: playful, colorful, friendly, illustration-driven, with animated financial garden elements, achievement cards, progress indicators, and large touch-friendly controls.
- Landing page: visually rich hero section, financial illustrations, floating coins, savings jars, growing plants, and smooth scroll-reveal animations.
- Animations: Framer Motion-based page transitions, staggered hero entrance, hover effects, animated progress bars, badge-unlock celebrations, savings goal milestones, garden growth, toast notifications, and subtle button interactions.
- Responsive: mobile-first; parent dashboard sidebar collapses into mobile navigation; dashboard grids adapt to tablet/mobile; charts remain readable; child interfaces use large touch targets. Sanity-check at 375px, 768px, 1024px, and 1440px.

DUMMY DATA:
- Seed one demo family with one parent account and two child profiles in different age bands.
- Create realistic demo chores, submissions, virtual allowance history, wallet balances, and ledger entries.
- Seed savings goals with different completion percentages.
- Seed three learning tracks, multiple courses, versioned lessons, and interactive quiz activities.
- Seed badges, achievements, streaks, and lesson progress.
- Seed educational investment assets with clearly labelled mock price data and sample simulated portfolios.
- Seed notifications and family analytics.
- Provide a repeatable database seed script (`npm run seed`) with documented demo credentials for local development only.
- Seed operations must be idempotent and must not generate duplicate financial entries.

ENVIRONMENT CONFIGURATION:
- `client/.env.example`: `VITE_API_URL=http://localhost:5000/api/v1`
- `server/.env.example`: `PORT=5000`, `NODE_ENV=development`, `MONGODB_URI=`, `JWT_ACCESS_SECRET=`, `JWT_REFRESH_SECRET=`, `CLIENT_URL=http://localhost:5173`.
- Never commit actual secrets or `.env` files.
- Prepare independent deployment: React frontend on Vercel, Express backend on Render, MongoDB on MongoDB Atlas.
- Backend must listen on `0.0.0.0` and use `process.env.PORT`.
- Configure production CORS, secure cookies, environment variables, and a `/health` endpoint.

QUALITY REQUIREMENTS:
- All pages share consistent navigation, role-specific layouts, and reusable components.
- Complete end-to-end workflows: parent registration → family creation → child creation → child login → lesson completion → virtual reward → chore assignment → chore submission → parent approval → wallet credit → savings deposit → investment simulation → achievements and analytics.
- All data must persist in MongoDB through Express APIs.
- No placeholder buttons, dead links, fake success messages, or frontend-only financial operations.
- No console errors, TypeScript errors, or broken imports.
- `npm run build` must succeed for both client and server.
- Verify frontend routing, backend endpoints, database connectivity, authentication, and authorization.
- Test that children cannot access another child's data or modify financial records.
- Test duplicate reward prevention, ledger consistency, savings limits, and simulated investment constraints.
- Smoke-test the application at desktop and mobile widths.
- Create a complete README.md with architecture, folder structure, installation, environment variables, MongoDB setup, seeding, running both services, API documentation, testing, and deployment instructions.
- Keep controllers thin, business logic in services, validation in dedicated schemas, and API calls in centralized frontend services.
- Build the application incrementally, preserving existing useful code. Inspect the working directory before making changes. Implement the complete backend and frontend integration rather than creating a static UI prototype. Verify each major feature before moving to the next.