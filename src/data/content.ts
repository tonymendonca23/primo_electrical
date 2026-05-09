// content.ts — All website content variables in one place
// Business info
export const BUSINESS = {
  name:        "Primo's Air Conditioning & Electrical Service",
  shortName:   "Primo's",
  tagline:     "Cool Air. Safe Power. Done Right.",
  heroHeading: "Georgetown's Heat Never Stops. Neither Do We.",
  heroSub:     "Temperatures hitting 33°C, humidity above 80%, and a city that never really cools down. Primo's keeps your home and business comfortable, safe, and protected — AC installation & repair, full electrical work, and security camera installation across Georgetown. Licensed. Insured. We answer the phone.",
  phone:       "+592 643-8882",
  phoneRaw:    "+5926438882",
  email:       "denzilprimo13@gmail.com",
  address:     "Georgetown, Demerara-Mahaica, Guyana",
  hours:       "Mon–Sat: 7AM – 6PM | Emergency: 24/7",
  license:     "Licensed & Insured · GEA Certified · Quality Guaranteed",
};

// Stats
export const STATS = [
  { number: "15+",   label: "Years of Experience" },
  { number: "800+",  label: "Projects Completed"  },
  { number: "500+",  label: "Happy Clients"        },
  { number: "24/7",  label: "Emergency Service"    },
];

// Services
export const SERVICES = [
  {
    icon: "ac_install",
    title: "AC Installation",
    short: "Georgetown's heat makes a properly installed AC unit non-negotiable. We size, wire, and commission your system so it runs right from day one.",
    description: "In Georgetown's tropical climate — year-round temperatures of 26–33°C and humidity that peaks above 84% from May to August — air conditioning isn't a luxury, it's how your family sleeps at night and how your staff stays productive. We handle the complete installation: correct unit sizing for your space, proper electrical connection, refrigerant charging to manufacturer specification, and full commissioning. We work with all major brands and leave you with a system that's efficient, warranty-compliant, and built for Georgetown's real conditions.",
    features: ["Split & window AC units", "Multi-room systems", "Commercial AC fit-outs", "All major brands", "Full commissioning & testing"],
    image: "/images/ac-install.jpg",
  },
  {
    icon: "ac_repair",
    title: "AC Repair & Maintenance",
    short: "In 33°C heat with 80%+ humidity, a broken AC is an emergency. We diagnose and fix all faults — same day where possible. Your comfort can't wait.",
    description: "Georgetown's heat and humidity are hard on AC systems. Clogged filters, refrigerant leaks, compressor strain from dirty coils, and damage from GPL voltage spikes are the most common culprits — and all of them get worse the longer they're ignored. We diagnose the real problem fast, fix it properly, and offer annual maintenance contracts so your unit never reaches the point of failure. A serviced unit uses less electricity, cools better, and lasts years longer.",
    features: ["Fault diagnosis & repair", "Refrigerant top-up & leak fix", "Filter & coil cleaning", "Compressor servicing", "Annual maintenance plans"],
    image: "/images/ac-repair.jpg",
  },
  {
    icon: "electrical",
    title: "Electrical Installation",
    short: "GPL voltage fluctuations damage unprotected wiring and appliances. We install electrical systems built for Guyana's real-world conditions — to code, and to last.",
    description: "Guyana Power and Light's voltage fluctuations and load shedding are hard on electrical systems. Proper installation — correct wire sizing, proper grounding, quality breakers and outlets — is the difference between appliances that last and appliances that burn out. We handle full residential and commercial electrical installations, from new construction wiring to renovation rewiring, all done to the latest code so it passes inspection and, more importantly, keeps your family or business safe.",
    features: ["New construction wiring", "Home renovation rewiring", "Outlet & switch installation", "Commercial fit-outs", "Code compliance inspection"],
    image: "/images/electrical.jpg",
  },
  {
    icon: "camera",
    title: "Camera & CCTV Installation",
    short: "Georgetown crime is real. A professionally installed CCTV system deters intruders and gives you evidence when you need it. Don't settle for a camera-shaped decoration.",
    description: "Security camera installation is no longer just for big businesses. Growing crime across Georgetown means homeowners and small business owners are making the smart call before something happens — not after. We supply and install complete CCTV and IP camera systems with strategic placement, fully concealed wiring, DVR/NVR configuration, and remote mobile viewing so you can monitor your property from anywhere. Cameras that are installed properly, pointed correctly, and actually record when you need them.",
    features: ["CCTV & IP camera systems", "DVR/NVR configuration", "Remote viewing setup", "Concealed cable routing", "Indoor & outdoor cameras"],
    image: "/images/camera.jpg",
  },
  {
    icon: "panel",
    title: "Panel Upgrades & Repairs",
    short: "Overloaded panels and faulty breakers are the leading cause of house fires in Guyana. Upgrade before something goes wrong — not after.",
    description: "Overloaded fuse panels and undersized breaker boxes are a serious hazard — especially in older Georgetown homes that were wired for far lower electrical loads than what's running today. Add GPL voltage irregularities into the mix and you have a genuine fire risk. We inspect, repair, and upgrade electrical panels to modern standards, giving your home or business the capacity and protection it needs. If your breakers trip regularly or you can't add a new appliance without issues, your panel needs attention now.",
    features: ["Breaker box replacement", "200A service upgrades", "Faulty breaker repairs", "Load balancing", "Safety inspections"],
    image: "/images/panel.jpg",
  },
  {
    icon: "emergency",
    title: "Emergency Repairs",
    short: "AC dead in 35°C heat. Sparking outlet at midnight. We don't go to voicemail. Licensed technicians on call 24/7 across Georgetown and Demerara.",
    description: "An electrical fault or AC failure doesn't wait for business hours. Our emergency team is available 24/7 across Georgetown and Demerara. When you call, a real licensed technician answers — not a recording, not a WhatsApp message asking when it's convenient. We diagnose the problem, make the site safe, and restore your system as fast as possible. Most emergency calls are resolved the same night.",
    features: ["24/7 availability", "Electrical & AC emergencies", "Fast response times", "Fault diagnosis", "Safety restoration"],
    image: "/images/emergency.jpg",
  },
];

