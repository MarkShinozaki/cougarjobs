/**
 * SAMPLE DATA — every person, post, and source below is a fictional placeholder
 * used to preview the feed. None of these people are real, and no link points
 * to a real profile or article ("#" everywhere). Replace with reviewed content
 * from the stories pipeline before launch.
 */

export type FeedTab = "coug-stories" | "wsu-news" | "community";

export type SourceLink = { label: string; href: string };

export type SamplePerson = {
  name: string;
  /** One line under the name, e.g. "Software Engineer · '22". */
  headline: string;
  campus: string;
  /** Placeholder until real, claimed profiles exist. */
  profileHref: string;
};

type Engagement = { likes: number; comments: number };

export type CougStory = Engagement & {
  id: string;
  kind: "coug-story";
  topic: "Career" | "Athletics" | "Research" | "Service";
  person: SamplePerson;
  headline: string;
  summary: string;
  sources: SourceLink[];
  /** Static label so server and client render the same text. */
  time: string;
  readMinutes: number;
};

export type NewsStory = Engagement & {
  id: string;
  kind: "news";
  topic: "Campus" | "Athletics" | "Research";
  headline: string;
  summary: string;
  sources: SourceLink[];
  time: string;
  readMinutes: number;
};

export type CommunityPost = Engagement & {
  id: string;
  kind: "post";
  topic: "Hired" | "Certifications" | "Tips" | "General";
  author: SamplePerson;
  body: string;
  time: string;
};

export type FeedItem = CougStory | NewsStory | CommunityPost;

export const feedTabs: { id: FeedTab; label: string; description: string; filters: string[] }[] = [
  {
    id: "coug-stories",
    label: "Coug Stories",
    description: "Cougs doing something worth sharing, researched with AI and reviewed by us.",
    filters: ["All", "Career", "Athletics", "Research", "Service"],
  },
  {
    id: "wsu-news",
    label: "WSU News",
    description: "Journal-style roundups on campus life, research, and Cougar sports.",
    filters: ["All", "Campus", "Athletics", "Research"],
  },
  {
    id: "community",
    label: "Community",
    description: "Wins, certifications, and tips posted by Cougs.",
    filters: ["All", "Hired", "Certifications", "Tips", "General"],
  },
];

const sampleSource = (label: string): SourceLink => ({ label, href: "#" });

export const cougStories: CougStory[] = [
  {
    id: "cs-1",
    kind: "coug-story",
    topic: "Career",
    person: {
      name: "Maya Okafor",
      headline: "Product Designer · Class of '21",
      campus: "Pullman",
      profileHref: "#",
    },
    headline: "From the design studio to shipping an app used by thousands of Seattle commuters",
    summary:
      "Maya started sketching transit maps in a sophomore studio class. Three years later she led the redesign of a regional trip-planning app, cutting the steps to buy a fare from six to two.",
    sources: [sampleSource("Company blog"), sampleSource("Portfolio")],
    time: "2h",
    readMinutes: 3,
    likes: 248,
    comments: 31,
  },
  {
    id: "cs-2",
    kind: "coug-story",
    topic: "Research",
    person: {
      name: "Daniel Whitfield",
      headline: "PhD Candidate, Soil Science",
      campus: "Pullman",
      profileHref: "#",
    },
    headline: "A grad student's low-cost moisture sensor is helping Palouse farmers save water",
    summary:
      "Built from parts that cost under $20, Daniel's sensor network reports field moisture every hour. A pilot with four family farms used about 18% less water in a dry summer.",
    sources: [sampleSource("Research summary")],
    time: "5h",
    readMinutes: 4,
    likes: 512,
    comments: 47,
  },
  {
    id: "cs-3",
    kind: "coug-story",
    topic: "Athletics",
    person: {
      name: "Sofia Marquez",
      headline: "Distance runner · Kinesiology",
      campus: "Pullman",
      profileHref: "#",
    },
    headline: "Training at 5 a.m., studying at night: a walk-on's path to team captain",
    summary:
      "Sofia joined the team as a walk-on with no scholarship. She balanced early practices with a full course load and was voted captain by her teammates in her senior year.",
    sources: [sampleSource("Team feature"), sampleSource("Interview")],
    time: "1d",
    readMinutes: 3,
    likes: 731,
    comments: 64,
  },
  {
    id: "cs-4",
    kind: "coug-story",
    topic: "Service",
    person: {
      name: "Ethan Nakamura",
      headline: "Nursing student",
      campus: "Spokane",
      profileHref: "#",
    },
    headline: "A nursing student started a free blood-pressure clinic at a Spokane food bank",
    summary:
      "What began as one table on Saturday mornings now has a rotating crew of twelve student volunteers and has screened more than 400 visitors.",
    sources: [sampleSource("Local news")],
    time: "2d",
    readMinutes: 2,
    likes: 389,
    comments: 22,
  },
  {
    id: "cs-5",
    kind: "coug-story",
    topic: "Career",
    person: {
      name: "Aisha Rahman",
      headline: "Data Analyst · Class of '23",
      campus: "Vancouver",
      profileHref: "#",
    },
    headline: "How a class project turned into a full-time analytics offer",
    summary:
      "Aisha's capstone dashboard for a Vancouver nonprofit got noticed by a volunteer who worked in analytics. Six months of coffee chats later, she had a referral and an offer.",
    sources: [sampleSource("LinkedIn post")],
    time: "3d",
    readMinutes: 3,
    likes: 194,
    comments: 18,
  },
];

