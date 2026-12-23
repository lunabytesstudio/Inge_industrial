
const KEY = "inge_industrial_demo_user";

export type DemoUser = {
  username: string;
  name: string | null;
  identifier: string | null;
  email: string | null;
};

export function saveDemoUser(username: string): void {
  sessionStorage.setItem(KEY, username);
}

export function getDemoUser(): DemoUser | null {
  const username = sessionStorage.getItem(KEY);
  if (!username) return null;
  return { username, name: null, identifier: null, email: null };
}

export function clearDemoUser(): void {
  sessionStorage.removeItem(KEY);
}
