import {
  chartIcon,
  checkCircle,
  dollarIcon,
  eyeIcon,
  features1,
  features2,
  features3,
  features4,
  features5,
  features6,
  locationIcon,
  shieldIcon,
  targetIcon,
  usersIcon,
  warnIcon,
  work1,
  work2,
  work3,
} from "./SVG";
import challanges1 from "@/assets/images/challanges/1.webp";
import challanges2 from "@/assets/images/challanges/2.webp";
import challanges3 from "@/assets/images/challanges/3.webp";
import reviews1 from "@/assets/images/reviews/1.webp";
import reviews2 from "@/assets/images/reviews/2.webp";
import reviews3 from "@/assets/images/reviews/3.webp";
import map from "@/assets/images/admin/map.webp";
import discoverAvatar1 from "@/assets/images/app/avatars/2.webp";
import discoverAvatar2 from "@/assets/images/app/avatars/3.webp";
import discover1 from "@/assets/images/app/discover/1.webp";
import discover2 from "@/assets/images/app/discover/2.webp";
import discover3 from "@/assets/images/app/discover/3.webp";
import discover4 from "@/assets/images/app/discover/4.webp";
import discover5 from "@/assets/images/app/discover/5.webp";
import discover6 from "@/assets/images/app/discover/6.webp";
import leadAvatar1 from "@/assets/images/app/leaderboard/1.webp";
import leadAvatar2 from "@/assets/images/app/leaderboard/2.webp";
import leadAvatar3 from "@/assets/images/app/leaderboard/3.webp";
import leadAvatar4 from "@/assets/images/app/leaderboard/4.webp";
import leadAvatar5 from "@/assets/images/app/leaderboard/5.webp";
import leadAvatar6 from "@/assets/images/app/leaderboard/6.webp";
import leadAvatar7 from "@/assets/images/app/leaderboard/7.webp";
import leadAvatar8 from "@/assets/images/app/leaderboard/8.webp";
import achievement1 from "@/assets/images/app/achievements/1.webp";
import achievement2 from "@/assets/images/app/achievements/2.webp";
import achievement3 from "@/assets/images/app/achievements/3.webp";
import achievement4 from "@/assets/images/app/achievements/4.webp";
import achievement5 from "@/assets/images/app/achievements/5.webp";
import achievement6 from "@/assets/images/app/achievements/6.webp";
import explore1 from "@/assets/images/app/challenges/1.webp";
import explore2 from "@/assets/images/app/challenges/2.webp";
import explore3 from "@/assets/images/app/challenges/3.webp";
import explore4 from "@/assets/images/app/challenges/4.webp";
import explore5 from "@/assets/images/app/challenges/5.webp";
import explore6 from "@/assets/images/app/challenges/6.webp";
import explore7 from "@/assets/images/app/challenges/7.webp";
import explore8 from "@/assets/images/app/challenges/8.webp";
import explore9 from "@/assets/images/app/challenges/9.webp";
import explore10 from "@/assets/images/app/challenges/10.webp";
import explore11 from "@/assets/images/app/challenges/11.webp";
import explore12 from "@/assets/images/app/challenges/12.webp";
import explore13 from "@/assets/images/app/challenges/13.webp";
import explore14 from "@/assets/images/app/challenges/14.webp";
import explore15 from "@/assets/images/app/challenges/15.webp";
import explore16 from "@/assets/images/app/challenges/16.webp";
import explore17 from "@/assets/images/app/challenges/17.webp";
import explore18 from "@/assets/images/app/challenges/18.webp";
import explore19 from "@/assets/images/app/challenges/19.webp";
import explore20 from "@/assets/images/app/challenges/20.webp";
import cardImage1 from "@/assets/images/app/list/1.webp";
import cardImage2 from "@/assets/images/app/list/2.webp";
import dashItem1 from "@/assets/images/app/challenges/1.webp";
import dashItem2 from "@/assets/images/app/challenges/2.webp";
import dashItem3 from "@/assets/images/app/challenges/3.webp";
import dashItem4 from "@/assets/images/app/challenges/4.webp";
import dashItem5 from "@/assets/images/app/challenges/5.webp";
import dashItem6 from "@/assets/images/app/challenges/6.webp";

