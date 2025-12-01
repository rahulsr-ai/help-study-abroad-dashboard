// app/page.js - ROOT LEVEL (app/ ke directly andar)

import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/login");
}
