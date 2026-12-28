import type { Metadata } from "next";
import AuthorityLanding from "../components/AuthorityLanding";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CigaretteUnavailable from "../components/CigaretteUnavailable";
import NativeCigaretteLiveShelf from "../components/NativeCigaretteLiveShelf";
import { AUTHORITY_PAGES } from "../lib/authorityPages";
import { getCigaretteAccess } from "../lib/cigaretteFeed";
import { getWebMenuData } from "../lib/webMenu";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Native Cigarettes | O'Connor Dr, East York | Gas City Cannabis" },
  description: AUTHORITY_PAGES.cigarettes.summary,
  alternates: { canonical: "/native-cigarettes-oconnor-east-york" },
};

export default async function Page() {
    if ((await getCigaretteAccess()) === "unavailable") {
    return (
      <main>
        <Navbar />
        <div style={{ paddingTop: 120 }}>
          <CigaretteUnavailable />
        </div>
        <Footer />
      </main>
    );
  }
  const { items: menuItems } = await getWebMenuData();
  const cigaretteItems = menuItems.filter((item) => item.category.toUpperCase() === "CIGARETTES");
  return (
    <AuthorityLanding
      page={AUTHORITY_PAGES.cigarettes}
      extra={<NativeCigaretteLiveShelf items={cigaretteItems} />}
    />
  );
}
