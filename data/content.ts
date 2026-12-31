export const person = {
  name: "Ritesh Kubde",
  email: "ritesh.kubde.ui@gmail.com",
  city: "Nagpur, India",
  github: "https://github.com/Ritesh3263",
  linkedin: "https://www.linkedin.com/in/ritesh-kubde-762730173/",
  resume: "/Ritesh-Kubde-Resume.pdf",
};
export const origin = (
  process.env.SITE_URL || "https://ritesh-portfolio-web-developer.netlify.app"
).replace(/\/$/, "");
export const title = "Ritesh Kubde — Web Developer & Digital Marketer";
export const description =
  "Nagpur-based web developer and digital marketer. Explore my React and Angular projects, Shopify store experience, and work with Meta and Amazon Ads.";
export const navigation = [
  ["Work", "work"],
  ["Expertise", "services"],
  ["Experience", "experience"],
  ["Let’s talk", "contact"],
];
export type Project = {
  slug: string;
  title: string;
  type: string;
  tags: string[];
  tagsLabel?: string;
  image: string;
  imageSize?: readonly [width: number, height: number];
  alt: string;
  summary: string;
  role: string;
  scope: string;
  challenge: string;
  decisions: [string, string][];
  result: string;
  demo?: string;
  repo?: string;
};
export const projects: Project[] = [
  {
    slug: "from-ad-to-order",
    title: "From ad to order",
    type: "My own D2C brand",
    tags: ["Shopify", "Amazon", "Meta Ads"],
    image: "parcel",
    alt: "Illustration of a packed order with a shipping label",
    summary:
      "I launched a direct-to-consumer brand and managed both sides of a sale, from the ad someone sees to the page where they place an order.",
    role: "Founder & store manager",
    scope: "Storefront, acquisition and operations",
    challenge:
      "A shopper arriving from a social ad needs context. Someone comparing listings on Amazon may already know what they want. I had to present the same products in ways that made sense on each channel.",
    decisions: [
      [
        "Build the storefront",
        "I customized Shopify templates with Liquid, organized collections and product pages, then configured payment and shipping options. I could adjust page content as I tested new campaign ideas.",
      ],
      [
        "Give each channel its own creative",
        "I directed product photography and adapted it for landing pages, Meta ads and Amazon A+ Content. On Amazon I also managed keyword research, listing variations and Brand Registry work.",
      ],
      [
        "Follow the sale",
        "I used Meta Pixel and campaign reports to review clicks, conversion rates and cost per acquisition. For Amazon PPC, search terms and advertising cost of sales informed my keyword and bid changes.",
      ],
    ],
    result:
      "I brought a Shopify store and an Amazon catalog to market and ran the campaigns that supported them. Managing inventory, fulfillment and returns gave me a practical reason to keep the promises in an ad consistent with the product page.",
  },
  {
    slug: "chatdeck",
    title: "ChatDeck",
    type: "Real estate chatbot prototype",
    tags: ["Conversational UI", "Lead qualification", "Real estate"],
    tagsLabel: "Focus",
    image: "chatdeck",
    imageSize: [1104, 648],
    alt: "ChatDeck demo showing a property conversation beside the completed enquiry summary for an agent",
    summary:
      "A guided chatbot prototype for property websites. It answers a sample listing question and turns the buyer’s preferences into an enquiry an agent can use.",
    role: "Web developer",
    scope: "Listing widget, guided conversation and agent handoff",
    challenge:
      "When a buyer asks about a home, the agent also needs to know the buyer’s budget, timing and preferred viewing slot. ChatDeck explores how to collect those details while the buyer is still on the listing page.",
    decisions: [
      [
        "Start with the property the buyer is viewing",
        "The listing mockup puts the chat next to the property details. The guided demo starts with a question about 2 BHK availability at Juniper Court, a sample listing in Wakad, Pune.",
      ],
      [
        "Capture the details as the conversation unfolds",
        "The buyer picks a budget and move-in timeline, then chooses a preferred viewing slot. A side-by-side summary fills in with each reply, so visitors can see what an agent would receive.",
      ],
    ],
    result:
      "The public demo completes a simulated enquiry in the browser using preset replies. It shows the handoff with four fields: listing, budget, move-in timeline and preferred viewing.",
    demo: "https://chatdeck-ai-chatbot-for-real-estate.vercel.app/",
  },
  {
    slug: "real-estate-app",
    title: "Sacchidanand Realities",
    type: "Nagpur property website",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    image: "real-estate-app",
    imageSize: [1272, 764],
    alt: "Sacchidanand Realities homepage with a Nagpur property search by locality, property type and maximum budget",
    summary:
      "A property discovery website for Nagpur. It brings locality search, listing details and the site-visit enquiry form into one browsing flow.",
    role: "Frontend developer",
    scope: "Property search, listing details and site-visit enquiry",
    challenge:
      "A buyer needs to narrow down properties by area, type and budget before deciding which one to visit. The site also needs to show which listing details are still pending so buyers can set realistic expectations.",
    decisions: [
      [
        "Let buyers start with what they know",
        "The search form puts locality, property type and maximum budget together. Buyers can also browse by area or switch among flats, plots and commercial spaces in the listings section.",
      ],
      [
        "Keep comparison details easy to find",
        "The cards use consistent fields for configuration, area, price and possession. A details dialog keeps buyers on the listings page and shows which information is still pending.",
      ],
      [
        "Make the next step clear",
        "The site-visit form gives buyers a place to specify their preferred locality and budget. The demo clearly marks online enquiries as pending setup.",
      ],
    ],
    result:
      "The public demo shows property discovery with placeholder listings. Visitors can filter the cards and open project details. Live inventory and online enquiry submission are pending.",
    demo: "https://ritesh3263.github.io/Real-Estate-App/",
    repo: person.github + "/Real-Estate-App",
  },
  {
    slug: "green-bus",
    title: "Green Bus",
    type: "Intercity bus booking",
    tags: ["Angular", "Tailwind CSS", "Auth0"],
    image: "bus",
    alt: "Green Bus route search, date selector and popular routes",
    summary:
      "I built the Angular screens that take a traveler from choosing a route to selecting a seat and reviewing the booking.",
    role: "Frontend developer",
    scope: "Search, booking and confirmation",
    challenge:
      "A traveler starts with a route and date, then needs to make a different set of decisions about the bus and seat. Putting every choice on one screen would make the first step harder.",
    decisions: [
      [
        "Start with three inputs",
        "I kept the initial search focused on origin, destination and date. Popular route cards give a traveler another way to explore common trips.",
      ],
      [
        "Separate the booking steps",
        "I split search, booking and confirmation into Angular views, with a separate loading component for transitions. I used Tailwind to keep fields and controls consistent across screens.",
      ],
    ],
    result:
      "The project demonstrates the interface for a multi-step booking journey. It is a portfolio demo. The sample fares and offers are illustrative.",
    demo: "https://green-bus-ritesh3263.vercel.app/",
    repo: person.github + "/Green-Bus---Easy-Fast-and-Eco-Friendly-Travel",
  },
  {
    slug: "ai-travel-buddy",
    title: "AI Travel Buddy",
    type: "Conversational trip planner",
    tags: ["Next.js", "TypeScript", "Gemini"],
    image: "travel",
    alt: "AI Travel Buddy conversation window with a trip prompt field",
    summary:
      "I connected a Next.js chat interface to Gemini so travelers can describe a trip in plain language and ask follow-up questions.",
    role: "Web developer",
    scope: "Chat interface and AI integration",
    challenge:
      "Travel plans rarely start with an exact itinerary. People often know their budget or interests before they know where to go. I wanted them to be able to start with whatever they knew.",
    decisions: [
      [
        "Make the first step obvious",
        "I gave the empty conversation a short explanation and a single prompt field. The chat format lets someone introduce a new constraint or ask for alternatives.",
      ],
      [
        "Connect the interface to Gemini",
        "I used a Next.js server route with the AI SDK to handle model requests and stream text back to the interface. This keeps the model integration separate from the conversation UI.",
      ],
    ],
    result:
      "The demo shows how a natural-language request can become a starting point for an itinerary. Travelers still need to confirm prices, schedules and availability with providers.",
    demo: "https://ai-travel-buddy.vercel.app/",
    repo: person.github + "/AI-Travel-Buddy",
  },
  {
    slug: "sneak-hype",
    title: "Sneak Hype",
    type: "Footwear storefront",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    image: "shoes",
    alt: "Sneak Hype product catalog with categories, shoe photos, prices and cart controls",
    summary:
      "I built a React storefront where shoppers can filter shoes by activity and add a pair to their cart from the catalog.",
    role: "Frontend developer",
    scope: "Category filters, product cards and cart",
    challenge:
      "Shoppers comparing several pairs need to see the same details in the same order. The catalog also has to work for someone who already knows the kind of shoe they want.",
    decisions: [
      [
        "Organize by activity",
        "I placed running, football, casual and formal filters above the grid. An All option restores the full selection.",
      ],
      [
        "Keep comparison simple",
        "I used a consistent React card layout for imagery, name, brand, stock, rating and price. A cart action on each card keeps the selection step close to the product.",
      ],
    ],
    result:
      "The storefront demonstrates catalog filtering and cart interactions with sample products. It is a personal development project.",
    demo: "https://ritesh3263.github.io/sneak-hype/",
    repo: person.github + "/sneak-hype",
  },
];
export const experience = [
  [
    "Independent venture",
    "Founder & e-commerce brand manager",
    "Current",
    "Built and operated a D2C brand across Shopify and Amazon, including product photography, ad campaigns and fulfillment.",
  ],
  [
    "Sreeb Technologies",
    "UI web developer",
    "2023 – 2024",
    "Shipped 15+ features in two-week sprints and led UI development for three product modules with design, QA and backend teams.",
  ],
  [
    "ASZ Technologies",
    "Frontend web developer",
    "2022 – 2023",
    "Rebuilt 8+ pages and components, cutting load time by 30%. A shared component library reduced duplicate CSS by 20%.",
  ],
  [
    "Everex Infotech",
    "UI developer",
    "2021 – 2022",
    "Worked with two product managers to scope features and turn interface designs into AngularJS screens.",
  ],
  [
    "Sacchidanand U Tech",
    "HTML developer",
    "2020 – 2021",
    "Prototyped layouts in Figma and rebuilt web application screens with HTML, Tailwind CSS and JavaScript.",
  ],
];
