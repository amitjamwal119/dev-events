import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { Event, IEvent } from "@/database";
import connectToDatabase from "@/lib/mongodb";
import { cacheLife } from "next/cache";
import { Suspense } from "react";

// const events = [
//   { image: "/images/event1.png", title: "Event 1", slug: "event 1", location: "location 1", date: "Date-1", time: "Time 1" },
//   { image: "/images/event2.png", title: "Event 2", slug: "event 2", location: "location 2", date: "Date-2", time: "Time 2" },
// ];

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

async function EventsList() {
  await connectToDatabase();
  const events = (await Event.find().sort({ createdAt: -1 }).lean()) as IEvent[];
  return (
    // render your EventCard list here
    <div className="mt-20 space-y-7">
      <h3>Featured Events</h3>

      <ul className="events list-none">
        {events &&
          events.length > 0 &&
          events.map((event: IEvent) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
      </ul>
    </div>
  );
}

const Home = async () => {
  
  'use cache';
  cacheLife('hours')

  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can&apos;t Miss{" "}
      </h1>
      <p className="text-center mt-5">
        Hackathons , Meetups, Conferences, All in One Place
      </p>

      <ExploreBtn />
      <Suspense fallback={<p>Loading events...</p>}>
        <EventsList />
      </Suspense>

      {/* <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events list-none">
          {events && events.map((event: IEvent) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div> */}
    </section>
  );
};

export default Home;