// Service icons (SVG paths)
export const SERVICE_ICONS: Record<string, string> = {
  ac_install: "M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2",
  ac_repair:  "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  electrical: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  camera:     "M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z M12 17a4 4 0 100-8 4 4 0 000 8",
  panel:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  emergency:  "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4 M12 17h.01",
};

// Projects
export const PROJECTS = [
  {
    category: "AC Installation",
    title: "Georgetown Office AC Fit-Out",
    description: "Full air conditioning installation for a Georgetown office complex — 12 split units with concealed wiring and central zone control.",
    tags: ["Commercial", "AC", "Split Units"],
    year: "2024",
  },
  {
    category: "Residential",
    title: "Home AC & Electrical Upgrade",
    description: "New AC installation plus full electrical rewiring for a Kitty residence — panel upgrade and 4 new AC units fully commissioned.",
    tags: ["Residential", "AC", "Rewiring"],
    year: "2024",
  },
  {
    category: "Camera",
    title: "Retail Store Security System",
    description: "16-camera CCTV system with concealed wiring, NVR setup, and remote mobile viewing for a Georgetown retail store.",
    tags: ["CCTV", "Security", "Commercial"],
    year: "2024",
  },
  {
    category: "Electrical",
    title: "East Coast Housing Development",
    description: "Complete electrical wiring for 18 new residential units including panels, outlets, and outdoor lighting across the development.",
    tags: ["Residential", "New Build", "Wiring"],
    year: "2023",
  },
  {
    category: "Camera",
    title: "School CCTV Installation",
    description: "12-camera IP camera system with motion detection and remote monitoring for a primary school campus in Georgetown.",
    tags: ["CCTV", "IP Cameras", "Education"],
    year: "2023",
  },
  {
    category: "AC Repair",
    title: "Restaurant AC Maintenance Contract",
    description: "Annual AC maintenance program for a Georgetown restaurant — 8 units serviced quarterly, priority 24/7 emergency response included.",
    tags: ["AC Maintenance", "Commercial", "Contract"],
    year: "2024",
  },
];

// Testimonials
export const TESTIMONIALS = [
  {
    name:    "Marcus Williams",
    role:    "Homeowner, East Bank Demerara",
    quote:   "Primo's rewired my whole house and installed two new AC units. Professional crew, clean work, and they finished on time. No drama, no surprise bills at the end. I've already recommended them to three neighbours.",
    rating:  5,
    initial: "M",
  },
  {
    name:    "Sandra Persaud",
    role:    "Business Owner, Georgetown",
    quote:   "We needed the office wired and two AC units installed before our opening day. Primo's delivered on both — on time, spotless work, and the quote didn't change. That kind of reliability is rare in Georgetown.",
    rating:  5,
    initial: "S",
  },
  {
    name:    "Devon Thomas",
    role:    "Property Manager, Bel Air Park",
    quote:   "Called them at 10pm with a sparking breaker at one of my properties. They arrived in under an hour, sorted the issue, and the tenant was safe before midnight. Real emergency service — not a text telling me to wait until morning.",
    rating:  5,
    initial: "D",
  },
  {
    name:    "Priya Ramkhelawan",
    role:    "Restaurant Owner, Kitty",
    quote:   "Three AC units serviced quarterly under their maintenance contract. Since we started, we haven't had a single breakdown during service hours. For a restaurant in Georgetown's heat, that's money in the bank.",
    rating:  5,
    initial: "P",
  },
];

// Why choose us
export const WHY_US = [
  {
    icon: "shield",
    title: "Licensed & GEA Certified",
    desc: "A lot of people in Guyana call themselves electricians. We carry full GEA certification, comprehensive insurance, and the proper licences — the credentials that protect your property and give you legal recourse if anything ever goes wrong.",
  },
  {
    icon: "clock",
    title: "We Actually Answer at 2AM",
    desc: "Our 24/7 emergency line is staffed by licensed technicians — not a recording. When your AC dies in June or a breaker sparks at midnight, we pick up. Every time.",
  },
  {
    icon: "check",
    title: "We Show Up. We Finish.",
    desc: "The most common contractor complaint in Guyana: they take the deposit and disappear. We schedule a job, we're there. On time, work done, tested and clean before we leave — every single time.",
  },
  {
    icon: "dollar",
    title: "Written Quotes. Zero Surprises.",
    desc: "You see the price before we start — full stop. No invoice that doubles after the job is done, no 'materials extra' conversation at the end. Detailed written quotes, fair prices, and we stick to them.",
  },
  {
    icon: "star",
    title: "We Know Georgetown's Conditions",
    desc: "GPL voltage swings, high humidity, older Demerara wiring — we know the real-world conditions your systems face. 10+ years, 800+ completed jobs across Georgetown, East Coast, and East Bank.",
  },
  {
    icon: "users",
    title: "Clean Work. Respectful Team.",
    desc: "We protect your floors, run cables neatly, and leave the site clean. Georgetown homeowners and business owners deserve tradespeople who take pride in their work and their community. That's what we bring to every job.",
  },
];