// landing page start
export const workList = [
  {
    id: "1",
    icon: work1,
    title: "Visit Places",
    text: "Choose from hundreds of curated locations across Mexico's 32 states. From ancient ruins to hidden beaches.",
  },
  {
    id: "2",
    icon: work2,
    title: "Check-in with Photo",
    text: "Use GPS verification and capture your moment with a photo. Share your adventure with the community.",
  },
  {
    id: "3",
    icon: work3,
    title: "Earn Badges",
    text: "Unlock achievements, climb leaderboards, and collect unique badges for each region and challenge type.",
  },
];
export const challangesList = [
  {
    id: "1",
    image: challanges1,
    title: "Mountain Explorer",
    text: "Conquer Mexico's highest peaks",
    pins: 4,
    link: "/",
  },
  {
    id: "2",
    image: challanges2,
    title: "Ancient Wonders",
    text: "Explore Mexico's archaeological treasures",
    pins: 12,
    link: "/",
  },
  {
    id: "3",
    image: challanges3,
    title: "Coastal Paradise",
    text: "Discover pristine beaches and cenotes",
    pins: 18,
    link: "/",
  },
  {
    id: "4",
    image: challanges1,
    title: "Mountain Explorer",
    text: "Conquer Mexico's highest peaks",
    pins: 4,
    link: "/",
  },
  {
    id: "5",
    image: challanges2,
    title: "Ancient Wonders",
    text: "Explore Mexico's archaeological treasures",
    pins: 12,
    link: "/",
  },
  {
    id: "6",
    image: challanges3,
    title: "Coastal Paradise",
    text: "Discover pristine beaches and cenotes",
    pins: 18,
    link: "/",
  },
];
export const featuresList = [
  {
    id: "1",
    icon: features1,
    title: "Achievements",
    text: "Unlock unique badges and showcase your travel accomplishments",
  },
  {
    id: "2",
    icon: features2,
    title: "Free & Premium Plans",
    text: "Start free, upgrade for exclusive challenges and features",
  },
  {
    id: "3",
    icon: features3,
    title: "Mobile & Web Access",
    text: "Seamless experience across all your devices",
  },
  {
    id: "4",
    icon: features4,
    title: "Community",
    text: "Connect with fellow explorers and share your adventures",
  },
  {
    id: "5",
    icon: features5,
    title: "Geo-based Check-ins",
    text: "GPS-verified locations ",
  },
  {
    id: "6",
    icon: features6,
    title: "Leaderboards",
    text: "Compete with travelers nationwide and climb the rankings",
  },
];
export const reviewsList = [
  {
    id: "1",
    avatar: reviews1,
    name: "Ana Lopez",
    job: "Beach Hunter",
    badges: 31,
    text: `"As a solo female traveler, MilMexicos gives me confidence with verified locations and community reviews. I've made lifelong friends through this platform!"`,
  },
  {
    id: "2",
    avatar: reviews2,
    name: "Maria Rodriguez",
    job: "Oaxaca Explorer",
    badges: 47,
    text: `"MilMexicos transformed how I explore my own country. I've discovered hidden gems in places I thought I knew completely. The community aspect makes every adventure more meaningful!"`,
  },
  {
    id: "3",
    avatar: reviews3,
    name: "Carlos Mendez",
    job: "Mountain Climber",
    badges: 23,

    text: `"The gamification aspect keeps me motivated to explore more. I've visited 15 states this year alone! The leaderboard competition with friends makes it even more fun."`,
  },
];
// landing page end
// admin page start
export const dashInfoList = [
  {
    id: "1",
    icon: usersIcon,
    title: "Total Users",
    number: "12,847",
    status: "positive",
    graph: true,
    info: "+247 this month (+2.1%)",
  },
  {
    id: "2",
    icon: dollarIcon,
    title: "Monthly Revenue",
    number: "$28,450",
    status: "positive",
    graph: true,
    info: "+12% vs last month",
  },
  {
    id: "3",
    icon: targetIcon,
    title: "Active Challenges",
    number: "67",
    status: "positive",
    graph: true,
    info: "+3 new this week",
  },
  {
    id: "4",
    icon: locationIcon,
    title: "Check-ins Today",
    number: "1,456",
    status: "positive",
    graph: true,
    info: "+15% vs yesterday",
  },
];
export const activityList = [
  {
    id: "1",
    icon: dollarIcon,
    title: "New Premium Subscription",
    name: "Maria González",
    time: "2 minutes ago",
    status: "success",
  },
  {
    id: "2",
    icon: checkCircle,
    title: "Challenge Completed",
    name: "Carlos Rivera",
    time: "15 minutes ago",
    status: "verified",
  },
  {
    id: "3",
    icon: warnIcon,
    title: "Photo Reported",
    name: "Ana Vásquez",
    time: "1 hour ago",
    status: "pending",
  },
  {
    id: "4",
    icon: usersIcon,
    title: "New User Registration",
    name: "Luis Morales",
    time: "2 hours ago",
    status: "active",
  },
];
export const statsList = [
  {
    id: "1",
    title: "Premium Conversion Rate",
    text: "8.4%",
  },
  {
    id: "2",
    title: "Avg. Session Duration",
    text: "24m 32s",
  },
  {
    id: "3",
    title: "Most Popular Challenge",
    text: "Pyramid Explorer",
  },
  {
    id: "4",
    title: "Top State",
    text: "Yucatán",
  },
];
export const plansList = [
  {
    id: "1",
    value: "All Plans",
  },
  {
    id: "2",
    value: "All Plans2",
  },
  {
    id: "3",
    value: "All Plans3",
  },
  {
    id: "4",
    value: "All Plans4",
  },
];
export const statusList = [
  {
    id: "1",
    value: "All Status",
  },
  {
    id: "2",
    value: "All Status2",
  },
  {
    id: "3",
    value: "All Status3",
  },
  {
    id: "4",
    value: "All Status4",
  },
];
export const userTableList = [
  {
    id: "1",
    abbreviation: "MG",
    name: "Maria González",
    userId: "#1234",
    checkIns: "47",
    email: "maria.gonzalez@email.com",
    plan: "premium",
    location: "México City",
    time: "2 hours ago",
    challenges: 3,
    status: "active",
  },
  {
    id: "2",
    abbreviation: "CR",
    name: "Carlos Rivera",
    userId: "#1235",
    checkIns: "23",
    email: "carlos.rivera@email.com",
    plan: "free",
    location: "Guadalajara",
    time: "1 day ago",
    challenges: 1,
    status: "active",
  },
  {
    id: "3",
    abbreviation: "AV",
    name: "Ana Vásquez",
    userId: "#1236",
    checkIns: "12",
    email: "ana.vasquez@email.com",
    plan: "free",
    location: "Cancún",
    time: "3 days ago",
    challenges: 0,
    status: "suspended",
  },
  {
    id: "4",
    abbreviation: "LM",
    name: "Luis Morales",
    userId: "#1237",
    checkIns: "89",
    email: "luis.morales@email.com",
    plan: "premium",
    location: "Monterrey",
    time: "30 minutes ago",
    challenges: 5,
    status: "active",
  },
];
export const moderationInfoList = [
  {
    id: "1",
    icon: shieldIcon,
    title: "Pending Reports",
    number: "12",
  },
  {
    id: "2",
    icon: eyeIcon,
    title: "Manual Reviews",
    number: "8",
  },
  {
    id: "3",
    icon: usersIcon,
    title: "Banned Users",
    number: "3",
  },
];
export const reportList = [
  {
    id: "1",
    title: "Reported by Luis Morales",
    user: "Ana Vásquez",
    report: "Inappropriate content",
    date: "Dec 16, 2024",
  },
  {
    id: "2",
    title: "Reported by Sofia Pérez",
    user: "Carlos Rivera",
    report: "Spam",
    date: "Dec 15, 2024",
  },
];
export const challengeTableList = [
  {
    id: "1",
    title: "Pyramid Explorer",
    text: (
      <>
        Visit ancient Mayan pyramids across <br />
        Mexico
      </>
    ),
    difficulty: "medium",
    date: "Nov 15, 2024",
    category: "Historical Sites",
    locations: 5,
    participants: 1.247,
    completion: 34,
    status: "active",
    access: "pro",
  },
  {
    id: "2",
    title: "Cenote Diver",
    text: (
      <>
        Explore natural cenotes in the Yucatan <br />
        Peninsula
      </>
    ),
    difficulty: "hard",
    date: "Nov 20, 2024",
    category: "Nature & Cenotes",
    locations: 8,
    participants: 856,
    completion: 28,
    status: "active",
    access: "pro",
  },
  {
    id: "3",
    title: "Colonial Towns",
    text: (
      <>
        Visit Mexico's beautiful colonial <br />
        heritage sites
      </>
    ),
    difficulty: "easy",
    date: "Dec 1, 2024",
    category: "Cultural Sites",
    locations: 12,
    participants: 634,
    completion: 18,
    status: "draft",
    access: "free",
  },
  {
    id: "4",
    title: "Pyramid Explorer",
    text: (
      <>
        Visit ancient Mayan pyramids across <br />
        Mexico
      </>
    ),
    difficulty: "medium",
    date: "Nov 15, 2024",
    category: "Historical Sites",
    locations: 5,
    participants: 1.247,
    completion: 34,
    status: "active",
    access: "pro",
  },
];
export const locInfoList = [
  {
    id: "1",
    icon: locationIcon,
    title: "Total LocationsPending Reports",
    number: "847",
  },
  {
    id: "2",
    icon: targetIcon,
    title: "Active Pins",
    number: "723",
  },
  {
    id: "3",
    icon: chartIcon,
    title: "Check-ins Today",
    number: "1,456",
  },
];
export const LocManagementList = [
  {
    id: "1",
    title: "Interactive Map",
    image: map,
  },
  {
    id: "2",
    title: "Recent Locations",
    list: [
      {
        id: "1",
        title: "Chichen Itza",
        text: "Yucatán • 2 challenges",
        challenges: 2,
        status: "active",
      },
      {
        id: "2",
        title: "Cenote Dos Ojos",
        text: "Quintana Roo • 1 challenge",
        status: "active",
      },
      {
        id: "3",
        title: "Teotihuacan",
        text: "México • 3 challenges",
        status: "active",
      },
    ],
  },
  {
    id: "3",
    title: "Specific Locations",
    list: [
      {
        id: "1",
        title: "Archaeological Sites",
        text: "15 locations",
        status: "active",
      },
      {
        id: "2",
        title: "Natural Locations",
        text: "15 locations",
        status: "active",
      },
      {
        id: "3",
        title: "Cultural Sites",
        text: "15 locations",
        status: "active",
      },
    ],
  },
  {
    id: "4",
    title: "Activity Challenges",
    list: [
      {
        id: "1",
        title: "Food Experiences",
        text: "Yucatán • 2 challenges",
        status: "active",
      },
      {
        id: "2",
        title: "Cultural Activities",
        text: "Quintana Roo • 1 challenge",
        status: "active",
      },
      {
        id: "3",
        title: "Sports & Recreation",
        text: "México • 3 challenges",
        status: "active",
      },
    ],
  },
];
export const analyticsInfoList = [
  {
    id: "1",
    icon: usersIcon,
    title: "Monthly Active",
    number: "8,947",
    status: "positive",
    info: "+18.5% vs last month",
  },
  {
    id: "2",
    icon: chartIcon,
    title: "Conversion Rate",
    number: "8.4%",
    status: "positive",
    info: "+0.8% improvement",
  },
  {
    id: "3",
    icon: targetIcon,
    title: "Avg. Session Time",
    number: "24m",
    status: "positive",
    info: "+3.2 minutes",
  },
  {
    id: "4",
    icon: chartIcon,
    title: "Churn Rate",
    number: "2.1%",
    status: "negative",
    info: "-0.3% improvement",
  },
];
// admin page end

