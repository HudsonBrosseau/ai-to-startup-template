// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description) or ask Copilot to add new ones everywhere they're needed.
// ============================================================

const STARTUP = {
  name: "NextPlay Sports",
  tagline: "Connecting businesses with youth athletes and teams.",
  pitch: "NextPlay Sports helps local businesses sponsor youth sports and helps players and teams find the support they need to compete, grow, and stay active."
};

const LISTINGS = [
  { id: 1, name: "Community Basketball Tournament", category: "Sports Team", description: "A youth basketball team seeking sponsors for uniforms, venue costs, and player awards." },
  { id: 2, name: "Rising Soccer Academy", category: "Sports Team", description: "A youth soccer team helping promising players cover registration fees and training expenses." },
  { id: 3, name: "All-Star Baseball League", category: "Business Opportunity", description: "A community baseball league offering local businesses season-long brand visibility." },
  { id: 4, name: "Girls on the Field", category: "Sports Team", description: "A youth softball team looking for partners to fund travel, equipment, and tournament entry." },
  { id: 5, name: "Local Hockey Gear Partners", category: "Business Opportunity", description: "Hockey businesses can sponsor athlete gear packages and earn exposure at local training events." },
  { id: 6, name: "Youth Track Challenge", category: "Sports Team", description: "A seasonal youth track event looking for local businesses to help support races and celebrate young athletes." },
  { id: 7, name: "Harbourview Family Market", category: "Sponsorship Opportunity", description: "A family-owned grocery store supporting active kids and community sports.", sponsorshipAmount: 750, location: "Antigonish", sports: ["Soccer", "Basketball"] },
  { id: 8, name: "North Shore Auto & Tire", category: "Sponsorship Opportunity", description: "A local auto shop looking to support teams that bring families together.", sponsorshipAmount: 1500, location: "New Glasgow", sports: ["Hockey", "Baseball"] },
  { id: 9, name: "Cedar & Coast Cafe", category: "Sponsorship Opportunity", description: "A neighbourhood cafe offering sponsorship support for youth teams and tournaments.", sponsorshipAmount: 500, location: "Antigonish", sports: ["Basketball", "Track & Field"] },
  { id: 10, name: "Highland Community Credit Union", category: "Sponsorship Opportunity", description: "A fictional community credit union investing in youth development through sport.", sponsorshipAmount: 2500, location: "Port Hawkesbury", sports: ["Soccer", "Hockey", "Softball"] },
  { id: 11, name: "Pine & Paddle Outfitters", category: "Sponsorship Opportunity", description: "An outdoor shop helping young athletes get the equipment and support they need.", sponsorshipAmount: 1000, location: "Guysborough", sports: ["Baseball", "Softball"] },
  { id: 12, name: "Antigonish Print Works", category: "Sponsorship Opportunity", description: "A local print studio ready to support team uniforms, banners, and tournament materials.", sponsorshipAmount: 600, location: "Antigonish", sports: ["Hockey", "Soccer"] },
  { id: 13, name: "Maritime Fresh Foods", category: "Sponsorship Opportunity", description: "A regional food shop interested in backing teams and healthy community events.", sponsorshipAmount: 2000, location: "New Glasgow", sports: ["Track & Field", "Basketball"] },
  { id: 14, name: "Seaside Hardware Co.", category: "Sponsorship Opportunity", description: "A family-run hardware store looking to support local youth sports programs.", sponsorshipAmount: 1250, location: "Port Hawkesbury", sports: ["Softball", "Soccer"] }
];
