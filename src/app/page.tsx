import { Film } from "@/components/sections/film";
import { FinalCall } from "@/components/sections/final-call";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { Investment } from "@/components/sections/investment";
import { Journey } from "@/components/sections/journey";
import { Opportunity } from "@/components/sections/opportunity";
import { Solution } from "@/components/sections/solution";
import { Traction } from "@/components/sections/traction";
import { Verification } from "@/components/sections/verification";
import { getSiteUrl } from "@/lib/site-url";
import { demoArtisan } from "@/lib/verification";

export default function Home() {
  const verifyUrl = `${getSiteUrl()}/verify/${demoArtisan.id}`;

  return (
    <>
      <Header home />
      <main id="main">
        <Hero verifyUrl={verifyUrl} />
        <Opportunity />
        <Solution />
        <Film />
        <Verification verifyUrl={verifyUrl} />
        <Journey verifyUrl={verifyUrl} />
        <Traction />
        <Impact />
        <Investment />
        <FinalCall />
      </main>
      <Footer home />
    </>
  );
}