// app page start
export const dashItemsList = [
  {
    id: "1",
    image: dashItem1,
    pro: true,
    lat: 3.5952, // Example: Medan, Indonesia coordinates
    lng: 98.6722,
  },
  {
    id: "2",
    image: dashItem2,
    pro: false,
    lat: 3.5852,
    lng: 98.6822,
  },
  {
    id: "3",
    image: dashItem3,
    lat: 3.6052,
    lng: 98.6922,
    pro: false,
  },
  {
    id: "4",
    image: dashItem4,
    lat: 3.5752,
    lng: 98.6622,
    pro: false,
  },
];
export const notificationsList = [
  {
    id: "1",
    status: "unread",
    title: "MilMexicos Maxxing is starting now 🎉",
    text: "Join us for MilMexicos Maxxing—a session designed to help independents get the most out of MilMexicos.",
    time: "6 days ago",
  },
  {
    id: "2",
    status: "unread",
    title: "🎉 We just passed 1 million independents.",
    text: "Reveal where you landed",
    time: "4 months ago",
  },
  {
    id: "3",
    title: "You've been matched!",
    text: "We think you'd be a great fit for this challenge. Apply now and be an early applicant.",
    time: "10 months ago",
  },
];
export const emailPrefList = [
  {
    id: "1",
    title: "Marketing",
    text: "Email me with Mil Mexicos updates and promotions",
    checked: true,
  },
  {
    id: "2",
    title: "Support",
    text: "Include emails sent directly from hello@milmexicos.com in response to support requests.",
    checked: true,
  },
  {
    id: "3",
    title: "Profile Suggestions",
    text: "Send suggestions to improve my profile or share other tips based on successful or high-performing profiles that are similar to mine.",
    checked: true,
  },
  {
    id: "4",
    title: "Newsletter",
    text: "Keep in touch with the latest MilMexicos news, including new features and upcoming events.",
    checked: true,
  },
  {
    id: "5",
    title: "Availability Reminders",
    text: "Remind me to update my availability status.",
    checked: true,
  },
];
export const discoverList = [
  {
    id: "1",
    name: "Artyom Aghinyan",
    location: "Yerevan, Armenia",
    pro: true,
    avatar: discoverAvatar1,
    distance: "2,456 km",
    challenges: 8,
    places: 23,
    xp: 54,
    tag: "Active Traveling",
    list: [
      {
        id: "1",
        image: discover1,
      },
      {
        id: "2",
        image: discover2,
      },
      {
        id: "3",
        image: discover3,
      },
      {
        id: "4",
        image: discover4,
      },
    ],
  },
  {
    id: "2",
    name: "Artyom Aghinyan",
    location: "Bath, UK",
    pro: true,
    avatar: discoverAvatar2,
    distance: "2,456 km",
    challenges: 8,
    places: 23,
    xp: 54,
    tag: "Active Traveling",
    list: [
      {
        id: "1",
        image: discover5,
      },
      {
        id: "2",
        image: discover3,
      },
      {
        id: "3",
        image: discover6,
      },
      {
        id: "4",
        image: discover4,
      },
    ],
  },
];
export const topVisitsList = [
  {
    id: "1",
    name: "Quintana Roo",
    cities: "Tulum, Cancún, Playa del Carmen",
    visits: 18,
    distance: 847,
  },
  {
    id: "2",
    name: "Yucatán",
    cities: "Mérida, Chichen Itza, Valladolid",
    visits: 12,
    distance: 456,
  },
  {
    id: "3",
    name: "Oaxaca",
    cities: "Oaxaca City, Monte Albán, Puerto Escondido",
    visits: 18,
    distance: 312,
  },
];
export const transportUsageList = [
  {
    id: "1",
    name: "Car",
    distance: "2,156",
    trips: 42,
    percentage: 62,
  },
  {
    id: "2",
    name: "Bus",
    distance: "310",
    trips: 8,
    percentage: 9,
  },
  {
    id: "3",
    name: "Bicycle",
    distance: "100",
    trips: 12,
    percentage: 3,
  },
];
export const leaderboardList = [
  {
    id: "1",
    avatar: leadAvatar1,
    name: "Johny 23",
    xp: 1229,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "2",
    avatar: leadAvatar2,
    name: "Robrertt",
    xp: 223,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "3",
    avatar: leadAvatar3,
    name: "Johny 23",
    xp: 1229,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "4",
    avatar: leadAvatar4,
    name: "Robrertt",
    xp: 223,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "5",
    avatar: leadAvatar5,
    name: "Johny 23",
    xp: 1229,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "6",
    avatar: leadAvatar6,
    name: "Robrertt",
    xp: 223,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "7",
    avatar: leadAvatar7,
    name: "Johny 23",
    xp: 1229,
    text: "Tulum, Cancún, Playa del Carmen",
  },
  {
    id: "8",
    avatar: leadAvatar8,
    name: "Robrertt",
    xp: 223,
    text: "Tulum, Cancún, Playa del Carmen",
  },
];
export const achievementsList = [
  {
    id: "1",
    status: "completed",
    image: achievement1,
    title: "First Steps",
    text: "You have completed your first check-ins. You are on the road.",
    xp: 50,
    date: "Aug 15, 2024",
  },
  {
    id: "2",
    status: "completed",
    image: achievement2,
    title: "Apprentice",
    text: "You are actively learning the basics of exploration and travel.",
    xp: 100,
    date: "Aug 15, 2024",
  },
  {
    id: "3",
    status: "unlocked",
    image: achievement3,
    title: "Walker",
    text: "You move with confidence on known trails. Racking up the miles.",
    xp: 150,
    date: "Aug 15, 2024",
    progress: 49,
  },
  {
    id: "4",
    status: "locked",
    image: achievement4,
    title: "Tracker",
    text: "Your instincts have sharpened. You follow clues and find places.",
    xp: 200,
    date: "Aug 15, 2024",
  },
  {
    id: "5",
    status: "locked",
    image: achievement5,
    title: "Scout",
    text: "Your skill is now observation. You analyze the terrain from strategic.",
    xp: 250,
    date: "Aug 15, 2024",
  },
  {
    id: "6",
    status: "locked",
    image: achievement6,
    title: "Explorer",
    text: "Curiosity is your engine. You actively seek out the lesser-known.",
    xp: 300,
    date: "Aug 15, 2024",
  },
];
export const exploreChallengesList = [
  {
    id: "1",
    image: explore1,
    title: "Explore the Magical Towns Across Beautiful Mexico Today",
  },
  {
    id: "2",
    image: explore2,
    title: "Discover Capitals of Every State and Their Culture",
  },
  {
    id: "3",
    image: explore3,
    title: "Relax on Stunning Beaches With Sun Sand and Waves",
  },
  {
    id: "4",
    image: explore4,
    title: "Uncover Ancient Archaeological Sites Filled With History",
  },
  {
    id: "5",
    image: explore5,
    title: "Experience Water Destinations Like Lakes Rivers and Lagoons",
  },
  {
    id: "6",
    image: explore6,
    title: "Journey Through Nature Destinations Forests Jungles and Deserts",
  },
  {
    id: "7",
    image: explore7,
    title: "Admire Icons of Mexico Monuments Bridges and Statues",
  },
  {
    id: "8",
    image: explore8,
    title: "Find Hidden Jewels and Secret Towns Beyond the Map",
  },
  {
    id: "9",
    image: explore9,
    title: "Visit Religious Temples and Churches of Many Faiths",
  },
  {
    id: "10",
    image: explore10,
    title: "Climb Majestic Mountain Peaks Volcanoes and Scenic Heights",
  },
  {
    id: "11",
    image: explore11,
    title: "Step Into Historic Haciendas Ranches and Country Estates",
  },
  {
    id: "12",
    image: explore12,
    title: "Learn From Cultural Museums With Artifacts and Exhibits",
  },
  {
    id: "13",
    image: explore13,
    title: "Taste the Flavors of Mexican Gastronomy and Cuisine",
  },
  {
    id: "14",
    image: explore14,
    title: "Feel the Rush of Adventure Sports and Activities",
  },
  {
    id: "15",
    image: explore15,
    title: "Explore Famous Movie Locations From Films Shot in Mexico",
  },
  {
    id: "16",
    image: explore16,
    title: "Travel the Scenic Famous Roads and Highways of Mexico",
  },
  {
    id: "17",
    image: explore17,
    title: "Discover Wildlife Animals Eagles Jaguars Whales and More",
  },
  {
    id: "18",
    image: explore18,
    title: "Celebrate Mexican Art With Paintings Sculptures and Murals",
  },
  {
    id: "19",
    image: explore19,
    title: "Make an Impact With Travel That Supports a Cause",
  },
  {
    id: "20",
    image: explore20,
    title: "Share User Recommendations For New Destinations and Ideas",
  },
];
export const challengeDateList = [
  {
    id: "1",
    value: "Last 30 days",
  },
  {
    id: "2",
    value: "Last 20 days",
  },
  {
    id: "3",
    value: "Last 10 days",
  },
  {
    id: "4",
    value: "Last 5 days",
  },
];
export const typeList = [
  {
    id: "1",
    value: "Challenge",
  },
  {
    id: "2",
    value: "Lorem2",
  },
  {
    id: "3",
    value: "Lorem3",
  },
  {
    id: "4",
    value: "Lorem4",
  },
];
export const stateList = [
  {
    id: "1",
    value: "State",
  },
  {
    id: "2",
    value: "Lorem2",
  },
  {
    id: "3",
    value: "Lorem3",
  },
  {
    id: "4",
    value: "Lorem4",
  },
];
export const sortList = [
  {
    id: "1",
    value: "Sort: Newest",
  },
  {
    id: "2",
    value: "Sort: Oldest",
  },
  {
    id: "3",
    value: "Sort: Lorem Ipsum",
  },
];
export const challengeCards = [
  {
    id: "1",
    tag: "🏛️ Ancient Wonders",
    location: "Cenote Dos Ojos ",
    image: cardImage1,
    title: "Pueblos Mágicos",
    text: `"Magical Towns" official list as of 2025`,
    distance: "220 km",
    difficulty: "Medium",
    visitors: "1,567",
    reward: "+200 XP",
    progress: 70,
    buttonText: "Continue",
    buttonType: "uniqDark",
    status: "progress",
  },
  {
    id: "2",
    tag: "🏛️ Ancient Wonders",
    location: "Cenote Dos Ojos ",
    image: cardImage2,
    title: "Capitals",
    text: `Colonial city with colorful buildings, underground tunnels, and rich silver...`,
    distance: "220 km",
    difficulty: "Medium",
    visitors: "1,567",
    reward: "+200 XP",
    progress: 100,
    buttonText: "Share Photos",
    buttonType: "uniq",
    status: "completed",
  },
];
export const challengeCards2 = [
  {
    id: "1",
    tag: "🏛️ Ancient Wonders",
    location: "Cenote Dos Ojos ",
    image: cardImage2,
    title: "Capitals",
    text: `Colonial city with colorful buildings, underground tunnels, and rich silver...`,
    distance: "220 km",
    difficulty: "Medium",
    visitors: "1,567",
    reward: "+200 XP",
    progress: 100,
    buttonText: "Share Photos",
    buttonType: "uniq",
    status: "completed",
  },
];
export const feedPopList = [
  {
    id: "1",
    title: "Magical Towns Route",
    info: "32 participants",
    text: "Check out Town Row from the Home Community or share your own.",
  },
  {
    id: "2",
    title: "Cenotes Explorer",
    info: "184 participants",
    text: "The Cenotes hackathon is now live. Join your Challnege Workshop component to enter.",
  },
  {
    id: "3",
    title: "Beach Hopper",
    info: "39 posts",
    text: "Introducing Beach. Let we find you.",
  },
];
export const relatedChallengesList = [
  {
    id: "1",
    image: explore6,
    title: "Explore the Magical Towns Across Beautiful Mexico Today",
  },
  {
    id: "2",
    image: explore11,
    title: "Discover Capitals of Every State and Their Culture",
  },
  {
    id: "3",
    image: explore13,
    title: "Relax on Stunning Beaches With Sun Sand and Waves",
  },
  {
    id: "4",
    image: explore18,
    title: "Uncover Ancient Archaeological Sites Filled With History",
  },
  {
    id: "5",
    image: explore2,
    title: "Experience Water Destinations Like Lakes Rivers and Lagoons",
  },
  {
    id: "6",
    image: explore3,
    title: "Journey Through Nature Destinations Forests Jungles and Deserts",
  },
  {
    id: "7",
    image: explore4,
    title: "Admire Icons of Mexico Monuments Bridges and Statues",
  },
  {
    id: "8",
    image: explore5,
    title: "Find Hidden Jewels and Secret Towns Beyond the Map",
  },
];
// app page end
