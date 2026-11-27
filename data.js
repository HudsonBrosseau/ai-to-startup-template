// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Every business, team, location, offer, and
// other listing detail below is invented for this prototype. Do not
// add real organizations or real-world sponsorship information.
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
  { id: 1, name: "Moonfern Meteor Basketball Club", category: "Sports Team", description: "A made-up youth basketball club seeking support for uniforms, court time, and player awards." },
  { id: 2, name: "Tumblewick Tides Soccer Team", category: "Sports Team", description: "A fictional youth soccer team looking for help with registration and training costs." },
  { id: 3, name: "Wobblewood Wonderers Baseball Club", category: "Sports Team", description: "An invented community baseball club offering fictional season-long sponsorship visibility." },
  { id: 4, name: "Cloudberry Comets Softball Team", category: "Sports Team", description: "A fictional youth softball team seeking help with travel, equipment, and tournament entry." },
  { id: 5, name: "Frostbell Foxes Hockey Club", category: "Sports Team", description: "An invented hockey club offering fictional rink-side recognition to community supporters." },
  { id: 6, name: "Wicketwhistle Whirlwinds Track Club", category: "Sports Team", description: "A made-up youth track club seeking support for races and athlete equipment." },
  { id: 7, name: "Mossbell Mallow Market", category: "Sponsorship Opportunity", description: "A completely fictional neighborhood market offering a sample sponsorship for youth sports.", sponsorshipAmount: 750, location: "Mossbell", sports: ["Soccer", "Basketball"] },
  { id: 8, name: "Tumblewick Tinker Garage", category: "Sponsorship Opportunity", description: "An invented repair shop with a sample offer for teams that bring families together.", sponsorshipAmount: 1500, location: "Tumblewick", sports: ["Hockey", "Baseball"] },
  { id: 9, name: "Cloudberry Cup & Crumb", category: "Sponsorship Opportunity", description: "A made-up cafe with a fictional sponsorship offer for youth teams and tournaments.", sponsorshipAmount: 500, location: "Cloudberry", sports: ["Basketball", "Track & Field"] },
  { id: 10, name: "Wicketwhistle Wonderworks", category: "Sponsorship Opportunity", description: "A fictional neighborhood workshop investing in youth development through sport.", sponsorshipAmount: 2500, location: "Wicketwhistle", sports: ["Soccer", "Hockey", "Softball"] },
  { id: 11, name: "Frostbell Field & Forest Goods", category: "Sponsorship Opportunity", description: "An invented outdoor shop offering sample support for young athletes and teams.", sponsorshipAmount: 1000, location: "Frostbell", sports: ["Baseball", "Softball"] },
  { id: 12, name: "Moonfern Ink & Imprint", category: "Sponsorship Opportunity", description: "A made-up print studio with fictional support for uniforms, banners, and event materials.", sponsorshipAmount: 600, location: "Moonfern", sports: ["Hockey", "Soccer"] },
  { id: 13, name: "Bramblebell Berry Basket", category: "Sponsorship Opportunity", description: "A fictional food shop with a sample offer for teams and community sports events.", sponsorshipAmount: 2000, location: "Bramblebell", sports: ["Track & Field", "Basketball"] },
  { id: 14, name: "Tidesong Tool Shed", category: "Sponsorship Opportunity", description: "An invented family-run shop offering a fictional contribution to youth sports.", sponsorshipAmount: 1250, location: "Tidesong", sports: ["Softball", "Soccer"] }
];
