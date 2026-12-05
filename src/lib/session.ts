export const SESSION_STORAGE_KEY = "cougarjobs.session";

export const CAMPUSES = [
  "Pullman",
  "Spokane",
  "Tri-Cities",
  "Vancouver",
  "Everett",
  "Global Campus",
] as const;

export const AFFILIATIONS = ["Current student", "Alumni", "Professor", "Staff"] as const;

export type Campus = (typeof CAMPUSES)[number];
export type Affiliation = (typeof AFFILIATIONS)[number];

/**
 * A provisional sign-in. `accountId` stays null until a reviewer merges this
 * sign-in onto a claimed profile. Continue does not check the password.
 * The app stays on onboarding until `onboarded` is true.
 */
export type Session = {
  id: string;
  intent: "sign-in" | "sign-up";
  method: "continue";
  displayName: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  image: string | null;
  campus: Campus | null;
  affiliation: Affiliation | null;
  onboarded: boolean;
  accountId: null;
  createdAt: string;
};

export type OnboardingProfile = {
  firstName: string;
  lastName: string;
  username: string;
  image: string | null;
  campus: Campus;
  affiliation: Affiliation;
};

export type ContinueInput = {
  intent: Session["intent"];
  name: string;
  email: string;
};

export function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Session>;
    if (!parsed || typeof parsed.displayName !== "string" || parsed.method !== "continue") {
      return null;
    }
    const campus = CAMPUSES.find((item) => item === parsed.campus) ?? null;
    const affiliation = AFFILIATIONS.find((item) => item === parsed.affiliation) ?? null;
    return {
      id: parsed.id ?? crypto.randomUUID(),
      intent: parsed.intent === "sign-up" ? "sign-up" : "sign-in",
      method: "continue",
      displayName: parsed.displayName,
      email: parsed.email ?? "",
      firstName: parsed.firstName ?? "",
      lastName: parsed.lastName ?? "",
      username: parsed.username ?? "",
      image: parsed.image ?? null,
      campus,
      affiliation,
      onboarded: parsed.onboarded === true && campus !== null && affiliation !== null,
      accountId: null,
      createdAt: parsed.createdAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function writeSession(session: Session) {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

export function createContinuedSession(input: ContinueInput): Session {
  const email = input.email.trim();
  const name = input.name.trim();
  const fromEmail = email.includes("@") ? email.split("@")[0] : email;
  const displayName = name || fromEmail || "Guest";
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean);
  return {
    id: crypto.randomUUID(),
    intent: input.intent,
    method: "continue",
    displayName,
    email,
    firstName: firstName ?? "",
    lastName: rest.join(" "),
    username: "",
    image: null,
    campus: null,
    affiliation: null,
    onboarded: false,
    accountId: null,
    createdAt: new Date().toISOString(),
  };
}

export function applyOnboarding(session: Session, profile: OnboardingProfile): Session {
  const firstName = profile.firstName.trim();
  const lastName = profile.lastName.trim();
  return {
    ...session,
    firstName,
    lastName,
    displayName: `${firstName} ${lastName}`.trim(),
    username: normalizeUsername(profile.username),
    image: profile.image,
    campus: profile.campus,
    affiliation: profile.affiliation,
    onboarded: true,
  };
}

export function normalizeUsername(value: string) {
  return value.trim().toLowerCase().replace(/^@/, "");
}

export function usernameError(value: string) {
  const username = normalizeUsername(value);
  if (!username) return "Choose a username.";
  if (username.length < 3) return "Use at least 3 characters.";
  if (username.length > 20) return "Use 20 characters or fewer.";
  if (!/^[a-z0-9_]+$/.test(username)) return "Use letters, numbers, and underscores only.";
  return null;
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
