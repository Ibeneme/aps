import { notFound } from "next/navigation";

/** Any unknown localized URL renders the localized 404 (inside the [lang] layout). */
export default function CatchAll() {
  notFound();
}
