import Desktop from "@/components/Desktop";
import { profile } from "@/data/content";
import { getResolvedDocs } from "@/lib/docs";

export default function Home() {
  const docs = getResolvedDocs();
  return (
    <main className="relative h-dvh overflow-hidden">
      <h1 className="sr-only">Gabriella’s Desktop: the portfolio of {profile.name}</h1>
      <p className="sr-only">{profile.headline}. {profile.intro.join(" ")}</p>
      <Desktop docs={docs} />
    </main>
  );
}
