import { redirect } from "next/navigation";
export const instant = false;
// The app lives under /agents. Not signed in? The dashboard layout sends you to /login.
export default function Home() {
  redirect("/agents");
}