export const newsStories: NewsStory[] = [
  {
    id: "ns-1",
    kind: "news",
    topic: "Campus",
    headline: "Spring career fair adds a dedicated day for internships in the Pacific Northwest",
    summary:
      "Employers from Seattle, Portland, and Boise will hold interview blocks on day two. Bring a printed resume and register early for the resume review line.",
    sources: [sampleSource("Campus announcement")],
    time: "3h",
    readMinutes: 2,
    likes: 156,
    comments: 12,
  },
  {
    id: "ns-2",
    kind: "news",
    topic: "Athletics",
    headline: "Weekend recap: a comeback win and a record crowd in Pullman",
    summary:
      "A fourth-quarter rally sealed the win in front of a packed stadium. Here's what it means for the rest of the season and where to watch next week.",
    sources: [sampleSource("Game recap"), sampleSource("Box score")],
    time: "8h",
    readMinutes: 3,
    likes: 1204,
    comments: 158,
  },
  {
    id: "ns-3",
    kind: "news",
    topic: "Research",
    headline: "New wheat varieties aim to hold up better in hotter, drier summers",
    summary:
      "Plant scientists shared early results from multi-year field trials. Growers could see seed for the first varieties within a few seasons.",
    sources: [sampleSource("Research news")],
    time: "1d",
    readMinutes: 4,
    likes: 342,
    comments: 27,
  },
  {
    id: "ns-4",
    kind: "news",
    topic: "Campus",
    headline: "Five free resources most students never use (and should)",
    summary:
      "Resume reviews, mock interviews, a professional headshot day, and two more services that can make a real difference in your job search.",
    sources: [sampleSource("Student services")],
    time: "2d",
    readMinutes: 3,
    likes: 877,
    comments: 41,
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: "cp-1",
    kind: "post",
    topic: "Hired",
    author: {
      name: "Jordan Reyes",
      headline: "Software Engineer · Class of '24",
      campus: "Everett",
      profileHref: "#",
    },
    body:
      "Signed my first full-time offer this week! 🎉 Huge thanks to the Cougs who did mock interviews with me. My advice: practice explaining your projects out loud, not just coding them.",
    time: "1h",
    likes: 326,
    comments: 54,
  },
  {
    id: "cp-2",
    kind: "post",
    topic: "Certifications",
    author: {
      name: "Hannah Lindqvist",
      headline: "Cloud Support Associate",
      campus: "Tri-Cities",
      profileHref: "#",
    },
    body:
      "Passed my cloud practitioner exam on the first try. I studied 45 minutes a day for five weeks with free practice tests. Happy to share my study plan with anyone who wants it.",
    time: "4h",
    likes: 142,
    comments: 23,
  },
  {
    id: "cp-3",
    kind: "post",
    topic: "Tips",
    author: {
      name: "Marcus Bell",
      headline: "Recruiter · Class of '15",
      campus: "Pullman",
      profileHref: "#",
    },
    body:
      "Recruiter tip: put the city and state on your resume, even for remote roles. Many systems filter by location first, and a missing city can drop you from the search.",
    time: "6h",
    likes: 611,
    comments: 72,
  },
  {
    id: "cp-4",
    kind: "post",
    topic: "General",
    author: {
      name: "Grace Liu",
      headline: "Mechanical Engineering student",
      campus: "Pullman",
      profileHref: "#",
    },
    body:
      "Anyone else heading to Seattle for a summer internship? Starting a group for Cougs to find roommates and weekend hikes. Comment and I'll add you.",
    time: "1d",
    likes: 88,
    comments: 39,
  },
  {
    id: "cp-5",
    kind: "post",
    topic: "Hired",
    author: {
      name: "Tomás Herrera",
      headline: "Civil Engineer EIT · Class of '22",
      campus: "Vancouver",
      profileHref: "#",
    },
    body:
      "Two years in and I just got promoted to project engineer. The best decision I made was asking for a mentor in my first month. Ask early. People want to help.",
    time: "2d",
    likes: 274,
    comments: 31,
  },
];

/** Sample trending topics. `query` is what clicking the topic searches for. */
export const trendingTopics: { tag: string; label: string; posts: string; query: string }[] = [
  { tag: "CareerFair", label: "Campus · Trending", posts: "1,204 posts", query: "career fair" },
  { tag: "FirstOffer", label: "Hired · Trending", posts: "862 posts", query: "offer" },
  { tag: "GoCougs", label: "Athletics · Trending", posts: "5,310 posts", query: "athletics" },
  { tag: "SeattleInterns", label: "Community · Trending", posts: "418 posts", query: "seattle" },
  { tag: "CloudCerts", label: "Certifications · Trending", posts: "297 posts", query: "cloud" },
];

export const allFeedItems: FeedItem[] = [...cougStories, ...newsStories, ...communityPosts];

export function itemsForTab(tab: FeedTab): FeedItem[] {
  if (tab === "coug-stories") return cougStories;
  if (tab === "wsu-news") return newsStories;
  return communityPosts;
}

/** Plain text used by search; keeps matching simple and predictable. */
export function searchText(item: FeedItem) {
  if (item.kind === "post") {
    return [item.author.name, item.author.headline, item.body, item.topic].join(" ");
  }
  if (item.kind === "coug-story") {
    return [item.person.name, item.person.headline, item.headline, item.summary, item.topic].join(" ");
  }
  return [item.headline, item.summary, item.topic].join(" ");
}
