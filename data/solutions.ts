// Service scopes, not claims about client results.
export type Solution = {
  key: string;
  name: string;
  title: string;
  scope: string;
  delivery: string[];
  skills: string;
  measure: string;
  additional?: string;
};

export const solutions: Solution[] = [
  {
    key: "web",
    name: "Websites & UI",
    title: "Give visitors a clear next step.",
    scope: "Project or sprint",
    delivery: [
      "Design a business website with service pages, FAQs and a clear way to call, book or enquire.",
      "Turn a Figma prototype into responsive screens for a dashboard, booking flow or customer portal.",
      "Rebuild slow pages with reusable components and work with product, backend and QA teams through testing and release.",
    ],
    skills:
      "Figma, wireframing, UI/UX, HTML5, CSS3, JavaScript, React, Tailwind CSS, AngularJS and GitHub.",
    additional: "I also work with Next.js, Bootstrap, SCSS, jQuery and Angular.",
    measure: "Compare mobile load times, task completion and successful form submissions.",
  },
  {
    key: "search",
    name: "SEO & local search",
    title: "Help nearby customers find you.",
    scope: "Initial review and updates",
    delivery: [
      "Research the services and locations people search for, then improve titles, internal links and mobile pages.",
      "Update Google Business Profile categories, hours, photos, service areas and contact details.",
      "Write direct answers to real questions about cost, timing and options so people can compare before they call.",
    ],
    skills:
      "Local SEO, keyword research, Google Business Profile, on-page SEO and answer engine optimization (AEO).",
    measure: "Track search visits, calls, direction requests and qualified enquiries by service.",
  },
  {
    key: "content",
    name: "Content & video",
    title: "Show your product in use.",
    scope: "Per shoot or monthly",
    delivery: [
      "Build a monthly social media calendar with topics, scripts, shot lists and a publishing schedule.",
      "Shoot product demos, service walkthroughs and team interviews. Plan the photography for listings and ads.",
      "Edit short videos with captions and test different openings for organic posts and paid campaigns.",
    ],
    skills:
      "Social media marketing, creative direction, product photography, scripting, filming, video editing and AI-assisted ad creative.",
    measure: "Compare watch time, clicks and enquiries across videos and creative variations.",
  },
  {
    key: "ads",
    name: "Ads & lead generation",
    title: "Turn ad clicks into useful enquiries.",
    scope: "Campaign setup and reporting",
    delivery: [
      "Match one offer to a Facebook or Instagram audience and test a few versions of the ad.",
      "Build a matching landing page, add qualifying questions and check conversion events with Meta Pixel.",
      "Connect spend to enquiries, bookings and orders. Review what changed before moving the budget.",
    ],
    skills:
      "Meta Ads, audience targeting, creative testing, lead funnels, landing pages, Meta Pixel and conversion tracking.",
    additional: "I’m also familiar with Google Ads.",
    measure:
      "Review click-through rate, cost per click, cost per qualified lead or sale and return on ad spend.",
  },
  {
    key: "chat",
    name: "Website AI chatbots",
    title: "Answer questions after hours.",
    scope: "Setup and support",
    delivery: [
      "Build a website assistant that answers questions about your products, services and policies using information you approve.",
      "Ask for the details your team needs to follow up, including the customer’s preferred contact method.",
      "Connect a model through a server-side API and test uncertain answers, missing information and requests for a person.",
    ],
    skills:
      "Conversational UI, AI-powered web apps, model API integration, FAQ design, lead qualification and handover to staff.",
    measure:
      "Check answer accuracy, unresolved questions and how often staff receive a complete enquiry.",
  },
  {
    key: "whatsapp",
    name: "WhatsApp automation",
    title: "Follow up on quotes and bookings.",
    scope: "Setup and support",
    delivery: [
      "Set up a WhatsApp chatbot to answer common questions and route quote requests to the right person.",
      "Send examples, booking links or reminders to customers who opt in to follow-up messages.",
      "Stop reminders after a booking, refusal or opt-out and pass complex requests to your team with context.",
    ],
    skills:
      "Conversation design, consent flows, enquiry routing, appointment reminders and quote follow-ups.",
    measure: "Track replies, booked visits, accepted quotes and requests to stop messages.",
  },
  {
    key: "shopify",
    name: "Shopify & conversion",
    title: "Make it easier to buy on mobile.",
    scope: "Store launch or page rebuild",
    delivery: [
      "Set up a Shopify store with collections, navigation, apps, payments and shipping. Run a test order and walk your team through updates.",
      "Customize Liquid templates for product photos, benefits, variants, sizing and campaign offers.",
      "Review the path from product page to checkout, identify where shoppers leave and test targeted changes.",
    ],
    skills:
      "Shopify, Liquid, merchandising, product page design, conversion rate optimization (CRO) and funnel analysis.",
    measure: "Compare product views, adds to cart, checkout starts and completed orders by device.",
  },
  {
    key: "amazon",
    name: "Amazon & retail",
    title: "Run listings, ads and stock together.",
    scope: "Product launch or monthly management",
    delivery: [
      "Research products, prices, competitors and keywords. Organize variations, listing copy, photos, A+ Content and Brand Registry support.",
      "Manage Amazon PPC campaigns, search terms, exclusions, bids and budgets against actual orders and margins.",
      "Plan promotions and inventory. Review FBA and seller-fulfilled orders, returns, listing compliance and account health.",
    ],
    skills:
      "Seller Central, catalog management, Amazon Ads, product research, pricing, fulfilment and sales reporting.",
    measure:
      "Review orders per visit, stockouts, returns and ad spend against attributed sales (ACOS) and total sales (TACOS).",
  },
];
