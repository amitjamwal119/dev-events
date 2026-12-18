export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Conf 2027",
    image: "/images/event1.png",
    slug: "react-conf-2027",
    location: "Henderson, NV, USA",
    date: "May 15–16, 2027",
    time: "9:00 AM – 6:00 PM PDT",
  },
  {
    title: "Next.js Conf",
    image: "/images/event2.png",
    slug: "nextjs-conf",
    location: "San Francisco, CA & Online",
    date: "October 22, 2027",
    time: "10:00 AM – 5:00 PM PDT",
  },
  {
    title: "ETHGlobal London Hackathon",
    image: "/images/event3.png",
    slug: "ethglobal-london",
    location: "London, UK",
    date: "March 14–16, 2027",
    time: "48-Hour Hackathon",
  },
  {
    title: "KubeCon + CloudNativeCon Europe",
    image: "/images/event4.png",
    slug: "kubecon-europe",
    location: "Amsterdam, Netherlands",
    date: "April 1–4, 2027",
    time: "8:30 AM – 6:00 PM CEST",
  },
  {
    title: "GitHub Universe",
    image: "/images/event5.png",
    slug: "github-universe",
    location: "San Francisco, CA, USA",
    date: "November 9–10, 2027",
    time: "9:00 AM – 5:30 PM PST",
  },
  {
    title: "JSConf & TypeScript Meetup",
    image: "/images/event6.png",
    slug: "jsconf-typescript-meetup",
    location: "Berlin, Germany",
    date: "June 20, 2027",
    time: "6:00 PM – 9:30 PM CEST",
  },
];
