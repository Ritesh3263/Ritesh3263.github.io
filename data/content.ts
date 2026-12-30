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
  image: string;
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
export const services = [
  [
    "Frontend development",
    "I turn a Figma prototype or a product brief into responsive React and Angular interfaces. For growing products, I build reusable components so the next feature fits the existing UI.",
    "Green Bus",
    "green-bus",
  ],
  [
    "Shopify & e-commerce",
    "I set up Shopify stores, customize Liquid themes and organize product pages, collections, payments and shipping. I also work on Amazon listings and A+ Content.",
    "From ad to order",
    "from-ad-to-order",
  ],
  [
    "Performance marketing",
    "I plan Meta and Amazon campaigns, test creative and review the path from click to checkout. I use conversion and cost data to decide what to change next.",
    "From ad to order",
    "from-ad-to-order",
  ],
  [
    "AI-powered web apps",
    "I build conversational features around a specific task, such as collecting preferences and turning them into a travel plan. I connect the interface to a model through a server-side API.",
    "AI Travel Buddy",
    "ai-travel-buddy",
  ],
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
