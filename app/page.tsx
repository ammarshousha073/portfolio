import { Auth } from "@/components/Auth";
import { Club } from "@/components/Club";
import { Contact } from "@/components/Contact";
import { Desk } from "@/components/Desk";
import { Experience } from "@/components/Experience";
import { Nav } from "@/components/Nav";
import { Orbit } from "@/components/Orbit";
import { Saraha } from "@/components/Saraha";
import { Smooth } from "@/components/Smooth";
import { Stack } from "@/components/Stack";
import { StoreX } from "@/components/StoreX";
import { Travel } from "@/components/Travel";

export default function Home() {
  return (
    <>
      <a className="skip" href="#orbit">Skip to the work</a>
      <Nav />
      <main><Desk /><Orbit /><Saraha /><StoreX /><Travel /><Club /><Auth /><Stack /><Experience /></main>
      <Contact />
      <Smooth />
    </>
  );
}
