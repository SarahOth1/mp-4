
import getCategories from "@/lib/getCategories"
import {FormatType} from "@/types/FormatType"
import {CategoryType} from "@/types/CategoryType"
import Link from "next/link";
export default async function Home() {
   return (
       <>
           <h1 className="mx-auto m-20 border-2 p-20 bg-blue-50 w-1/2 text-xl font-serif text-fuchsia-950 rounded shadow-xl">
               Eventbrite is an online platform that allows people to create, share, and attend events
                of all kinds, from local workshops and concerts to large conferences and festivals.
               It provides easy to use tools for event organizers to manage ticket sales, registrations,
               and promotions, while giving attendees a simple way to discover and sign up for experiences
               that match their interests. With its global reach and data driven insights, Eventbrite is one of the
               most popular event management platforms in the world.</h1>
       </>
   )
}
