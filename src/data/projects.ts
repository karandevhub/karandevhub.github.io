import type { Project } from "@/types";

export const APP_SUPPORT_EMAIL = "kids.cocoloops@gmail.com";

const FLATKITTY_EMAIL = "karandev.github@gmail.com";

const screens = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/apps/${slug}/screen-${i + 1}.jpg`);

export const projects: Project[] = [
  {
    slug: "cocoloops",
    title: "Cocoloops",
    tagline: "Audio stories for kids, in six languages.",
    description:
      "An ad-free audio story app for kids aged 2 to 12. Calm bedtime stories, told in English, Hindi, Spanish, French, German and Italian, so children can listen, imagine and pick up a new language.",
    tags: ["Kids", "Audio stories"],
    tech: ["React Native", "TypeScript", "Next.js", "MongoDB", "Firebase"],
    icon: "/apps/cocoloops.png",
    accent: "#8b5cf6",
    status: "live",
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.cocoloops.app",
      website: "https://cocoloops.com",
      privacy: "https://cocoloops.com/privacy",
    },
    landing: {
      headline: "One story, six languages.",
      intro:
        "An ad-free audio story app for kids aged 2 to 12. Press play at bedtime, in the car or during quiet time, and let your child listen, imagine and pick up a new language along the way.",
      stats: [
        { value: "6", label: "Languages" },
        { value: "2–12", label: "Ages" },
        { value: "0", label: "Ads" },
        { value: "7 days", label: "Free trial" },
      ],
      about: {
        title: "Screen-free stories that grow with your child",
        paragraphs: [
          "Play a story in the language your child knows best, then listen to the same story in Hindi, Spanish, French, German or Italian. Because they already know what happens, children understand much more of the new language.",
          "It's a gentle way to raise a bilingual child, even if you don't speak the language yourself, and it helps families living abroad keep Hindi alive at home.",
        ],
        list: {
          title: "Every story in",
          items: ["English", "Hindi", "Spanish", "French", "German", "Italian"],
        },
      },
      features: [
        {
          icon: "languages",
          title: "One story, six languages",
          body: "Switch the same story between six languages so new words make sense straight away.",
        },
        {
          icon: "moon",
          title: "Calm bedtime stories",
          body: "Soothing narration with gentle music, split into short chapters you can finish tomorrow.",
        },
        {
          icon: "cat",
          title: "Meet Zuzu the Cat",
          body: "Follow Zuzu, Mimi, Toto and the Whiskers family, with new episodes added regularly.",
        },
        {
          icon: "heart",
          title: "Stories with values",
          body: "Kindness, sharing, friendship, courage and good choices, learned by living the story.",
        },
        {
          icon: "badge",
          title: "Checked by teachers",
          body: "Every chapter in every language is proofread by native-speaking teachers.",
        },
        {
          icon: "users",
          title: "Made for families",
          body: "No ads, no autoplay videos, no games. One subscription covers up to 3 devices.",
        },
      ],
      steps: [
        { title: "Pick a story", body: "Browse bedtime stories, fairy tales and adventures made for kids." },
        { title: "Choose a language", body: "Start in a language your child knows, then switch to a new one." },
        { title: "Press play", body: "Lights off, screen down. Let the story do the rest." },
      ],
      screenshots: screens("cocoloops", 5),
      trust: ["No ads", "Made for ages 2–12", "7-day free trial", "Cancel anytime"],
    },
    featured: true,
  },
  {
    slug: "magnet-tiles",
    title: "Magnet Tiles",
    tagline: "A logic puzzle game about magnetic poles.",
    description:
      "Slide magnetic tiles across the board, let opposite poles snap together and solve 75 hand-checked puzzles with sticky cells, pinned tiles and a new daily challenge.",
    tags: ["Game", "Puzzle"],
    tech: ["React Native", "TypeScript", "Reanimated", "Zustand"],
    icon: "/apps/magnet-tiles.png",
    accent: "#3d8bff",
    status: "coming-soon",
    links: {},
    privacy: {
      lastUpdated: "22 November 2026",
      summary: "Magnet Tiles is a puzzle game.",
      storedOnDevice:
        "Your game progress, stars, coins, purchased items and settings (such as sound and haptics) are saved only on your device so you can continue where you left off.",
    },
    landing: {
      headline: "Opposites attract. Can you make them snap?",
      intro:
        "A calm but clever logic puzzle. Every tile is a little magnet. Swipe one, watch it slide, and let opposite poles snap together until the board matches the goal.",
      stats: [
        { value: "75", label: "Puzzles" },
        { value: "5", label: "Chapters" },
        { value: "Daily", label: "New puzzle" },
        { value: "100%", label: "Offline" },
      ],
      about: {
        title: "Easy to learn, surprisingly deep",
        paragraphs: [
          "Tiles slide until they hit a wall or another tile. Opposite poles pull together, matching poles push apart. Arrange them to match the goal in as few moves as you can.",
          "Every level is hand-made and checked by a solver, so there is always a perfect solution waiting to be found, and you can never get stuck in a dead end.",
        ],
        list: {
          title: "Five chapters, five twists",
          items: ["Attraction", "Repulsion", "Sticky Cells", "Anchors", "Fusion"],
        },
      },
      features: [
        {
          icon: "magnet",
          title: "Real magnet logic",
          body: "Opposite poles snap together and matching poles push apart, so every swipe changes the board.",
        },
        {
          icon: "star",
          title: "Earn 3 stars",
          body: "Solve each puzzle in the perfect number of moves to earn every star and unlock new chapters.",
        },
        {
          icon: "calendar",
          title: "A new daily puzzle",
          body: "A fresh challenge every day. Keep your streak going to earn bonus coins.",
        },
        {
          icon: "lightbulb",
          title: "Gentle hints",
          body: "A hint shows your next move without spoiling the puzzle. Undo and restart any time.",
        },
        {
          icon: "palette",
          title: "Skins and themes",
          body: "Spend the coins you earn on colourful tile skins and board themes.",
        },
        {
          icon: "trophy",
          title: "Achievements",
          body: "Unlock achievements for perfect streaks, hint-free chapters and daily habits.",
        },
      ],
      steps: [
        { title: "Swipe a tile", body: "Send any free tile up, down, left or right." },
        { title: "Watch it slide", body: "It keeps going until a wall, a sticky cell or another tile stops it." },
        { title: "Snap the poles", body: "Line up opposite poles so the board matches the goal." },
      ],
      screenshots: screens("magnet-tiles", 7),
      trust: ["Plays offline", "No account needed", "No personal data collected", "All ages"],
    },
    featured: true,
  },
  {
    slug: "mind-lab",
    title: "Mind Lab",
    tagline: "Brain training for memory, focus and speed.",
    description:
      "Short, science-based exercises for memory, focus, speed and reasoning, with regular checkups and insights that show how you improve over time.",
    tags: ["Brain training", "Health"],
    tech: ["React Native", "TypeScript", "Notifee", "Zustand"],
    icon: "/apps/mind-lab.png",
    accent: "#f5a33b",
    status: "coming-soon",
    links: {},
    privacy: {
      lastUpdated: "22 November 2026",
      summary: "Mind Lab is a brain training app.",
      storedOnDevice:
        "Your exercise results, checkup scores, training progress, habits and settings are saved only on your device so you can track your progress over time.",
      extraSections: [
        {
          heading: "Notifications",
          body: "If you allow notifications, Mind Lab schedules training reminders directly on your device. Reminders are created and delivered locally; no information is sent to us or any server to do this. You can turn notifications off at any time in the app or in your device settings.",
        },
        {
          heading: "Not medical advice",
          body: "Mind Lab is designed for general training and enjoyment. Its results are not a medical assessment and should not be used to diagnose or treat any condition.",
        },
      ],
    },
    landing: {
      headline: "Train your mind. Measure what's real.",
      intro:
        "Short daily sessions of science-based exercises for speed, memory, focus, flexibility and reasoning, with a weekly check-up that shows whether your gains are real.",
      stats: [
        { value: "22", label: "Exercises" },
        { value: "7", label: "Skills" },
        { value: "10–32", label: "Minutes a day" },
        { value: "Weekly", label: "Check-up" },
      ],
      about: {
        title: "Brain training that doesn't fool you",
        paragraphs: [
          "Most brain games make you better at the game. Mind Lab measures a baseline first, rotates tasks every day and learns your normal ups and downs, so it only calls something progress when it really is.",
          "A weekly check-up uses tasks you never practise, to show whether your training is transferring to everyday thinking.",
        ],
        list: {
          title: "Exercises include",
          items: [
            "Stroop colour test",
            "Dual n-back",
            "Corsi blocks",
            "Pattern matrices",
            "Flanker arrows",
            "Task switching",
          ],
        },
      },
      features: [
        {
          icon: "gauge",
          title: "Baseline first",
          body: "Your first session measures where you start across speed, memory, focus, flexibility and reasoning.",
        },
        {
          icon: "shuffle",
          title: "Adapts to you",
          body: "Tasks rotate daily and adjust their difficulty, so you build skills, not habits for one game.",
        },
        {
          icon: "chart",
          title: "Only real change counts",
          body: "Improvement is shown only when you beat your normal range, not on a lucky day.",
        },
        {
          icon: "check",
          title: "Weekly check-up",
          body: "Tests on untrained skills reveal whether your gains carry over to real thinking.",
        },
        {
          icon: "activity",
          title: "Habits and insights",
          body: "Log sleep, exercise, meditation and screen time to see what really moves your score.",
        },
        {
          icon: "bell",
          title: "Gentle reminders",
          body: "Optional training reminders, scheduled on your device, keep you on track.",
        },
      ],
      steps: [
        { title: "Take your baseline", body: "A 32-minute first session measures every skill." },
        { title: "Train a little each day", body: "Follow today's session, or the 10-minute version when you're busy." },
        { title: "See what's real", body: "Watch your brain score and weekly check-up results grow." },
      ],
      screenshots: screens("mind-lab", 5),
      trust: ["Results stay on your device", "No account needed", "No ads or tracking", "Not medical advice"],
    },
    featured: true,
  },
  {
    slug: "flatkitty",
    title: "FlatKitty",
    tagline: "Shared money for flats, trips and families.",
    description:
      "Pool a budget with your flatmates, log every expense, see who put in what and settle up fairly. Live for everyone in the group, with an activity log nobody can change.",
    tags: ["Finance", "Shared expenses"],
    tech: ["React Native", "TypeScript", "Supabase", "Postgres", "React Query"],
    icon: "/apps/flatkitty.png",
    accent: "#0f766e",
    supportEmail: FLATKITTY_EMAIL,
    status: "coming-soon",
    links: {},
    privacy: {
      lastUpdated: "10 December 2026",
      summary: "FlatKitty is an app for sharing a budget and expenses with a group.",
      storedOnDevice:
        "To keep you signed in, the app saves your sign-in session on your device, along with small settings such as when you last read your activity. These are removed when you sign out or uninstall the app.",
      collected: {
        inShort:
          "In short: we collect only what is needed to run your shared groups, show it only to the people in those groups, and never sell it or use it for ads.",
        sections: [
          {
            heading: "Information we collect",
            body: "When you sign in with Google, we receive your name, email address and profile photo from your Google account. You can also add a UPI ID to your profile so group members can pay you. When you use the app, we store the groups you create or join, the expense lists in them, money added to a budget, expenses (what they were for, the amount, the date and who paid), settle-up payments and a log of these changes.",
          },
          {
            heading: "How we use your information",
            body: "We use this information only to run FlatKitty: to sign you in, to show your groups, budgets and expenses, to work out who owes whom, and to show the group's activity. We do not use it for advertising, and the app contains no analytics or tracking tools.",
          },
          {
            heading: "Who can see your information",
            body: "Your name, profile photo and UPI ID, and the money and expenses you add, are visible only to the members of the groups you belong to. People outside a group cannot see anything in it. Each group's activity log records who made each change and cannot be edited or deleted by anyone, so everyone can trust the history.",
          },
          {
            heading: "Where your information is stored",
            body: "Your information is stored in a database hosted by Supabase, our backend provider. It is sent over encrypted connections (HTTPS), and access is restricted by database rules so that each person can only reach the groups they belong to.",
          },
          {
            heading: "Third-party services",
            body: "FlatKitty uses Google Sign-In to sign you in and Supabase to store and sync your data. Each handles information under its own privacy policy. If you choose to pay someone with UPI, the app opens your UPI app with the amount filled in; the payment happens entirely in your UPI app, and FlatKitty never sees your bank or card details. The app does not include advertising or social media services.",
          },
          {
            heading: "Keeping and deleting your information",
            body: `We keep your information while your account is active. To delete your account and the personal information linked to it, follow the steps at karandevhub.github.io/apps/flatkitty/delete-account or email ${FLATKITTY_EMAIL} from the email address you sign in with, and we will delete it within 30 days. Expenses you added to a group may stay in that group's records without your name, so the group's totals still add up.`,
          },
          {
            heading: "Children's privacy",
            body: "FlatKitty is not intended for children under 13, and we do not knowingly collect information from them. If you believe a child has given us information, contact us and we will delete it.",
          },
          {
            heading: "Data sharing and selling",
            body: "We do not sell or rent your information. We share it only with the members of your groups, as described above, and with the service providers that run the app.",
          },
        ],
      },
    },
    terms: {
      lastUpdated: "10 December 2026",
      sections: [
        {
          heading: "Agreeing to these terms",
          body: "By downloading or using FlatKitty, you agree to these terms. If you don't agree, please don't use the app.",
        },
        {
          heading: "What FlatKitty does",
          body: "FlatKitty helps groups of people keep track of a shared budget and shared expenses. It is a record-keeping tool. FlatKitty is not a bank, wallet or payment service: it does not hold, move or look after anyone's money, and amounts shown in the app are a record of what group members have entered.",
        },
        {
          heading: "Your account",
          body: "You sign in with your Google account. You are responsible for keeping access to that account secure and for everything done in FlatKitty while you are signed in. You must be at least 13 years old to use FlatKitty.",
        },
        {
          heading: "Groups and other members",
          body: "Anyone with a group's invite code can join that group, so share it only with people you trust. The person who creates a group is its admin and can change its settings, remove members and settle its lists. Money and expenses are agreed between group members; FlatKitty does not resolve disagreements between them.",
        },
        {
          heading: "What you add",
          body: "You are responsible for the names, amounts and other details you add, and for keeping them accurate. Don't use FlatKitty for anything unlawful, to mislead other members, or to harass anyone. Each group's activity log records changes so every member can see who did what.",
        },
        {
          heading: "Payments between members",
          body: "When you pay another member, you do it outside FlatKitty, for example with cash or a UPI app. If you use the Pay via UPI option, FlatKitty only opens your UPI app with the amount filled in; the payment is between you, your UPI app and your bank. Marking a payment as paid in FlatKitty is a record, not proof that money was sent.",
        },
        {
          heading: "Calculations",
          body: "FlatKitty works out balances, fair shares, settle-ups and leftovers from the information members enter. Please check important amounts before paying. We are not responsible for losses caused by incorrect or missing entries.",
        },
        {
          heading: "Availability and changes",
          body: "We work to keep FlatKitty running smoothly, but it is provided as is and may sometimes be unavailable, change or stop. We may update features, or these terms, from time to time.",
        },
        {
          heading: "Ending your use",
          body: "You can stop using FlatKitty at any time and ask us to delete your account at karandevhub.github.io/apps/flatkitty/delete-account. We may suspend accounts that break these terms or harm other users.",
        },
        {
          heading: "Limitation of liability",
          body: "To the extent the law allows, FlatKitty and its developer are not liable for any indirect or consequential loss, or for disputes between group members, arising from use of the app.",
        },
        {
          heading: "Privacy",
          body: "How we handle your information is explained in the FlatKitty privacy policy at karandevhub.github.io/apps/flatkitty/privacy.",
        },
        {
          heading: "Governing law",
          body: "These terms are governed by the laws of India.",
        },
      ],
    },
    accountDeletion: {
      requestSubject: "Delete my FlatKitty account",
      responseDays: 30,
      deleted: [
        "Your FlatKitty account and Google sign-in link",
        "Your name, email address and profile photo",
        "Your UPI ID, if you added one",
        "Your membership of every group",
      ],
      kept: [
        "Money and expenses you added to a shared group stay in that group's records without your name, so the other members' totals and settle-ups still add up.",
        "Everything else linked to your account is deleted within 30 days of your request.",
      ],
    },
    landing: {
      headline: "Shared money, sorted.",
      intro:
        "Pool a budget with your flatmates, log every expense and settle up fairly. Everyone sees the same numbers, live, with a full history of who did what.",
      stats: [
        { value: "2", label: "Ways to share" },
        { value: "Live", label: "For everyone" },
        { value: "1 tap", label: "To settle" },
        { value: "0", label: "Ads" },
      ],
      about: {
        title: "Built for how flats really share money",
        paragraphs: [
          "Everyone adds money to the group's budget, spends from it and logs what it was for. If the budget runs out, pay from your own pocket and get paid back when the admin settles up.",
          "Or let one person hold the money: everyone pays a fixed amount each month, the holder pays the bills, and the month end carries the leftover forward or splits it back.",
        ],
        list: {
          title: "Made for",
          items: ["Flatmates", "Trips", "Families", "Hostels", "Offices", "Clubs"],
        },
      },
      features: [
        {
          icon: "users",
          title: "Groups for everything",
          body: "Create a group for your flat, trip or family and invite people with a code.",
        },
        {
          icon: "chart",
          title: "A live budget",
          body: "See what's left, who put in what and every expense the moment it's added.",
        },
        {
          icon: "check",
          title: "Settle up fairly",
          body: "Pay back pocket spending from the budget, member by member, with one tap.",
        },
        {
          icon: "activity",
          title: "Nothing slips by",
          body: "Every add, edit and payment is logged with who did it, and the log can't be changed.",
        },
        {
          icon: "calendar",
          title: "Month after month",
          body: "Unspent budget carries into the next list, so nobody loses track of their share.",
        },
        {
          icon: "badge",
          title: "Rules you can trust",
          body: "Only the admin settles, and nobody can delete someone else's expense.",
        },
      ],
      steps: [
        { title: "Create a group", body: "Name it, pick flat, trip or family, and share the invite code." },
        { title: "Pool and spend", body: "Add money to the budget and log every expense as it happens." },
        { title: "Settle up", body: "Pay people back from the budget and carry the rest forward." },
      ],
      screenshots: screens("flatkitty", 6),
      trust: ["Sign in with Google", "No ads or tracking", "Visible only to your group", "Delete your data anytime"],
    },
    featured: true,
  },
];

export const appPath = (slug: string) => `/apps/${slug}`;

export const supportEmailOf = (project: Project) => project.supportEmail ?? APP_SUPPORT_EMAIL;

export const privacyPath = (slug: string) => `${appPath(slug)}/privacy`;

export const termsPath = (slug: string) => `${appPath(slug)}/terms`;

export const deleteAccountPath = (slug: string) => `${appPath(slug)}/delete-account`;

export const privacyUrlOf = (project: Project) =>
  project.links.privacy ?? (project.privacy ? privacyPath(project.slug) : undefined);
