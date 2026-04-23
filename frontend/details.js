const SD = {
  "electrician": {
    title: "Electrician", sub: "Expert electrical repairs & installations at your doorstep.", cat: "Electrical", duration: "1-3 hrs", phone: "9876543210", rating: 4.8, reviews: 312, booked: "500+",
    about: "Get certified electricians at your doorstep for all your electrical needs. Our licensed professionals handle everything from basic repairs to complete home wiring with strict safety standards and a 30-day service guarantee.",
    steps: ["Book your preferred date & time slot online", "A verified electrician is assigned to your booking", "Electrician arrives with tools & spare parts", "Work is completed, tested, and signed off safely"],
    includes: ["Electrical safety inspection", "Fault diagnosis & repair", "Wiring & connection work", "Load balancing & testing", "Post-service cleanup", "30-day service warranty"],
    excludes: ["Supply of branded fixtures", "Concealed wiring (extra charge)", "Generator/inverter supply", "Civil/masonry work"],
    plans: [{ name: "Basic", price: "₹499", desc: "Single-point repair or inspection", popular: false }, { name: "Standard", price: "₹999", desc: "Up to 5 electrical points", popular: true }, { name: "Premium", price: "₹1999", desc: "Full home electrical audit", popular: false }],
    faq: [{ q: "Are your electricians licensed?", a: "Yes, all electricians are government-licensed with 3+ years of verified experience." }, { q: "Is there a visit charge?", a: "A ₹99 visit fee applies, waived if you proceed with the repair." }, { q: "Do you work on weekends?", a: "Yes, we're available 7 days a week including public holidays." }],
    reviews_data: [{ n: "Rahul M.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Fixed my entire panel in 2 hours. Very professional and clean work. Highly recommend!" }, { n: "Priya S.", c: "#0891b2", r: 5, d: "2025-02-25", t: "On time, polite, and got the job done right. Will definitely book again." }, { n: "Arun K.", c: "#059669", r: 4, d: "2025-02-14", t: "Good work overall. Slightly delayed but the quality was excellent." }]
  },
  "switch repair": {
    title: "Switch Repair", sub: "Quick fix for faulty switches and sockets.", cat: "Electrical", duration: "30-60 mins", phone: "9876543210", rating: 4.6, reviews: 178, booked: "300+",
    about: "Our electricians quickly diagnose and fix faulty switches, damaged sockets, and loose connections. We use quality ISI-marked materials to ensure safe and long-lasting repairs.",
    steps: ["Book your slot online", "Electrician arrives with standard switch parts", "Faulty switch/socket identified and replaced", "Tested and handed over safely"],
    includes: ["Fault detection", "Switch/socket replacement", "Wiring check", "Safety test", "Standard parts included"],
    excludes: ["Premium branded switches", "Bulk replacement (10+ points)", "Panel/MCB work"],
    plans: [{ name: "Single Switch", price: "₹199", desc: "1 switch or socket repair", popular: false }, { name: "Up to 5", price: "₹699", desc: "Up to 5 switches/sockets", popular: true }, { name: "Full Room", price: "₹999", desc: "All switches in one room", popular: false }],
    faq: [{ q: "Do you bring your own materials?", a: "Yes, standard ISI switches are included. Premium brands available at extra cost." }, { q: "How long does it take?", a: "Usually 30-60 minutes depending on the number of switches." }],
    reviews_data: [{ n: "Sneha R.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Super fast! Fixed 3 switches in 20 minutes." }, { n: "Karan P.", c: "#dc2626", r: 4, d: "2025-02-20", t: "Good service, parts were quality." }, { n: "Divya T.", c: "#059669", r: 5, d: "2025-02-01", t: "Very neat work, no mess left behind." }]
  },
  "fan installation": {
    title: "Fan Installation", sub: "Safe ceiling fan fitting, repair & replacement.", cat: "Electrical", duration: "1-2 hrs", phone: "9876543210", rating: 4.7, reviews: 241, booked: "400+",
    about: "Professional ceiling fan installation and repair for all brands. Our electricians ensure safe mounting, proper wiring, balanced rotation, and correct speed regulator fitting for your comfort.",
    steps: ["Book your slot", "Electrician arrives with mounting tools", "Old fan removed (if needed), new fan mounted", "Wired, balanced and tested at all speeds"],
    includes: ["Unboxing & mounting", "Electrical wiring & connection", "Speed regulator fitting", "Balancing & speed testing", "Old fan removal (if applicable)"],
    excludes: ["Fan purchase", "Ceilings above 14 ft (extra charge)", "Decorative canopy work"],
    plans: [{ name: "Installation", price: "₹299", desc: "New fan installation only", popular: true }, { name: "Repair", price: "₹199", desc: "Fan repair or service", popular: false }, { name: "Replace+Install", price: "₹449", desc: "Remove old, install new fan", popular: false }],
    faq: [{ q: "Do I need to buy the fan?", a: "Yes, you provide the fan. We handle full installation." }, { q: "Can you install on high ceilings?", a: "Yes, up to 14 ft included. Extra charge applies beyond that." }],
    reviews_data: [{ n: "Meena V.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Installed 3 fans quickly and cleanly." }, { n: "Suresh A.", c: "#0891b2", r: 5, d: "2025-02-18", t: "Perfect installation, fan runs silently." }, { n: "Pooja B.", c: "#7c3aed", r: 4, d: "2025-02-02", t: "Arrived on time, good service." }]
  },
  "inverter": {
    title: "Inverter Setup", sub: "Complete power backup installation at home.", cat: "Electrical", duration: "2-4 hrs", phone: "9876543210", rating: 4.7, reviews: 189, booked: "250+",
    about: "Complete inverter and battery setup by trained technicians. We install, configure, connect to your home circuit, and demonstrate operation — ensuring reliable power backup whenever you need it.",
    steps: ["Book your installation slot", "Technician surveys your power load", "Inverter and battery connected to home circuit", "System tested under load and handed over"],
    includes: ["Inverter mounting & setup", "Battery terminal connection", "MCB wiring", "Load configuration", "Demo & user handover", "1-year service support"],
    excludes: ["Inverter/battery purchase", "Structural wall work", "Solar panel integration"],
    plans: [{ name: "Basic Setup", price: "₹999", desc: "Inverter + battery installation", popular: true }, { name: "Battery Only", price: "₹299", desc: "Battery replacement only", popular: false }, { name: "AMC", price: "₹1499/yr", desc: "Annual maintenance contract", popular: false }],
    faq: [{ q: "Do you supply the inverter?", a: "We handle installation only. We can help you choose the right capacity inverter." }, { q: "How long does it take?", a: "Standard installation takes 2-4 hours. Complex setups may take longer." }],
    reviews_data: [{ n: "Naveen G.", c: "#4f46e5", r: 5, d: "2025-03-01", t: "Excellent setup, runs perfectly." }, { n: "Lakshmi S.", c: "#0891b2", r: 4, d: "2025-02-10", t: "Professional and thorough work." }, { n: "Vikram D.", c: "#059669", r: 5, d: "2025-01-28", t: "Best inverter service I've had!" }]
  },
  "short circuit": {
    title: "Short Circuit Repair", sub: "Emergency electrical fault detection & fix.", cat: "Electrical", duration: "1-3 hrs", phone: "9876543210", rating: 4.8, reviews: 145, booked: "200+",
    about: "Emergency short circuit detection and repair by expert electricians. We identify the fault fast, isolate the affected circuit, repair the wiring, and conduct a full safety audit before restoring power.",
    steps: ["Call or book for emergency slot", "Electrician arrives for fault diagnosis", "Faulty circuit isolated and repaired", "Full safety audit conducted before power restore"],
    includes: ["Emergency rapid response", "Fault detection with tools", "Circuit isolation", "Wiring repair/replacement", "MCB reset or replacement", "Post-repair safety audit"],
    excludes: ["Full home rewiring", "Meter box/EB issues", "Supply of specialty parts"],
    plans: [{ name: "Emergency Visit", price: "₹399", desc: "Diagnosis + minor repair", popular: false }, { name: "Fault Repair", price: "₹599", desc: "Full fault detection & fix", popular: true }, { name: "Major Rewiring", price: "₹1499+", desc: "Large-scale wiring repair", popular: false }],
    faq: [{ q: "Do you offer 24/7 service?", a: "Yes, emergency electricians are available round the clock." }, { q: "Is it safe after repair?", a: "We do a full safety audit before signing off — 100% safe." }],
    reviews_data: [{ n: "Anand R.", c: "#dc2626", r: 5, d: "2025-03-12", t: "Arrived in 30 mins, fixed everything safely!" }, { n: "Sita P.", c: "#4f46e5", r: 5, d: "2025-02-20", t: "Lifesaver! Fast and professional." }, { n: "Ravi K.", c: "#059669", r: 4, d: "2025-02-05", t: "Good work, very thorough safety check." }]
  },
  "ac repair": {
    title: "AC Repair", sub: "Expert AC service & repair for all brands.", cat: "Electrical", duration: "1-3 hrs", phone: "9876543210", rating: 4.7, reviews: 387, booked: "600+",
    about: "Expert AC diagnosis, repair, and servicing for all makes and models. From gas refilling to PCB repairs, our certified technicians restore your AC to peak cooling performance.",
    steps: ["Book your AC service slot", "Technician diagnoses the AC issue", "Required repair or service performed", "Cooling performance tested & verified"],
    includes: ["Full diagnosis", "Filter cleaning & sanitizing", "Gas pressure check", "Electrical connections check", "Cooling performance test", "Service report"],
    excludes: ["AC purchase/installation", "Compressor replacement parts", "Duct cleaning"],
    plans: [{ name: "Basic Service", price: "₹449", desc: "Filter clean + inspection", popular: false }, { name: "Gas Refill", price: "₹1499", desc: "R22/R32 gas refilling", popular: true }, { name: "PCB Repair", price: "₹2499+", desc: "Circuit board & compressor", popular: false }],
    faq: [{ q: "Which brands do you service?", a: "All brands — Daikin, Voltas, LG, Samsung, Hitachi, Blue Star, Carrier, and more." }, { q: "How often should I service AC?", a: "Once before summer and once mid-season for best performance." }],
    reviews_data: [{ n: "Deepa N.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "AC cooling perfectly now after gas refill. Great service." }, { n: "Mohan T.", c: "#0891b2", r: 4, d: "2025-02-22", t: "Thorough service, explained everything clearly." }, { n: "Sunita L.", c: "#7c3aed", r: 5, d: "2025-02-08", t: "Very professional, on time and efficient." }]
  },
  "house wiring": {
    title: "House Wiring", sub: "Complete home wiring for new & old constructions.", cat: "Electrical", duration: "1-3 days", phone: "9876543210", rating: 4.8, reviews: 203, booked: "300+",
    about: "Complete home electrical wiring using ISI-certified cables, MCBs, and modern safety standards. Ideal for new constructions or rewiring old homes. Includes DB installation, earthing, and final safety certification.",
    steps: ["Site visit for load estimation", "Detailed wiring plan prepared", "ISI cable wiring, DB & MCB installation", "Final testing, earthing, and safety certificate"],
    includes: ["Load estimation & wiring plan", "ISI-certified cable wiring", "MCB/DB panel installation", "Earthing system setup", "All connections tested", "Safety certification"],
    excludes: ["Civil/masonry work", "Fixture supply (fans, lights)", "Solar wiring"],
    plans: [{ name: "1 BHK", price: "₹7999", desc: "Complete 1BHK wiring", popular: false }, { name: "2 BHK", price: "₹12999", desc: "Complete 2BHK wiring", popular: true }, { name: "3 BHK", price: "₹18999", desc: "Complete 3BHK wiring", popular: false }],
    faq: [{ q: "Which wire brands do you use?", a: "Only ISI-certified wires — Havells, Finolex, Polycab as standard." }, { q: "How long does it take?", a: "1-3 days depending on home size and complexity." }],
    reviews_data: [{ n: "Harish B.", c: "#4f46e5", r: 5, d: "2025-02-28", t: "Full 2BHK wired in 2 days. Very professional team." }, { n: "Kavya M.", c: "#0891b2", r: 5, d: "2025-02-10", t: "Quality wiring, neat and certified." }, { n: "Ashok J.", c: "#059669", r: 4, d: "2025-01-25", t: "Good work, slight delay but great result." }]
  },
  "plumber": {
    title: "Plumber", sub: "Certified plumbers for all home water needs.", cat: "Plumbing", duration: "1-2 hrs", phone: "9876543211", rating: 4.7, reviews: 298, booked: "450+",
    about: "Reliable plumbing services for repairs, installations, and maintenance. Our certified plumbers carry high-quality spare parts and fix problems quickly with a 30-day service warranty.",
    steps: ["Book your preferred time slot", "Plumber arrives and diagnoses the issue", "Repair or replacement done with quality parts", "Water flow tested and area cleaned up"],
    includes: ["Problem diagnosis", "Parts replacement", "Joint sealing", "Water flow test", "Pressure check", "30-day warranty"],
    excludes: ["New pipeline layout", "Borewell/sump work", "Water purifier installation"],
    plans: [{ name: "Inspection", price: "₹199", desc: "Visit + diagnosis only", popular: false }, { name: "Standard Repair", price: "₹399", desc: "Most common repairs", popular: true }, { name: "Major Work", price: "₹999+", desc: "Complex plumbing jobs", popular: false }],
    faq: [{ q: "Do you carry spare parts?", a: "Yes, common parts are carried. Specialty items may need a return visit." }, { q: "Is there a warranty?", a: "30-day warranty on all repairs performed." }],
    reviews_data: [{ n: "Ramesh V.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Fixed the pipe leak in minutes. Very reliable." }, { n: "Geeta S.", c: "#0891b2", r: 4, d: "2025-02-22", t: "Efficient and left no mess behind." }, { n: "Prakash M.", c: "#059669", r: 5, d: "2025-02-05", t: "Excellent service, would book again!" }]
  },
  "tap repair": {
    title: "Tap Repair", sub: "Fix leaking taps & dripping faucets fast.", cat: "Plumbing", duration: "30-60 mins", phone: "9876543211", rating: 4.6, reviews: 156, booked: "280+",
    about: "Stop water wastage with our quick tap repair service. Our plumbers fix leaking taps, replace worn washers and cartridges, and restore proper water flow — usually within an hour.",
    steps: ["Book your slot", "Plumber arrives and checks the tap", "Washer/cartridge replaced, seals fixed", "Tap tested for leak-free operation"],
    includes: ["Tap disassembly", "Washer/cartridge replacement", "Seal fixing", "Flow pressure adjustment", "Leak-free final test"],
    excludes: ["New tap purchase", "Complete pipeline change", "Water heater repair"],
    plans: [{ name: "Single Tap", price: "₹199", desc: "1 tap repair", popular: true }, { name: "Replacement", price: "₹349", desc: "Full tap replacement", popular: false }, { name: "Multi Tap", price: "₹699", desc: "Up to 4 taps repaired", popular: false }],
    faq: [{ q: "Can you replace the tap entirely?", a: "Yes, you can provide your own tap and we'll install it, or we can suggest options." }, { q: "How long does repair take?", a: "Usually 30 minutes for a single tap." }],
    reviews_data: [{ n: "Nisha K.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Tap was fixed in 20 minutes. No more dripping!" }, { n: "Arun P.", c: "#dc2626", r: 4, d: "2025-02-15", t: "Good work, affordable price." }, { n: "Leela T.", c: "#059669", r: 5, d: "2025-02-01", t: "Very quick and efficient service." }]
  },
  "pipe leak": {
    title: "Pipe Leakage Fix", sub: "Fast detection & repair of leaking pipes.", cat: "Plumbing", duration: "1-3 hrs", phone: "9876543211", rating: 4.7, reviews: 189, booked: "300+",
    about: "Rapid pipe leak detection and repair using professional tools. Whether the pipe is visible or concealed, our plumbers locate the leak, fix it with durable materials, and pressure-test the repair.",
    steps: ["Book the service slot", "Plumber locates the leak using tools", "Pipe repaired or replaced with quality fittings", "Pressure test done to confirm leak-free repair"],
    includes: ["Leak detection", "Pipe cutting & re-joining", "Sealant/fitting application", "Pressure test", "Minor wall patching"],
    excludes: ["Full pipeline replacement", "Major wall breaking", "Overhead tank issues"],
    plans: [{ name: "Visible Pipe", price: "₹299", desc: "Exposed pipe leak repair", popular: true }, { name: "Concealed Pipe", price: "₹699", desc: "Hidden pipe detection & fix", popular: false }, { name: "Emergency", price: "₹999", desc: "24/7 emergency leak fix", popular: false }],
    faq: [{ q: "Do you fix hidden pipes?", a: "Yes, we use tools to detect and repair concealed leaks. Minor wall opening may be needed." }, { q: "How do I know I have a hidden leak?", a: "Damp walls, rising water bills, or musty smell are signs. Book an inspection." }],
    reviews_data: [{ n: "Sunil R.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Hidden leak found and fixed — saved my wall!" }, { n: "Mala D.", c: "#0891b2", r: 5, d: "2025-02-18", t: "Very professional, used proper tools." }, { n: "Ganesh B.", c: "#059669", r: 4, d: "2025-02-02", t: "Quick fix, good quality materials." }]
  },
  "water tank": {
    title: "Water Tank Connection", sub: "Tank pipe setup, cleaning & maintenance.", cat: "Plumbing", duration: "1-2 hrs", phone: "9876543211", rating: 4.6, reviews: 134, booked: "200+",
    about: "Complete water tank connection, cleaning, and maintenance. We set up inlet/outlet pipe connections, install ball valves, fix overflow issues, and ensure proper water flow to all household outlets.",
    steps: ["Book the service", "Plumber inspects tank & existing plumbing", "Pipes connected, valves fitted", "Flow to all outlets tested & verified"],
    includes: ["Tank inspection", "Inlet/outlet pipe connection", "Ball valve fitting", "Overflow valve check", "Full flow test"],
    excludes: ["Tank purchase or installation", "Borewell/motor work", "Civil construction"],
    plans: [{ name: "Connection Setup", price: "₹499", desc: "Pipe connection & valve fitting", popular: true }, { name: "Tank Cleaning 500L", price: "₹799", desc: "Interior tank cleaning", popular: false }, { name: "Tank Cleaning 1000L+", price: "₹1299", desc: "Large tank cleaning", popular: false }],
    faq: [{ q: "How often should tanks be cleaned?", a: "Every 6 months is recommended to prevent bacterial growth and sediment buildup." }],
    reviews_data: [{ n: "Padma N.", c: "#4f46e5", r: 5, d: "2025-03-01", t: "Tank connected and water flow perfect." }, { n: "Sanjay K.", c: "#0891b2", r: 4, d: "2025-02-12", t: "Good service, explained the issue clearly." }, { n: "Usha M.", c: "#7c3aed", r: 5, d: "2025-01-30", t: "Quick, clean and professional." }]
  },
  "drain cleaning": {
    title: "Drain Cleaning", sub: "Unblock drains & clear pipe clogs fast.", cat: "Plumbing", duration: "1-2 hrs", phone: "9876543211", rating: 4.7, reviews: 212, booked: "350+",
    about: "Professional drain unblocking for kitchen, bathroom, and main sewer lines. We use high-pressure water jets and snake tools to completely clear stubborn blockages and restore full drainage flow.",
    steps: ["Book your drain cleaning slot", "Plumber identifies the blockage location", "High-pressure jetting or rodding applied", "Drain flushed and tested for full flow"],
    includes: ["Manual rodding", "High-pressure jetting", "Chemical treatment (if needed)", "Post-clean flush test", "Drain health inspection"],
    excludes: ["CCTV inspection (billed separately)", "Sewer line laying", "External drainage systems"],
    plans: [{ name: "Kitchen/Bathroom", price: "₹349", desc: "Single drain unblocking", popular: true }, { name: "Main Sewer Line", price: "₹799", desc: "Main drain line clearing", popular: false }, { name: "Full Home", price: "₹1499", desc: "All drains in the house", popular: false }],
    faq: [{ q: "What causes blockages?", a: "Food particles, hair, soap scum, and grease are the main culprits. Regular cleaning prevents buildup." }],
    reviews_data: [{ n: "Vijay S.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Drain cleared completely, flows like new!" }, { n: "Rekha P.", c: "#dc2626", r: 5, d: "2025-02-22", t: "Fast and effective, no mess." }, { n: "Dhanesh T.", c: "#059669", r: 4, d: "2025-02-08", t: "Good service, took a bit longer but done well." }]
  },
  "home cleaning": {
    title: "Home Cleaning", sub: "Deep home cleaning by trained professionals.", cat: "Cleaning", duration: "3-5 hrs", phone: "9876543212", rating: 4.7, reviews: 428, booked: "650+",
    about: "Professional deep home cleaning using eco-friendly, non-toxic products. Our trained cleaning team covers every corner — floors, kitchen, bathrooms, windows, and more — leaving your home spotless.",
    steps: ["Select your home size & preferred time slot", "A trained cleaning team is assigned", "Team arrives with all supplies and equipment", "Every room cleaned, sanitized & inspected before handover"],
    includes: ["Dusting all surfaces & fixtures", "Floor sweeping, mopping & vacuuming", "Kitchen cleaning (surfaces, sink, stove)", "Bathroom scrubbing & sanitizing", "Window & glass wiping", "Trash removal"],
    excludes: ["Laundry & ironing", "Furniture polishing", "Outside balcony deep clean", "Pest control"],
    plans: [{ name: "1 BHK", price: "₹799", desc: "Full home cleaning for 1 bedroom", popular: false }, { name: "2 BHK", price: "₹1,299", desc: "Full home cleaning for 2 bedrooms", popular: true }, { name: "3 BHK+", price: "₹1,899", desc: "Full home cleaning for 3+ bedrooms", popular: false }],
    faq: [{ q: "Do you bring cleaning supplies?", a: "Yes, all equipment and eco-friendly products are included at no extra charge." }, { q: "How long does it take?", a: "1BHK ~3 hours, 2BHK ~4-5 hours, 3BHK ~5-6 hours." }, { q: "Can I schedule recurring cleaning?", a: "Yes! We offer weekly, fortnightly, and monthly plans at discounted rates." }],
    reviews_data: [{ n: "Neha T.", c: "#4f46e5", r: 5, d: "2026-03-01", t: "My house has never been this clean! Amazing service. The team was thorough and very respectful." }, { n: "Vikram J.", c: "#0891b2", r: 5, d: "2026-02-18", t: "Thorough and efficient. Booked them again for monthly cleaning. Great value for money." }, { n: "Anjali D.", c: "#059669", r: 4, d: "2026-01-25", t: "Great job overall, very friendly team. Kitchen looked brand new after their deep clean." }]
  },
  "pest control": {
    title: "Pest Control", sub: "Safe, certified pest elimination for your home.", cat: "Cleaning", duration: "1-2 hrs", phone: "9876543212", rating: 4.8, reviews: 341, booked: "500+",
    about: "Effective pest control for cockroaches, ants, termites, bed bugs, rodents, and more. We use WHO-approved, low-toxicity chemicals that are safe for your family and pets.",
    steps: ["Book your pest control slot", "Technician inspects for pest activity", "Chemical spray, gel treatment applied", "Post-service report provided with prevention tips"],
    includes: ["Pest inspection & identification", "Chemical spraying (all rooms)", "Cockroach gel treatment", "Crack & crevice treatment", "Post-service prevention report"],
    excludes: ["Termite pre-construction treatment", "Bird/bat removal", "Outdoor large area fumigation"],
    plans: [{ name: "1 BHK", price: "₹599", desc: "General pest control for 1BHK", popular: false }, { name: "2 BHK", price: "₹899", desc: "General pest control for 2BHK", popular: true }, { name: "Termite", price: "₹2499+", desc: "Anti-termite treatment", popular: false }],
    faq: [{ q: "Are chemicals safe for children & pets?", a: "Yes, WHO-approved, low-toxicity chemicals are used. Vacate for 2-3 hours after treatment." }, { q: "How long does the treatment last?", a: "General treatment lasts 3-6 months; termite treatment up to 5 years." }],
    reviews_data: [{ n: "Bharath N.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Zero cockroaches after treatment — very effective!" }, { n: "Saranya D.", c: "#dc2626", r: 5, d: "2025-02-20", t: "Professional team, no smell after a few hours." }, { n: "Kishore V.", c: "#059669", r: 4, d: "2025-02-05", t: "Good results, would recommend for termite issues." }]
  },
  "office cleaning": {
    title: "Office Cleaning", sub: "Workplace cleaning for a productive environment.", cat: "Cleaning", duration: "3-6 hrs", phone: "9876543212", rating: 4.7, reviews: 198, booked: "300+",
    about: "Professional office and commercial space cleaning. We work around your schedule — early morning or after hours — to maintain a hygienic, clean, and productive workplace for your team.",
    steps: ["Book your preferred cleaning slot", "Cleaning team arrives with commercial equipment", "Workstations, floors, pantry & washrooms cleaned", "Inspection & sign-off before you arrive"],
    includes: ["Workstation & desk dusting", "Floor vacuuming & mopping", "Pantry & kitchen cleaning", "Washroom sanitization & restocking", "Glass & window wiping", "Trash disposal"],
    excludes: ["Deep carpet cleaning", "Industrial equipment cleaning", "Outdoor compound cleaning"],
    plans: [{ name: "Small Office", price: "₹1299", desc: "Up to 500 sq ft", popular: false }, { name: "Medium Office", price: "₹2499", desc: "500-1500 sq ft", popular: true }, { name: "Large Office", price: "₹3999+", desc: "1500+ sq ft", popular: false }],
    faq: [{ q: "Can you clean after office hours?", a: "Yes, we have morning (before 9am) and evening (after 7pm) slots available." }, { q: "Do you provide daily cleaning?", a: "Yes, we offer daily, weekly, and monthly commercial cleaning contracts." }],
    reviews_data: [{ n: "Shyam T.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Our office looks spotless every Monday morning!" }, { n: "Indira K.", c: "#0891b2", r: 4, d: "2025-02-18", t: "Reliable team, always on time and thorough." }, { n: "Naresh P.", c: "#7c3aed", r: 5, d: "2025-02-02", t: "Best commercial cleaning service we've used." }]
  },
  "mechanic": {
    title: "Car Mechanic", sub: "Doorstep car repair by certified mechanics.", cat: "Vehicle", duration: "2-4 hrs", phone: "9876543213", rating: 4.7, reviews: 312, booked: "500+",
    about: "Certified mechanics come to your home or office for repairs and maintenance. We bring the garage to you — no need to drive in. All work is backed by a digital health report.",
    steps: ["Book your repair slot", "Mechanic arrives with tools & diagnostic equipment", "Car problem diagnosed and repaired on-site", "Digital health report provided & payment collected"],
    includes: ["Engine diagnostic scan", "Oil & filter inspection", "Battery & alternator test", "Brake inspection", "On-site minor repair", "Digital health report"],
    excludes: ["Towing service", "Major engine overhaul (workshop needed)", "Body/paint work"],
    plans: [{ name: "Inspection", price: "₹299", desc: "Full car health checkup", popular: false }, { name: "Standard Repair", price: "₹699", desc: "Most common car repairs", popular: true }, { name: "Engine Work", price: "₹2999+", desc: "Engine & transmission repair", popular: false }],
    faq: [{ q: "Which car brands do you service?", a: "All brands — Maruti, Hyundai, Tata, Honda, Toyota, Mahindra, Ford, and more." }, { q: "Do you supply spare parts?", a: "Common parts are carried. OEM parts can be arranged within 24 hours." }],
    reviews_data: [{ n: "Ranjit S.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Mechanic arrived on time, fixed brake issue perfectly." }, { n: "Meera B.", c: "#0891b2", r: 4, d: "2025-02-20", t: "Very knowledgeable, explained the issue clearly." }, { n: "Suresh C.", c: "#059669", r: 5, d: "2025-02-05", t: "Great service, saved me a trip to the garage!" }]
  },
  "tyre repair": {
    title: "Tyre Repair", sub: "On-the-spot puncture fix & tyre replacement.", cat: "Vehicle", duration: "30-60 mins", phone: "9876543213", rating: 4.8, reviews: 278, booked: "450+",
    about: "Fast tyre puncture repair and replacement, whether you're stranded or at home. Our technicians reach you quickly with all equipment to get you back on the road.",
    steps: ["Book or call for tyre service", "Technician arrives at your location", "Puncture repaired or tyre replaced", "Tyre balanced & air pressure set correctly"],
    includes: ["Puncture detection & repair", "Tube or tubeless repair", "Tyre fitting & wheel balancing", "Air pressure check & inflation", "Spare tyre mounting if needed"],
    excludes: ["Tyre purchase (you provide)", "Alignment (requires workshop)", "Rim repair"],
    plans: [{ name: "Puncture Fix", price: "₹149", desc: "Single tyre puncture repair", popular: false }, { name: "Tyre Replace", price: "₹499", desc: "One tyre removal & fitting", popular: true }, { name: "All 4 Tyres", price: "₹1799", desc: "4 tyres + balancing", popular: false }],
    faq: [{ q: "How fast do you arrive?", a: "Our target is within 45 minutes. ETA shown at booking confirmation." }, { q: "Do you work at night?", a: "Yes, we have 24/7 emergency tyre service available." }],
    reviews_data: [{ n: "Kiran M.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Arrived in 30 mins, fixed the puncture quickly!" }, { n: "Deepak R.", c: "#dc2626", r: 5, d: "2025-02-25", t: "Stranded at night, they came fast. Lifesavers!" }, { n: "Shalini A.", c: "#059669", r: 4, d: "2025-02-10", t: "Good service, fair price." }]
  },
  "car service": {
    title: "Car General Service", sub: "Complete doorstep car servicing for all models.", cat: "Vehicle", duration: "3-5 hrs", phone: "9876543213", rating: 4.7, reviews: 356, booked: "550+",
    about: "Comprehensive car servicing at your doorstep. Our periodic service covers oil change, filter replacement, fluid top-ups, brake check, and a full 20-point health inspection to keep your car running smoothly.",
    steps: ["Book your service slot", "Mechanic arrives with service kit", "Oil, filters, fluids changed & brakes inspected", "20-point checkup completed, report shared"],
    includes: ["Engine oil & filter change", "Air filter cleaning/replacement", "Brake fluid & coolant top-up", "Battery health check", "Suspension check", "20-point inspection report"],
    excludes: ["Tyre replacement", "Body/paint repair", "AC gas refill", "Insurance claims"],
    plans: [{ name: "Hatchback", price: "₹1499", desc: "Basic service for small cars", popular: false }, { name: "Sedan/SUV", price: "₹2499", desc: "Standard service for mid-size", popular: true }, { name: "Premium", price: "₹3999", desc: "Comprehensive full service", popular: false }],
    faq: [{ q: "How often should I service my car?", a: "Every 5,000-10,000 km or once a year — whichever comes first." }, { q: "Are OEM parts used?", a: "Yes, we use OEM or equivalent quality parts for all servicing." }],
    reviews_data: [{ n: "Arjun P.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Car runs like new after service. Very satisfied!" }, { n: "Nandini S.", c: "#0891b2", r: 5, d: "2025-02-18", t: "Very convenient, saves so much time vs going to a service center." }, { n: "Venkat T.", c: "#059669", r: 4, d: "2025-02-02", t: "Professional mechanics, transparent pricing." }]
  },
  "gardener": {
    title: "Gardener", sub: "Expert garden care to keep your plants thriving.", cat: "Gardening", duration: "2-4 hrs", phone: "9876543214", rating: 4.7, reviews: 189, booked: "300+",
    about: "Skilled gardeners for regular maintenance of home gardens, terraces, and outdoor spaces. From weeding to seasonal planting, we keep your green spaces healthy and beautiful.",
    steps: ["Book your garden care visit", "Gardener arrives and assesses your garden", "Weeding, pruning, watering & fertilizing done", "Garden cleanup and debris removed"],
    includes: ["Weeding & ground clearing", "Pruning & shape trimming", "Watering & soil aeration", "Basic fertilizer application", "Seasonal advice", "Debris removal"],
    excludes: ["Landscape redesign", "Tree cutting (extra charge)", "Specialty imported plants"],
    plans: [{ name: "Small Garden", price: "₹349", desc: "Up to 200 sq ft", popular: true }, { name: "Medium Garden", price: "₹599", desc: "200-500 sq ft", popular: false }, { name: "Large Garden", price: "₹999", desc: "500+ sq ft", popular: false }],
    faq: [{ q: "Do you provide fertilizers?", a: "Basic fertilizers are included. Specialty organic products are available at extra cost." }, { q: "How often should I get garden care?", a: "Monthly is ideal for maintenance; fortnightly during monsoon season." }],
    reviews_data: [{ n: "Geetha N.", c: "#059669", r: 5, d: "2025-03-10", t: "Garden looks amazing! Best gardening service." }, { n: "Bala K.", c: "#4f46e5", r: 4, d: "2025-02-22", t: "Thorough work, very knowledgeable about plants." }, { n: "Viji S.", c: "#0891b2", r: 5, d: "2025-02-05", t: "My terrace garden has never looked better!" }]
  },
  "lawn cutting": {
    title: "Lawn Cutting", sub: "Professional lawn mowing for a neat, even finish.", cat: "Gardening", duration: "1-2 hrs", phone: "9876543214", rating: 4.6, reviews: 145, booked: "220+",
    about: "Professional lawn mowing and edging using modern equipment. We give your lawn a neat, even cut with clean edges and remove all grass clippings, leaving your outdoor space looking pristine.",
    steps: ["Book your lawn cutting slot", "Gardener arrives with mowing equipment", "Lawn mowed, edges trimmed precisely", "Clippings collected and area cleaned"],
    includes: ["Full lawn mowing", "Edge & border trimming", "Grass clipping collection", "Pathway clearing", "Post-cut lawn inspection"],
    excludes: ["Lawn laying/seeding", "Irrigation system work", "Fertilizer treatment"],
    plans: [{ name: "Up to 500 sq ft", price: "₹499", desc: "Small to medium lawns", popular: true }, { name: "500-1000 sq ft", price: "₹799", desc: "Medium to large lawns", popular: false }, { name: "1000+ sq ft", price: "₹1299", desc: "Large estate lawns", popular: false }],
    faq: [{ q: "How often should I get lawn cutting?", a: "Every 2-3 weeks in monsoon/summer. Monthly in winter is usually sufficient." }, { q: "Do you edge along pathways?", a: "Yes, all visible borders and pathways are neatly edged as part of the service." }],
    reviews_data: [{ n: "Mahesh D.", c: "#059669", r: 5, d: "2025-03-08", t: "Perfect cut, lawn looks like a golf course!" }, { n: "Sarala T.", c: "#4f46e5", r: 4, d: "2025-02-20", t: "Quick and efficient, very clean result." }, { n: "Pavan K.", c: "#0891b2", r: 5, d: "2025-02-05", t: "Best lawn service I've tried in Bangalore." }]
  },
  "plant care": {
    title: "Plant Maintenance", sub: "Expert care to keep your plants healthy & thriving.", cat: "Gardening", duration: "1-3 hrs", phone: "9876543214", rating: 4.7, reviews: 167, booked: "250+",
    about: "Dedicated plant care for indoor and outdoor plants. Our gardeners water, prune, fertilize, re-pot, and treat pests — ensuring every plant in your collection stays lush and healthy.",
    steps: ["Book your plant care visit", "Gardener assesses all plants", "Watering, pruning, fertilizing & pest treatment done", "Detailed plant health report shared"],
    includes: ["Watering & moisture check", "Dead leaf pruning", "Re-potting if needed", "Pest detection & treatment", "Fertilizer application", "Plant health report"],
    excludes: ["Plant supply/purchase", "Landscaping design", "Tree surgery"],
    plans: [{ name: "Up to 10 Plants", price: "₹399", desc: "Care for small collection", popular: true }, { name: "10-25 Plants", price: "₹699", desc: "Care for medium collection", popular: false }, { name: "Monthly Plan", price: "₹999/mo", desc: "Regular monthly visits", popular: false }],
    faq: [{ q: "Can you identify plant diseases?", a: "Yes, our gardeners diagnose common diseases and pest infestations on the spot." }, { q: "Do you re-pot plants?", a: "Yes, re-potting is included if the plant has outgrown its current pot." }],
    reviews_data: [{ n: "Tulasi R.", c: "#059669", r: 5, d: "2025-03-05", t: "All my plants are thriving after their visit!" }, { n: "Hemant B.", c: "#4f46e5", r: 4, d: "2025-02-18", t: "Very knowledgeable, gave great plant care tips." }, { n: "Chandra V.", c: "#0891b2", r: 5, d: "2025-02-02", t: "Professional and gentle with the plants." }]
  },
  "balcony garden": {
    title: "Balcony Gardening", sub: "Transform your balcony into a lush green space.", cat: "Gardening", duration: "3-6 hrs", phone: "9876543214", rating: 4.8, reviews: 134, booked: "180+",
    about: "Transform your balcony or terrace into a beautiful garden. We design, source plants, set up containers and planters, fill with quality soil, and hand over a thriving garden with a complete care guide.",
    steps: ["Book a consultation visit", "Gardener designs layout based on balcony size", "Plants, pots & soil set up per the design", "Care guide provided for ongoing maintenance"],
    includes: ["Space design & measurement", "Plant selection for the space", "Pot & planter setup", "Quality soil filling", "Initial watering system", "Printed care guide"],
    excludes: ["Premium decorative pots (extra charge)", "Irrigation pipe installation", "Ongoing maintenance"],
    plans: [{ name: "Starter", price: "₹699", desc: "5 plants with basic setup", popular: false }, { name: "Standard", price: "₹1499", desc: "10-15 plants, full setup", popular: true }, { name: "Premium", price: "₹2999", desc: "20+ plants + premium planters", popular: false }],
    faq: [{ q: "Do you supply plants and pots?", a: "Yes, plants, soil, and standard pots are included. Premium decorative pots at extra cost." }, { q: "What plants work best on a balcony?", a: "We select plants based on sunlight, size, and your preferences — flowering, herbs, or leafy greens." }],
    reviews_data: [{ n: "Kamala S.", c: "#059669", r: 5, d: "2025-03-08", t: "My balcony looks like a paradise! Incredible work." }, { n: "Dinesh R.", c: "#4f46e5", r: 5, d: "2025-02-20", t: "Great plant selection, beautiful setup." }, { n: "Latha M.", c: "#0891b2", r: 4, d: "2025-02-05", t: "Very happy with the result, plants are thriving." }]
  },
  "event": {
    title: "Event Planning", sub: "End-to-end event management for any occasion.", cat: "Events", duration: "Varies", phone: "9876543215", rating: 4.7, reviews: 234, booked: "350+",
    about: "Complete event planning and execution for gatherings of all sizes. Our event managers handle venue coordination, décor, vendor management, and day-of logistics so you can enjoy every moment.",
    steps: ["Consultation to understand event requirements", "Vendors, venue, and décor coordinated", "Setup & decoration done on event day", "Day-of management until event wraps up"],
    includes: ["Venue coordination", "Decoration & theme setup", "Vendor management", "Guest coordination", "Day-of event management", "Post-event cleanup"],
    excludes: ["Venue rental cost", "Catering (separate service)", "Photography (separate service)"],
    plans: [{ name: "Small (50 guests)", price: "₹999", desc: "Intimate gathering management", popular: false }, { name: "Medium (150 guests)", price: "₹2999", desc: "Standard event management", popular: true }, { name: "Large (150+ guests)", price: "₹5999+", desc: "Grand event full management", popular: false }],
    faq: [{ q: "How early should I book?", a: "2-4 weeks for small events. 3-6 months for weddings and large events." }, { q: "Can you manage outdoor events?", a: "Yes, we manage both indoor and outdoor events with weather backup plans." }],
    reviews_data: [{ n: "Preethi S.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Our anniversary event was perfect. Every detail handled." }, { n: "Vijayalakshmi R.", c: "#dc2626", r: 4, d: "2025-02-22", t: "Very organized team, event ran smoothly." }, { n: "Aditya M.", c: "#059669", r: 5, d: "2025-02-08", t: "Excellent coordination, guests loved it!" }]
  },
  "wedding planning": {
    title: "Wedding Planning", sub: "Your dream wedding, perfectly planned & executed.", cat: "Events", duration: "Multi-day", phone: "9876543215", rating: 4.9, reviews: 312, booked: "400+",
    about: "Complete wedding planning from engagement to reception. Our experienced planners coordinate venue, catering, décor, photography, entertainment, and guest management to make your special day flawless.",
    steps: ["Initial consultation & vision meeting", "Vendors, venue & décor finalized", "Rehearsal & pre-wedding coordination", "Wedding day full management"],
    includes: ["Venue selection & booking", "Catering coordination", "Floral décor & stage design", "Photography & videography booking", "Entertainment coordination", "Guest management & logistics", "Budget tracking"],
    excludes: ["Venue rental cost", "Catering food cost", "Honeymoon planning"],
    plans: [{ name: "Intimate", price: "₹4999", desc: "Up to 50 guests", popular: false }, { name: "Standard", price: "₹14999", desc: "50-200 guests", popular: true }, { name: "Grand", price: "₹29999+", desc: "200+ guests, full luxury", popular: false }],
    faq: [{ q: "Can we customize the package?", a: "Absolutely — every wedding is unique and we create a fully custom plan for you." }, { q: "Do you work with any venue?", a: "Yes, plus we have preferred venue partnerships for better rates." }],
    reviews_data: [{ n: "Lavanya K.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Our wedding was absolutely magical. Every detail was perfect!" }, { n: "Rohit P.", c: "#dc2626", r: 5, d: "2025-02-20", t: "Best wedding planners we've worked with. Stress-free experience." }, { n: "Swetha D.", c: "#059669", r: 5, d: "2025-02-02", t: "Dream wedding made real. Thank you so much!" }]
  },
  "birthday party": {
    title: "Birthday Party", sub: "Magical birthday celebrations for all ages.", cat: "Events", duration: "3-5 hrs", phone: "9876543215", rating: 4.8, reviews: 289, booked: "450+",
    about: "Memorable birthday party planning and setup for kids and adults. From themed decorations to cake coordination, we create the perfect atmosphere for your special day.",
    steps: ["Book and share your theme preference", "Decorations and setup team assigned", "Full setup completed before guests arrive", "Cleanup done after the party"],
    includes: ["Venue decoration & theme setup", "Balloon arrangements & arches", "Backdrop & photo booth", "Cake table decoration", "Return gifts setup (optional)", "Post-party cleanup"],
    excludes: ["Cake & food supply", "Venue rental", "Entertainer/DJ (separate service)"],
    plans: [{ name: "Basic Décor", price: "₹1999", desc: "Standard birthday decoration", popular: false }, { name: "Standard Party", price: "₹3499", desc: "Full theme party setup", popular: true }, { name: "Premium Theme", price: "₹5999", desc: "Premium props & full setup", popular: false }],
    faq: [{ q: "Do you do kids' themed parties?", a: "Yes! Superhero, Princess, Unicorn, Minions, Dinosaur — we do all popular themes." }, { q: "How early should I book?", a: "At least 3-5 days in advance for best availability." }],
    reviews_data: [{ n: "Asha T.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "My daughter's party was stunning! Kids loved the unicorn theme." }, { n: "Nikhil B.", c: "#dc2626", r: 5, d: "2025-02-20", t: "Perfect setup, exactly what we asked for." }, { n: "Roshni V.", c: "#059669", r: 4, d: "2025-02-05", t: "Great decoration, very creative team." }]
  },
  "catering": {
    title: "Catering Service", sub: "Fresh, delicious food for events of all sizes.", cat: "Events", duration: "Varies", phone: "9876543215", rating: 4.7, reviews: 267, booked: "400+",
    about: "Professional catering for weddings, birthdays, corporate events, and family gatherings. Our experienced chefs prepare fresh, flavorful food with customizable menus for any occasion.",
    steps: ["Consult & finalize menu", "Chef team assigned to your event", "Fresh food prepared & setup on event day", "Service completed, area cleaned up"],
    includes: ["Menu planning & customization", "Fresh food preparation", "Setup, serving & presentation", "Serving staff on-site", "Crockery & cutlery", "Post-event kitchen cleanup"],
    excludes: ["Venue rental", "Alcohol supply", "Tent/furniture rental"],
    plans: [{ name: "Snacks & Tea", price: "₹299/head", desc: "Light refreshments per person", popular: false }, { name: "Full Meal Veg", price: "₹599/head", desc: "Complete veg meal per person", popular: true }, { name: "Full Meal Non-Veg", price: "₹799/head", desc: "Complete non-veg meal/person", popular: false }],
    faq: [{ q: "What cuisines do you offer?", a: "North Indian, South Indian, Chinese, Continental. Custom menus available." }, { q: "What is the minimum order?", a: "Minimum 20 persons for full catering service." }],
    reviews_data: [{ n: "Bharani S.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Food was excellent! Guests couldn't stop complimenting." }, { n: "Keerthi N.", c: "#dc2626", r: 5, d: "2025-02-22", t: "Very professional, food arrived hot and fresh." }, { n: "Senthil M.", c: "#059669", r: 4, d: "2025-02-08", t: "Great variety, very good quality for the price." }]
  },
  "dj music": {
    title: "DJ & Music", sub: "High-energy DJ sets for any event or celebration.", cat: "Events", duration: "4-8 hrs", phone: "9876543215", rating: 4.8, reviews: 201, booked: "320+",
    about: "Professional DJ and complete sound system service for parties, weddings, and corporate events. Our DJs read the room and deliver high-energy music experiences with top-of-the-line equipment.",
    steps: ["Share your event type & music preferences", "DJ assigned, equipment setup done before guests arrive", "Live DJ performance for your event duration", "Teardown and cleanup after event"],
    includes: ["Professional licensed DJ", "Full sound system setup", "Lighting & laser rig", "Playlist customization", "On-the-spot requests", "Setup & teardown"],
    excludes: ["Venue power arrangement", "Stage/tent setup", "MC services (add-on)"],
    plans: [{ name: "4-Hour Set", price: "₹2499", desc: "4 hours DJ + sound system", popular: true }, { name: "6-Hour Set", price: "₹3499", desc: "6 hours DJ + full lighting", popular: false }, { name: "Full Night", price: "₹4999", desc: "8 hours + premium lighting", popular: false }],
    faq: [{ q: "Can we request specific songs?", a: "Yes, share a playlist before the event. On-the-spot requests are also taken." }, { q: "Do you provide lighting?", a: "Yes, DJ lights and laser effects are included in all packages." }],
    reviews_data: [{ n: "Rahul D.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Dance floor was packed all night! Amazing DJ!" }, { n: "Ananya S.", c: "#dc2626", r: 5, d: "2025-02-22", t: "Perfect music selection, everyone loved it." }, { n: "DJ Karthik", c: "#059669", r: 5, d: "2025-02-08", t: "Best setup I've seen for the price point." }]
  },
  "decoration": {
    title: "Decoration", sub: "Creative venue & stage decoration for any event.", cat: "Events", duration: "3-6 hrs", phone: "9876543215", rating: 4.8, reviews: 234, booked: "380+",
    about: "Creative stage and venue decoration to make any event visually stunning. From elegant floral arrangements to themed balloon art, our decorators transform any space into a beautiful event venue.",
    steps: ["Share theme/reference images at booking", "Design finalized with you a day before", "Decoration team sets up 2-3 hours before event", "Photo-ready setup handed over before guests arrive"],
    includes: ["Theme concept & design", "Stage/focal point decoration", "Balloon art & arches", "Floral arrangements", "Fairy lights & LED setup", "Photo backdrop"],
    excludes: ["Furniture/tent rental", "Catering tables", "Sound/DJ setup"],
    plans: [{ name: "Basic", price: "₹1499", desc: "Simple decoration setup", popular: false }, { name: "Standard", price: "₹2999", desc: "Full theme decoration", popular: true }, { name: "Premium", price: "₹5999+", desc: "Grand floral + LED setup", popular: false }],
    faq: [{ q: "Can we share reference images?", a: "Yes, we encourage sharing references — our team will match your vision as closely as possible." }, { q: "How early do decorators arrive?", a: "Usually 2-3 hours before the event to ensure everything is perfect." }],
    reviews_data: [{ n: "Sudha K.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "The venue looked absolutely stunning! Beyond our expectations." }, { n: "Pranav M.", c: "#dc2626", r: 5, d: "2025-02-20", t: "Creative and beautiful work, guests were amazed." }, { n: "Nithya R.", c: "#059669", r: 4, d: "2025-02-05", t: "Good decoration, very professional team." }]
  },
  "corporate event": {
    title: "Corporate Events", sub: "Professional event management for businesses.", cat: "Events", duration: "1-3 days", phone: "9876543215", rating: 4.8, reviews: 187, booked: "250+",
    about: "End-to-end corporate event management for conferences, product launches, team outings, and award nights. We handle all logistics, AV setup, branding, catering, and guest registration so your team can focus on the agenda.",
    steps: ["Briefing call to understand event objectives", "Venue, AV, vendors & agenda coordinated", "Full setup & tech check on event day", "Day-of management & post-event summary"],
    includes: ["Venue booking & coordination", "AV & PA system setup", "Branding, banners & signage", "Catering coordination", "Guest registration system", "Post-event report & summary"],
    excludes: ["International event logistics", "Film production", "Legal & compliance services"],
    plans: [{ name: "Small (50 pax)", price: "₹5999", desc: "Seminar or team event", popular: false }, { name: "Conference (200 pax)", price: "₹14999", desc: "Full conference management", popular: true }, { name: "Summit (500+ pax)", price: "₹34999+", desc: "Large-scale corporate summit", popular: false }],
    faq: [{ q: "Do you handle virtual events?", a: "Yes, we manage hybrid and fully virtual events including live streaming and webinars." }, { q: "Can you source speakers?", a: "Yes, we have a network of industry speakers and MCs for corporate events." }],
    reviews_data: [{ n: "CEO Vikram", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Our product launch was flawless. Every detail handled professionally." }, { n: "HR Ananya", c: "#0891b2", r: 5, d: "2025-02-18", t: "Best corporate event company we've partnered with." }, { n: "Ops Suresh", c: "#059669", r: 4, d: "2025-02-02", t: "Great coordination, minor tech hiccup but resolved instantly." }]
  },
  "photography": {
    title: "Photography", sub: "Professional photography & videography for events.", cat: "Events", duration: "4-10 hrs", phone: "9876543215", rating: 4.9, reviews: 298, booked: "450+",
    about: "Professional photography and videography for weddings, birthdays, corporate events, and portraits. Our photographers capture every moment with creative artistry and deliver beautifully edited galleries.",
    steps: ["Book and share event details & preferences", "Photographer assigned & briefed on requirements", "Photography & videography during the event", "Edited gallery delivered within 7 days"],
    includes: ["Professional DSLR/mirrorless camera", "Full event coverage", "Same-day preview shots (10 photos)", "High-resolution edited photos", "Private online gallery", "Print-ready files"],
    excludes: ["Printed photo albums (add-on)", "Drone photography (add-on)", "Live streaming"],
    plans: [{ name: "4-Hour Coverage", price: "₹3999", desc: "Half-day event coverage", popular: false }, { name: "Full Day", price: "₹6999", desc: "8-hour full event coverage", popular: true }, { name: "Wedding 2-Day", price: "₹14999", desc: "Complete wedding photography", popular: false }],
    faq: [{ q: "How long does editing take?", a: "Edited photos delivered within 7 working days. Rush delivery available at extra cost." }, { q: "Do you shoot video too?", a: "Yes, videography and reels can be added to any package." }],
    reviews_data: [{ n: "Gayathri M.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Photos were stunning! Captured every precious moment beautifully." }, { n: "Aakash P.", c: "#dc2626", r: 5, d: "2025-02-22", t: "Very creative photographer, went beyond expectations." }, { n: "Tanya S.", c: "#059669", r: 5, d: "2025-02-08", t: "Editing quality was excellent, delivered on time." }]
  },
  "door repair": {
    title: "Door Repair", sub: "Fix door alignment, hinges & locks with ease.", cat: "Carpentry", duration: "1-2 hrs", phone: "9876543216", rating: 4.7, reviews: 167, booked: "260+",
    about: "Expert door repair and alignment by skilled carpenters. Whether your door is sagging, sticking, squeaking, or has broken hinges or locks — we fix it quickly with quality fittings.",
    steps: ["Book your door repair slot", "Carpenter arrives and inspects the door", "Hinge replacement, planing, lock repair done", "Door tested for smooth, secure operation"],
    includes: ["Door inspection & assessment", "Hinge/pin replacement", "Door planing & alignment", "Lock & handle repair", "Frame adjustment", "Hardware check"],
    excludes: ["New door supply & installation", "Civil/masonry frame work", "Sliding door track replacement"],
    plans: [{ name: "Basic Repair", price: "₹399", desc: "Minor fix — hinge/alignment", popular: true }, { name: "Full Overhaul", price: "₹799", desc: "Complete door restoration", popular: false }, { name: "New Installation", price: "₹1499+", desc: "New door fitting", popular: false }],
    faq: [{ q: "Can you fix both wooden & metal doors?", a: "Yes, we handle wooden, steel, and aluminum doors including sliding and folding types." }, { q: "What if the door frame is damaged?", a: "Minor frame repairs are included. Major structural frame damage may need masonry work." }],
    reviews_data: [{ n: "Shankar B.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Door that was stuck for months fixed in 30 minutes!" }, { n: "Revathi D.", c: "#0891b2", r: 4, d: "2025-02-20", t: "Good work, replaced the hinges properly." }, { n: "Mani K.", c: "#059669", r: 5, d: "2025-02-05", t: "Very skilled carpenter, professional service." }]
  },
  "furniture repair": {
    title: "Furniture Repair", sub: "Fix broken joints, surfaces & hardware on any furniture.", cat: "Carpentry", duration: "1-3 hrs", phone: "9876543216", rating: 4.7, reviews: 189, booked: "290+",
    about: "Skilled furniture repair for wooden, MDF, and engineered wood furniture. We re-glue joints, repair damaged surfaces, replace hardware, and restore the look and function of tables, chairs, sofas, and cabinets.",
    steps: ["Book your furniture repair slot", "Carpenter assesses the damage", "Joints re-glued, surfaces repaired, hardware replaced", "Polish touch-up and item tested for stability"],
    includes: ["Joint re-gluing & reinforcing", "Surface crack & dent repair", "Drawer slider replacement", "Hardware replacement", "Polish touch-up", "Stability testing"],
    excludes: ["Full furniture re-polish", "Upholstery/cushion work", "Structural frame replacement"],
    plans: [{ name: "Single Item", price: "₹599", desc: "One piece of furniture", popular: true }, { name: "Up to 3 Items", price: "₹1299", desc: "Table + chairs or similar", popular: false }, { name: "Full Set Restore", price: "₹2499", desc: "Dining set or bedroom set", popular: false }],
    faq: [{ q: "Do you repair sofa frames?", a: "Yes, wooden sofa frames. Upholstery replacement is a separate service." }, { q: "Can you repair IKEA furniture?", a: "Yes, we repair all types including flat-pack engineered wood furniture." }],
    reviews_data: [{ n: "Babu R.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Dining table fixed perfectly, joints are rock solid now!" }, { n: "Chitra N.", c: "#0891b2", r: 4, d: "2025-02-18", t: "Good repair work, took a bit longer but great result." }, { n: "Murugan T.", c: "#059669", r: 5, d: "2025-02-02", t: "Excellent carpenter, very skilled and professional." }]
  },
  "wardrobe": {
    title: "Wardrobe Installation", sub: "Professional wardrobe & cupboard assembly & fitting.", cat: "Carpentry", duration: "3-6 hrs", phone: "9876543216", rating: 4.7, reviews: 156, booked: "240+",
    about: "Expert wardrobe assembly and installation for all types — 2-door, 3-door, sliding, and built-in. We measure, level, wall-mount, assemble, and align for perfect fit and smooth operation.",
    steps: ["Book your installation slot", "Carpenter measures and marks the wall", "Assembly & wall mounting done precisely", "Handles, latches & shelves fitted, alignment checked"],
    includes: ["Wall measurement & marking", "Full assembly from flat-pack", "Wall mounting & anchoring", "Handle & latch installation", "Shelf fitting", "Alignment & level check"],
    excludes: ["Wardrobe purchase", "Electrical fittings inside wardrobe", "Loft/overhead storage"],
    plans: [{ name: "2-Door Wardrobe", price: "₹999", desc: "Standard 2-door assembly", popular: true }, { name: "3-Door Wardrobe", price: "₹1499", desc: "3-door or combination unit", popular: false }, { name: "Sliding Wardrobe", price: "₹1999", desc: "Sliding door wardrobe", popular: false }],
    faq: [{ q: "Do I need to buy the wardrobe?", a: "Yes, you provide the wardrobe. We assemble and install it. We can assist with purchase recommendations." }, { q: "How long does installation take?", a: "A standard 2-door wardrobe takes 2-3 hours. Larger wardrobes take 4-6 hours." }],
    reviews_data: [{ n: "Janaki S.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Wardrobe installed perfectly, slides so smoothly!" }, { n: "Selvam K.", c: "#0891b2", r: 4, d: "2025-02-20", t: "Good work, very careful with the assembly." }, { n: "Brinda M.", c: "#059669", r: 5, d: "2025-02-05", t: "Excellent carpenter, very tidy and professional." }]
  },
  "custom furniture": {
    title: "Custom Furniture", sub: "Made-to-order wooden furniture for your exact space.", cat: "Carpentry", duration: "3-7 days", phone: "9876543216", rating: 4.8, reviews: 134, booked: "180+",
    about: "Handcrafted custom furniture made to your exact dimensions and specifications. Choose from teak, sheesham, engineered wood, or MDF. Perfect for TV units, beds, dining tables, shelves, and more.",
    steps: ["Consultation: measurements & design finalized", "Wood type, finish & hardware selected", "Skilled carpentry in workshop over 5-7 days", "Delivery, installation & final inspection"],
    includes: ["Measurement & design consultation", "Wood type selection & procurement", "Skilled carpentry & assembly", "Chosen polish/paint finish", "Home delivery & installation", "1-year craftsmanship warranty"],
    excludes: ["Glass inserts supply", "Upholstery", "Electrical fittings in furniture"],
    plans: [{ name: "Small Item", price: "₹1999", desc: "Stool, shelf, side table", popular: false }, { name: "Medium Item", price: "₹4999", desc: "TV unit, coffee table, desk", popular: true }, { name: "Large Item", price: "₹9999+", desc: "Wardrobe, bed, dining set", popular: false }],
    faq: [{ q: "Can we choose the wood type?", a: "Yes — teak, sheesham, engineered wood, and MDF are available. We'll guide based on your budget and use." }, { q: "How long does it take?", a: "5-7 working days from design approval to delivery and installation." }],
    reviews_data: [{ n: "Subbiah R.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Custom TV unit is exactly what I imagined. Perfect fit!" }, { n: "Malathi V.", c: "#0891b2", r: 5, d: "2025-02-18", t: "Beautiful quality, very skilled craftsmen." }, { n: "Perumal D.", c: "#059669", r: 4, d: "2025-02-02", t: "Good quality, slight delay but worth the wait." }]
  },
  "exterior painting": {
    title: "Exterior Painting", sub: "Weather-resistant exterior painting for lasting beauty.", cat: "Painting", duration: "2-5 days", phone: "9876543217", rating: 4.7, reviews: 189, booked: "280+",
    about: "Complete exterior house painting using premium weather-resistant paints. We prepare surfaces, fill cracks, apply primer and two finish coats, and leave your home looking fresh and well-protected.",
    steps: ["Site visit for surface assessment & quotation", "Surface prep: cleaning, crack filling, primer", "Two coats of exterior paint applied", "Edge finishing, cleanup & inspection"],
    includes: ["Surface preparation & cleaning", "Crack filling & patch work", "Primer coat", "2 coats of exterior weather paint", "Edge & trim finishing", "Post-work cleanup"],
    excludes: ["Paint supply if premium brand chosen", "Scaffolding for very tall buildings", "Interior painting"],
    plans: [{ name: "Up to 500 sq ft", price: "₹2999", desc: "Compact home exterior", popular: false }, { name: "500-1500 sq ft", price: "₹5999", desc: "Standard house exterior", popular: true }, { name: "Full Bungalow", price: "₹14999+", desc: "Large bungalow exterior", popular: false }],
    faq: [{ q: "Which brands do you use?", a: "Asian Paints, Berger, and Nerolac exterior grade as standard. Other brands on request." }, { q: "How long does exterior paint last?", a: "Quality exterior paint lasts 5-7 years with proper surface preparation." }],
    reviews_data: [{ n: "Palani S.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "House looks brand new! Excellent prep and finish work." }, { n: "Vimala K.", c: "#0891b2", r: 4, d: "2025-02-20", t: "Very professional team, clean and tidy work." }, { n: "Sivakumar R.", c: "#059669", r: 5, d: "2025-02-05", t: "Best painters we've hired. Great quality." }]
  },
  "wood polish": {
    title: "Wood Polishing", sub: "Restore the beauty of your doors & furniture.", cat: "Painting", duration: "2-4 hrs", phone: "9876543217", rating: 4.7, reviews: 156, booked: "230+",
    about: "Professional wood polishing and refinishing for doors, window frames, and furniture. We sand away old polish, apply quality new polish, and buff to a smooth, durable finish that restores natural wood beauty.",
    steps: ["Book your wood polish slot", "Painter sands & cleans the wood surface", "New polish applied in layers with drying time", "Final buffing & protective coat applied"],
    includes: ["Surface sanding", "Old polish removal", "Primer/base coat", "New polish application", "Buffing & smoothing", "Protective top coat"],
    excludes: ["Complete wood replacement", "Upholstery work", "Lacquer finish (add-on)"],
    plans: [{ name: "Per Door", price: "₹599", desc: "Both sides of one door", popular: false }, { name: "Up to 5 Doors", price: "₹1499", desc: "5 doors polished", popular: true }, { name: "Full Home", price: "₹3999+", desc: "All woodwork in the home", popular: false }],
    faq: [{ q: "How long does wood polish last?", a: "2-4 years depending on sun exposure, usage, and maintenance." }, { q: "Can you match the existing color?", a: "Yes, we match the existing shade or can suggest new wood tones." }],
    reviews_data: [{ n: "Kumaran T.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Doors look brand new! Excellent polishing work." }, { n: "Vasantha S.", c: "#0891b2", r: 4, d: "2025-02-18", t: "Good quality polish, very neat work." }, { n: "Jayakumar N.", c: "#059669", r: 5, d: "2025-02-02", t: "Professional team, beautiful finish." }]
  },
  "paint removal": {
    title: "Paint Removal", sub: "Remove old peeling paint for a fresh surface.", cat: "Painting", duration: "1-3 hrs", phone: "9876543217", rating: 4.6, reviews: 123, booked: "180+",
    about: "Effective removal of old, peeling, or flaking paint from walls and surfaces. We scrape, sand, and chemically strip where needed — leaving a clean, smooth surface ready for fresh painting.",
    steps: ["Book your paint removal slot", "Painter assesses the wall condition", "Scraping, sanding & stripping done", "Surface smoothed & dust cleaned up"],
    includes: ["Manual scraping", "Machine sanding", "Chemical stripping (where needed)", "Surface smoothing", "Dust & debris cleanup", "Ready-to-paint surface"],
    excludes: ["New painting (separate service)", "Deep crack repair", "Waterproofing"],
    plans: [{ name: "Per Room", price: "₹999", desc: "Up to 400 sq ft per room", popular: true }, { name: "2-3 Rooms", price: "₹1999", desc: "2-3 rooms paint removal", popular: false }, { name: "Full Home", price: "₹3499", desc: "Entire home paint removal", popular: false }],
    faq: [{ q: "Is removal always necessary before repainting?", a: "If paint is peeling or flaking, removal is essential for a smooth, long-lasting new coat." }, { q: "Is it dusty/messy?", a: "Yes, there will be dust. We lay down sheets and clean up thoroughly after." }],
    reviews_data: [{ n: "Thillai R.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Walls prepared perfectly, new paint looks amazing on top." }, { n: "Kamachi V.", c: "#0891b2", r: 4, d: "2025-02-20", t: "Good work, very thorough cleaning after." }, { n: "Arivoli M.", c: "#059669", r: 4, d: "2025-02-05", t: "Efficient team, walls are very smooth now." }]
  },
  "wall painting": {
    title: "Wall Painting", sub: "Interior & exterior painting for a refreshed space.", cat: "Painting", duration: "1-3 days", phone: "9876543217", rating: 4.8, reviews: 312, booked: "500+",
    about: "Smooth, even wall painting for interior and exterior surfaces by experienced painters. We cover and protect furniture, prepare walls, apply primer and finish coats, and leave your space looking fresh and vibrant.",
    steps: ["Furniture covered & wall surface prepared", "Primer coat applied & dried", "2 finish coats painted with edge finishing", "Touch-ups done & cleanup completed"],
    includes: ["Furniture & floor covering", "Wall cleaning & preparation", "Primer coat", "2 finish coats of your chosen color", "Edge & trim finishing", "Post-paint cleanup"],
    excludes: ["Paint supply if premium brand", "Texture/special effects finish", "Ceiling painting (add-on)"],
    plans: [{ name: "1 Room", price: "₹1499", desc: "Up to 400 sq ft", popular: false }, { name: "2 BHK Interior", price: "₹5999", desc: "Full 2BHK interior painting", popular: true }, { name: "3 BHK Interior", price: "₹8999", desc: "Full 3BHK interior painting", popular: false }],
    faq: [{ q: "Can I choose my own color?", a: "Yes, any color from any brand. We bring swatches and mix custom shades." }, { q: "Do I need to move furniture?", a: "We cover and protect all furniture. Moving heavy items helps us work faster." }],
    reviews_data: [{ n: "Chellamuthu D.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Walls look stunning! Very even and clean finish." }, { n: "Pavithra K.", c: "#0891b2", r: 5, d: "2025-02-22", t: "Excellent painters, no drips or marks anywhere." }, { n: "Sekar V.", c: "#059669", r: 4, d: "2025-02-08", t: "Great work, completed on time." }]
  },
  "wall putty": {
    title: "Wall Putty", sub: "Smooth wall finishing before painting for best results.", cat: "Painting", duration: "1-2 days", phone: "9876543217", rating: 4.7, reviews: 145, booked: "210+",
    about: "Expert wall putty application for a flawlessly smooth surface before painting. Two coats of premium putty are applied, dried, and sanded to fill minor cracks and give a perfectly even base for a premium paint finish.",
    steps: ["Surface cleaned & dust removed", "First putty coat applied & allowed to dry", "Second coat applied & sanded smooth", "Surface ready for painting handed over"],
    includes: ["Surface cleaning", "First putty coat", "Drying time (12-24 hrs)", "Second putty coat", "Machine sanding & smoothing", "Ready-to-paint finish"],
    excludes: ["Painting (separate service)", "Deep crack or waterproofing repair", "Ceiling work (add-on)"],
    plans: [{ name: "Per Room", price: "₹1999", desc: "Up to 400 sq ft", popular: false }, { name: "2 BHK", price: "₹6999", desc: "Complete 2BHK putty work", popular: true }, { name: "3 BHK", price: "₹9999", desc: "Complete 3BHK putty work", popular: false }],
    faq: [{ q: "Is putty necessary before painting?", a: "Yes, putty fills cracks and uneven surfaces, giving a much smoother paint finish." }, { q: "How long does putty take to dry?", a: "Each coat needs 12-24 hours. Full putty work takes 1-2 days." }],
    reviews_data: [{ n: "Muniraj S.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "Walls are perfectly smooth now, paint finish is superb!" }, { n: "Rajathi K.", c: "#0891b2", r: 4, d: "2025-02-18", t: "Good quality putty work, very neat." }, { n: "Palanivel T.", c: "#059669", r: 5, d: "2025-02-02", t: "Excellent finish, very professional team." }]
  }
};

// ── GLOBALS ───────────────────────────────────────────────────────────────────
let selectedRating = 5;
let selectedPlan = 0;

// ── INIT ──────────────────────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  const name = (localStorage.getItem("serviceName") || "home cleaning").toLowerCase().trim();
  const price = localStorage.getItem("servicePrice") || "₹799";
  const img = localStorage.getItem("serviceImg") || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200";
  const d = SD[name] || SD["home cleaning"];

  // HERO
  document.getElementById("heroImg").src = img;
  document.getElementById("heroBadge").textContent = d.cat;
  document.getElementById("heroTitle").textContent = d.title;
  document.getElementById("heroSub").textContent = d.sub;
  document.getElementById("heroPrice").textContent = price;
  document.getElementById("heroRating").textContent = "★ Be the first to review";

  // Info pills
  document.getElementById("pillDuration").textContent = d.duration;

  // CTA & page text
  document.getElementById("ctaBookBtn").textContent = `Book Now — ${price}`;
  document.getElementById("ctaSub").textContent = `Get a verified ${d.title.toLowerCase()} professional at your doorstep.`;
  document.getElementById("faqSub").textContent = `Common questions about our ${d.title.toLowerCase()} service.`;

  // Modal
  document.getElementById("modalTitle").textContent = d.title;
  document.getElementById("modalPrice").innerHTML = `Starting at <strong>${price}</strong>`;
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("bDate").setAttribute("min", today);

  // About
  document.getElementById("aboutText").textContent = d.about;

  // Steps
  const sl = document.getElementById("stepsList");
  d.steps.forEach((s, i) => {
    const div = document.createElement("div");
    div.className = "step-row";
    div.innerHTML = `<div class="step-num">0${i + 1}</div><div class="step-text">${s}</div>`;
    sl.appendChild(div);
  });

  // Includes
  const il = document.getElementById("includeList");
  d.includes.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    il.appendChild(li);
  });

  // Excludes
  const el = document.getElementById("excludeList");
  d.excludes.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    el.appendChild(li);
  });

  // Plans
  const pg = document.getElementById("plansGrid");
  const mr = document.getElementById("modalPlanRow");
  d.plans.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "plan-card" + (p.popular ? " popular" : "") + (i === 1 ? " selected" : "");
    if (p.popular) card.innerHTML = `<div class="popular-badge">★ MOST POPULAR</div>`;
    card.innerHTML += `<div class="plan-name">${p.name}</div><div class="plan-price">${p.price}</div><div class="plan-desc">${p.desc}</div>`;
    const btn = document.createElement("button");
    btn.className = "plan-btn";
    btn.textContent = p.popular ? "Get Started" : "Select Plan";
    btn.onclick = (e) => { e.stopPropagation(); selectPlan(i); openBooking(); };
    card.appendChild(btn);
    card.onclick = () => selectPlan(i);
    pg.appendChild(card);
    const pill = document.createElement("button");
    pill.className = "plan-pill" + (i === 1 ? " active" : "");
    pill.textContent = `${p.name} — ${p.price}`;
    pill.onclick = () => selectModalPlan(i);
    mr.appendChild(pill);
  });
  selectedPlan = 1;

  // Reviews — show empty state for new website
  document.getElementById("reviewsEmpty").style.display = "block";
  document.getElementById("reviewsGrid").style.display = "none";

  // Star picker default
  updateStarPicker(5);

  // FAQ
  const fl = document.getElementById("faqList");
  d.faq.forEach(f => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `<button class="faq-q" onclick="toggleFaq(this)">${f.q}<span class="faq-arrow">&#8964;</span></button><div class="faq-a">${f.a}</div>`;
    fl.appendChild(item);
  });
});

function renderStars(n) {
  let s = ""; for (let i = 1; i <= 5; i++) s += i <= Math.round(n) ? "★" : "☆"; return s;
}

function selectPlan(i) {
  document.querySelectorAll(".plan-card").forEach((c, j) => {
    c.classList.toggle("selected", j === i);
  });
  selectedPlan = i;
  selectModalPlan(i);
}

function selectModalPlan(i) {
  document.querySelectorAll(".plan-pill").forEach((p, j) => {
    p.classList.toggle("active", j === i);
  });
  selectedPlan = i;
}

function toggleFaq(btn) {
  const a = btn.nextElementSibling, open = btn.classList.contains("open");
  document.querySelectorAll(".faq-q").forEach(b => b.classList.remove("open"));
  document.querySelectorAll(".faq-a").forEach(a => a.classList.remove("open"));
  if (!open) { btn.classList.add("open"); a.classList.add("open"); }
}

function setRating(n) { selectedRating = n; updateStarPicker(n); }
function updateStarPicker(n) {
  document.querySelectorAll("#starPicker span").forEach((s, i) => {
    s.classList.toggle("active", i < n);
  });
}

async function submitReview() {
  const name = document.getElementById("rvName").value.trim();
  const text = document.getElementById("rvText").value.trim();
  if (!name || !text) { alert("Please enter your name and review."); return; }
  const service = localStorage.getItem("serviceName") || "Service";

  try {
    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookingReference: '',
        serviceName: service.replace(/\b\w/g, c => c.toUpperCase()),
        reviewerName: name,
        rating: selectedRating,
        reviewText: text,
        tipAmount: 0,
        professionalName: ''
      })
    });

    if (response.ok) {
      const today = new Date().toISOString().split("T")[0];
      const colors = ["#4f46e5", "#0891b2", "#059669", "#dc2626", "#7c3aed"];
      const c = colors[Math.floor(Math.random() * colors.length)];
      const card = document.createElement("div");
      card.className = "rv-card";
      card.style.border = "2px solid #4f46e5";
      card.innerHTML = `<div class="rv-head"><div class="rv-avatar" style="background:${c}">${name.charAt(0).toUpperCase()}</div><div><div class="rv-name">${name}</div><div class="rv-date">${today}</div></div></div><div class="rv-stars">${renderStars(selectedRating)}</div><p class="rv-text">${text}</p><div class="rv-helpful">👍 Helpful</div>`;
      const rg2 = document.getElementById("reviewsGrid"); rg2.prepend(card); rg2.style.display = "grid"; document.getElementById("reviewsEmpty").style.display = "none";
      document.getElementById("rvName").value = "";
      document.getElementById("rvText").value = "";
      updateStarPicker(5); selectedRating = 5;
      showToast("✅ Review submitted! Thank you.");
    } else {
      alert("Failed to submit review. Please try again.");
    }
  } catch (error) {
    alert("An error occurred. Please try again.");
  }
}

function openBooking() {
  document.getElementById("modalBg").classList.add("show");
  document.getElementById("modal").classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeBooking() {
  document.getElementById("modalBg").classList.remove("show");
  document.getElementById("modal").classList.remove("show");
  document.body.style.overflow = "";
}

async function confirmBooking() {
  const name = document.getElementById("bName").value.trim();
  const phone = document.getElementById("bPhone").value.trim();
  const date = document.getElementById("bDate").value;
  const time = document.getElementById("bTime").value;
  const addr = document.getElementById("bAddr").value.trim();
  if (!name || !phone || !date) { alert("Please fill in Name, Phone and Date."); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) { alert("Please enter a valid 10-digit mobile number starting with 6-9."); return; }

  const submitBtns = document.querySelectorAll('.modal-btn');
  const submitBtn = submitBtns[submitBtns.length - 1]; // Assume the last one is confirm
  const originalText = submitBtn ? submitBtn.innerHTML : 'Confirm Booking';
  if (submitBtn) {
    submitBtn.innerHTML = 'Confirming...';
    submitBtn.disabled = true;
  }

  try {
    const pills = document.querySelectorAll(".plan-pill");
    const planText = pills[selectedPlan] ? pills[selectedPlan].textContent : "—";
    const service = localStorage.getItem("serviceName") || "Service";

    // Save for confirmation page
    localStorage.setItem("bookingName", name);
    localStorage.setItem("bookingPhone", phone);
    localStorage.setItem("bookingDate", date);
    localStorage.setItem("bookingTime", time);
    localStorage.setItem("bookingAddr", addr);
    localStorage.setItem("bookingPlan", planText);

    // Call API
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: name,
        customerPhone: phone,
        serviceName: service.replace(/\b\w/g, c => c.toUpperCase()),
        servicePrice: planText,
        bookingDate: date,
        timeSlot: time,
        address: addr
      })
    });

    if (!response.ok) throw new Error('Booking failed');
    const data = await response.json();
    const ref = data.booking?.ref || data.ref || "LSH-" + Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("bookingRef", ref);

    closeBooking();
    window.location.href = "bookings.html";
  } catch (error) {
    alert('Failed to create booking. Please try again.');
  } finally {
    if (submitBtn) {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  }
}

function callNow() {
  const service = localStorage.getItem("serviceName") || "service";
  document.getElementById("callNumber").textContent = "+91 99999 99999";
  document.getElementById("callService").textContent = service + " support";
  document.getElementById("callOverlay").classList.add("show");
}

function endCall() {
  document.getElementById("callOverlay").classList.remove("show");
  showToast("Call ended.");
}

function whatsappNow() {
  const service = localStorage.getItem("serviceName") || "service";
  const msg = encodeURIComponent("Hi! I am interested in booking " + service + " service. Please share more details.");
  window.open("https://wa.me/919999999999?text=" + msg, "_blank");
}

function goBack() { window.location.href = "services.html"; }

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 3000);
}

// ── NEW SERVICES: TEACHING & HEALTH ──────────────────────────
SD["home tutor"] = {
  title: "Home Tutor", sub: "Personal tutoring at your home for all subjects.", cat: "Teaching", duration: "1-2 hrs", phone: "9876543218",
  about: "Experienced home tutors for all subjects from Class 1 to 12, competitive exams, and graduation. Our tutors come to your home and teach at your child's pace with personalised attention and a structured study plan.",
  steps: ["Share subject, class & preferred timing", "A matching tutor is assigned to you", "First demo class conducted", "Regular sessions begin as scheduled"],
  includes: ["Personalised teaching plan", "Homework help & doubt clearing", "Test preparation", "Weekly progress report", "Flexible scheduling", "Free demo class"],
  excludes: ["Study materials & books", "Exam registration fees", "Group tuition sessions"],
  plans: [{ name: "Primary (1-5)", price: "₹299/hr", desc: "Class 1 to 5 all subjects", popular: false }, { name: "Secondary (6-10)", price: "₹399/hr", desc: "Class 6 to 10 all subjects", popular: true }, { name: "Higher (11-12)", price: "₹499/hr", desc: "Senior secondary & degree", popular: false }],
  faq: [{ q: "Which subjects do you cover?", a: "All subjects — Maths, Science, English, Social Studies, Commerce, and more." }, { q: "Can I get a demo class first?", a: "Yes, a free 30-minute demo class is available before confirming regular sessions." }],
  reviews_data: [{ n: "Kavitha R.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "My daughter's marks improved drastically. Excellent tutor!" }, { n: "Mohan S.", c: "#0891b2", r: 5, d: "2025-02-20", t: "Very patient and knowledgeable teacher." }, { n: "Ananya P.", c: "#059669", r: 4, d: "2025-02-05", t: "Good teaching style, my son loves the sessions." }]
};

SD["online tutor"] = {
  title: "Online Tutor", sub: "Live online classes & doubt clearing sessions.", cat: "Teaching", duration: "1 hr", phone: "9876543218",
  about: "Live one-on-one online tutoring from the comfort of your home. Our tutors use interactive whiteboards, screen sharing, and engaging teaching methods to make learning effective and convenient.",
  steps: ["Book your subject & preferred time", "Tutor sends you the meeting link", "Live interactive session via video call", "Session recording shared for revision"],
  includes: ["Live video sessions", "Interactive whiteboard", "Doubt clearing", "Recorded session link", "Study notes shared", "Flexible rescheduling"],
  excludes: ["Internet connection charges", "Device & accessories", "Study materials"],
  plans: [{ name: "Single Session", price: "₹199", desc: "1-hour one-time class", popular: false }, { name: "Weekly Pack", price: "₹699/wk", desc: "5 sessions per week", popular: true }, { name: "Monthly Pack", price: "₹2499/mo", desc: "20 sessions per month", popular: false }],
  faq: [{ q: "Which platform is used?", a: "Google Meet or Zoom — both are free to use. We'll share the link before each session." }, { q: "Can sessions be recorded?", a: "Yes, session recordings are shared so students can revise anytime." }],
  reviews_data: [{ n: "Riya M.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "Very convenient and effective. Better than offline tuition!" }, { n: "Karthik S.", c: "#0891b2", r: 4, d: "2025-02-18", t: "Good teacher, explains concepts very clearly." }, { n: "Priya T.", c: "#059669", r: 5, d: "2025-02-02", t: "My son cleared his board exams with great marks!" }]
};

SD["language classes"] = {
  title: "Language Classes", sub: "Learn English, Hindi, French & more at home.", cat: "Teaching", duration: "1 hr", phone: "9876543218",
  about: "Professional language classes for all ages. Learn spoken English, Hindi, French, German, Spanish, and more. Our tutors use conversational methods to build fluency quickly and confidently.",
  steps: ["Choose your language & current level", "Tutor assesses your proficiency", "Customised curriculum designed", "Regular classes begin at your schedule"],
  includes: ["Spoken & written language", "Grammar & vocabulary", "Pronunciation practice", "Conversation practice", "Study materials provided", "Progress assessment"],
  excludes: ["Certification exam fees", "Books & workbooks (optional)"],
  plans: [{ name: "Beginner", price: "₹249/hr", desc: "Starting from scratch", popular: false }, { name: "Intermediate", price: "₹299/hr", desc: "Improve your fluency", popular: true }, { name: "Advanced", price: "₹399/hr", desc: "Professional proficiency", popular: false }],
  faq: [{ q: "Which languages do you teach?", a: "English, Hindi, French, German, Spanish, Kannada, Tamil, and more on request." }, { q: "How long to become fluent?", a: "Basic fluency in spoken English takes about 2-3 months with regular daily practice." }],
  reviews_data: [{ n: "Divya K.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "My spoken English improved so much in just 2 months!" }, { n: "Ramesh P.", c: "#0891b2", r: 4, d: "2025-02-15", t: "Great teacher, very patient with beginners." }, { n: "Sowmya T.", c: "#059669", r: 5, d: "2025-02-01", t: "Excellent classes, would highly recommend." }]
};

SD["music classes"] = {
  title: "Music Classes", sub: "Guitar, keyboard, vocals & more at your home.", cat: "Teaching", duration: "1 hr", phone: "9876543218",
  about: "Learn music from experienced musicians at your home. We offer classes for guitar, keyboard, violin, vocals, tabla, and more — for beginners to advanced learners of all ages.",
  steps: ["Choose your instrument & preferred timing", "Tutor matched based on your instrument", "First assessment class done", "Regular lessons begin with structured curriculum"],
  includes: ["Instrument-specific training", "Music theory basics", "Practical exercises & songs", "Performance preparation", "Flexible scheduling", "Certificate after completion"],
  excludes: ["Instrument purchase", "Sheet music & books"],
  plans: [{ name: "Beginner", price: "₹349/hr", desc: "Learning from scratch", popular: false }, { name: "Intermediate", price: "₹449/hr", desc: "Improve your skills", popular: true }, { name: "Advanced", price: "₹599/hr", desc: "Professional level training", popular: false }],
  faq: [{ q: "Do I need to have an instrument?", a: "Yes, you need your own instrument. We can guide you on what to buy as a beginner." }, { q: "From what age can children start?", a: "Children as young as 5-6 years can start with basic keyboard or vocals." }],
  reviews_data: [{ n: "Arjun M.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "My guitar skills improved so much in 3 months!" }, { n: "Sneha R.", c: "#0891b2", r: 5, d: "2025-02-20", t: "Wonderful teacher, my daughter loves the classes." }, { n: "Vijay K.", c: "#059669", r: 4, d: "2025-02-05", t: "Very professional and structured lessons." }]
};

SD["doctor visit"] = {
  title: "Doctor Home Visit", sub: "Certified general physician at your doorstep.", cat: "Health", duration: "30-60 mins", phone: "9876543219",
  about: "Get a certified MBBS doctor at your home for consultations, fever, cold, infections, BP check, and general ailments. Avoid hospital queues — get quality medical care from the comfort of your home.",
  steps: ["Book your preferred time slot", "Doctor confirms your appointment", "Doctor arrives at your home with medical kit", "Prescription & health advice provided"],
  includes: ["Full physical examination", "Vital signs check (BP, temp, pulse, SpO2)", "Diagnosis & prescription", "Medical advice & follow-up plan", "Emergency referral if needed"],
  excludes: ["Lab tests & medicines", "Specialist consultation", "Surgery or procedures"],
  plans: [{ name: "General Consultation", price: "₹499", desc: "Basic checkup & prescription", popular: true }, { name: "Senior Citizen Care", price: "₹699", desc: "Extended visit for elderly patients", popular: false }, { name: "Follow-up Visit", price: "₹299", desc: "Follow-up for existing patients", popular: false }],
  faq: [{ q: "Are the doctors certified?", a: "Yes, all doctors are MBBS qualified and registered with the Medical Council of India." }, { q: "Do they bring medicines?", a: "Doctors provide prescription. Medicines need to be purchased from a pharmacy." }],
  reviews_data: [{ n: "Meena R.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Doctor arrived on time, very thorough checkup. Saved me a hospital trip!" }, { n: "Suresh K.", c: "#0891b2", r: 5, d: "2025-02-22", t: "Very professional, explained everything clearly." }, { n: "Geetha P.", c: "#059669", r: 4, d: "2025-02-08", t: "Very convenient for my elderly parents." }]
};

SD["nursing care"] = {
  title: "Nursing Care", sub: "Professional home nursing for patients & elderly.", cat: "Health", duration: "4-12 hrs", phone: "9876543219",
  about: "Trained and certified nurses for post-surgery care, elderly care, and patient monitoring at home. Our nurses ensure medical hygiene, medication management, and compassionate round-the-clock care.",
  steps: ["Share patient condition & care requirement", "Trained nurse assigned based on need", "Nurse arrives with necessary medical kit", "Daily care report shared with family"],
  includes: ["Vital signs monitoring", "Medication administration", "Wound dressing & care", "Patient hygiene assistance", "IV/injection support", "Daily health report"],
  excludes: ["Medicines & medical supplies", "Specialist treatment", "Physiotherapy sessions"],
  plans: [{ name: "Day Care (8 hrs)", price: "₹599", desc: "Daytime nursing support", popular: false }, { name: "Night Care (12 hrs)", price: "₹799", desc: "Overnight patient monitoring", popular: true }, { name: "24-Hour Care", price: "₹1299", desc: "Round-the-clock nursing", popular: false }],
  faq: [{ q: "Are nurses certified?", a: "Yes, all nurses are ANM/GNM certified with minimum 2 years of clinical experience." }, { q: "Can they handle post-surgery patients?", a: "Yes, our nurses are trained in post-surgical wound care and recovery monitoring." }],
  reviews_data: [{ n: "Lakshmi S.", c: "#4f46e5", r: 5, d: "2025-03-05", t: "The nurse was so caring with my mother after surgery." }, { n: "Ravi T.", c: "#0891b2", r: 5, d: "2025-02-18", t: "Post-surgery care was excellent. Very attentive." }, { n: "Priya M.", c: "#059669", r: 4, d: "2025-02-02", t: "Good service, gave us a lot of peace of mind." }]
};

SD["physiotherapy"] = {
  title: "Physiotherapy", sub: "Expert physiotherapy sessions at your home.", cat: "Health", duration: "1-2 hrs", phone: "9876543219",
  about: "Certified physiotherapists for pain relief, post-surgery recovery, stroke rehabilitation, and sports injuries — all at your home. Skip hospital visits and get professional therapy at your doorstep.",
  steps: ["Book and share your condition details", "Physiotherapist assesses your needs", "Customised therapy plan prepared", "Regular sessions conducted at home"],
  includes: ["Physical assessment", "Customised exercise plan", "Manual therapy", "Electrotherapy (if needed)", "Postural correction guidance", "Progress tracking"],
  excludes: ["Medical equipment purchase", "Medicines", "Surgery or specialist referral"],
  plans: [{ name: "Single Session", price: "₹699", desc: "One physiotherapy session", popular: false }, { name: "10 Sessions Pack", price: "₹5999", desc: "Complete recovery program", popular: true }, { name: "Monthly Plan", price: "₹9999/mo", desc: "Daily sessions for a month", popular: false }],
  faq: [{ q: "Which conditions do you treat?", a: "Back pain, knee pain, post-surgery recovery, stroke rehab, sports injuries, arthritis, and more." }, { q: "How many sessions are needed?", a: "Minor pain may need 4-6 sessions. Serious conditions may need more depending on recovery." }],
  reviews_data: [{ n: "Venkat R.", c: "#4f46e5", r: 5, d: "2025-03-08", t: "My back pain is completely gone after 8 sessions!" }, { n: "Saritha M.", c: "#0891b2", r: 5, d: "2025-02-20", t: "Post-fracture recovery was smooth with home physio." }, { n: "Arun K.", c: "#059669", r: 4, d: "2025-02-05", t: "Professional and very knowledgeable physiotherapist." }]
};

SD["lab test"] = {
  title: "Lab Test at Home", sub: "Blood tests & sample collection at your doorstep.", cat: "Health", duration: "15-30 mins", phone: "9876543219",
  about: "Get blood tests, urine tests, and other diagnostic samples collected at home by certified lab technicians. Reports are delivered digitally within 24 hours. No hospital visit required.",
  steps: ["Book the test & preferred time slot", "Lab technician arrives at your home", "Sample collected with sterile equipment", "Report delivered via WhatsApp/email within 24 hrs"],
  includes: ["Home sample collection", "Single-use sterile equipment", "All common blood tests", "Urine & stool tests", "Digital report delivery", "Doctor consultation on report (optional)"],
  excludes: ["Imaging tests (X-ray, MRI, CT scan)", "Specialist lab tests", "Medicines"],
  plans: [{ name: "Basic Health Check", price: "₹299", desc: "CBC, Blood sugar, Urine", popular: false }, { name: "Full Body Checkup", price: "₹799", desc: "20+ parameters tested", popular: true }, { name: "Senior Citizen Package", price: "₹999", desc: "30+ tests for elderly care", popular: false }],
  faq: [{ q: "How soon are reports available?", a: "Most reports ready within 24 hours. Urgent reports available in 4-6 hours at extra charge." }, { q: "Are the collection kits sterile?", a: "Yes, we use only single-use sterile needles and collection kits — completely safe." }],
  reviews_data: [{ n: "Padma K.", c: "#4f46e5", r: 5, d: "2025-03-10", t: "Very convenient! Report came in 6 hours on WhatsApp." }, { n: "Suresh N.", c: "#0891b2", r: 5, d: "2025-02-22", t: "Technician was very professional and gentle." }, { n: "Roopa V.", c: "#059669", r: 4, d: "2025-02-08", t: "Great service, avoided a long hospital queue!" }]
};

// ── BEAUTY SERVICES ───────────────────────────────────────────
SD["haircut"] = {
  title: "Haircut at Home", sub: "Professional haircut & styling at your doorstep.", cat: "Beauty", duration: "30-60 mins", phone: "9876543220",
  about: "Get a professional haircut and styling at the comfort of your home. Our trained beauticians bring all tools and equipment needed for a salon-quality haircut without stepping out.",
  steps: ["Book your preferred time slot", "Beautician arrives with all tools", "Haircut & styling done as per your preference", "Clean up done before leaving"],
  includes: ["Haircut as per choice", "Hair wash & blow dry", "Basic styling", "All tools & equipment brought", "Clean-up after service"],
  excludes: ["Hair colour or treatment", "Hair spa", "Premium styling products"],
  plans: [{ name: "Basic Cut", price: "₹199", desc: "Simple haircut & trim", popular: false }, { name: "Cut & Style", price: "₹349", desc: "Haircut with blow dry & styling", popular: true }, { name: "Kids Haircut", price: "₹149", desc: "Haircut for children", popular: false }],
  faq: [{ q: "Do you bring your own scissors and tools?", a: "Yes, beauticians bring all professional tools including scissors, combs, and blow dryer." }, { q: "Can I show a reference photo?", a: "Yes, you can show a reference photo and we will try our best to match the style." }],
  reviews_data: [{ n: "Priya R.", c: "#e91e8c", r: 5, d: "2025-03-10", t: "Amazing haircut at home! Saved so much time and the result was salon quality." }, { n: "Sneha M.", c: "#9c27b0", r: 5, d: "2025-02-22", t: "Very professional beautician, loved my new haircut!" }, { n: "Kavya T.", c: "#4f46e5", r: 4, d: "2025-02-08", t: "Good service, clean and tidy work." }]
};

SD["facial"] = {
  title: "Facial & Cleanup", sub: "Skin care & face treatment at your home.", cat: "Beauty", duration: "45-60 mins", phone: "9876543220",
  about: "Relax and rejuvenate with a professional facial and skin cleanup at home. Our beauticians use quality products to deep cleanse, hydrate, and brighten your skin — leaving you glowing without stepping out.",
  steps: ["Book your preferred time slot", "Beautician arrives with skin care products", "Skin type assessed before treatment", "Facial done and tips shared for aftercare"],
  includes: ["Face cleansing", "Steam treatment", "Blackhead removal", "Face massage", "Face pack application", "Moisturiser & toner"],
  excludes: ["Chemical peels", "Derma treatments", "Premium branded products (extra charge)"],
  plans: [{ name: "Basic Cleanup", price: "₹399", desc: "Deep cleanse & face pack", popular: false }, { name: "Gold Facial", price: "₹699", desc: "Gold facial with massage", popular: true }, { name: "Bridal Glow", price: "₹999", desc: "Premium glow facial treatment", popular: false }],
  faq: [{ q: "Which products do you use?", a: "We use standard quality skin care products. Premium branded products available at extra cost." }, { q: "Is it safe for sensitive skin?", a: "Yes, our beauticians check your skin type before starting and use appropriate products." }],
  reviews_data: [{ n: "Divya S.", c: "#e91e8c", r: 5, d: "2025-03-08", t: "My skin is glowing after the facial! Loved the at-home experience." }, { n: "Meena K.", c: "#9c27b0", r: 5, d: "2025-02-20", t: "Very relaxing and professional service." }, { n: "Pooja R.", c: "#4f46e5", r: 4, d: "2025-02-05", t: "Good facial, very gentle on my sensitive skin." }]
};

SD["bridal makeup"] = {
  title: "Bridal Makeup", sub: "Complete bridal look done at your home.", cat: "Beauty", duration: "2-4 hrs", phone: "9876543220",
  about: "Look stunning on your special day with our professional bridal makeup service at home. Our experienced makeup artists create a flawless bridal look tailored to your style — traditional, modern, or fusion.",
  steps: ["Book and share your bridal look reference", "Makeup artist arrives with full kit", "Skin prep and base makeup done", "Complete bridal look finished and touched up"],
  includes: ["Full face makeup", "Eye makeup & contouring", "Lip colour & finishing", "Hair styling (basic)", "Bindi & accessories placement", "Touch-up kit provided"],
  excludes: ["Saree draping (separate service)", "Jewellery & accessories", "Nail art"],
  plans: [{ name: "Party Makeup", price: "₹999", desc: "Party or function makeup", popular: false }, { name: "Bridal Makeup", price: "₹1999", desc: "Complete bridal look", popular: true }, { name: "HD Bridal", price: "₹3499", desc: "HD airbrush bridal makeup", popular: false }],
  faq: [{ q: "How early should I book?", a: "Book at least 1 week in advance for bridal makeup. For peak season (Nov-Feb), book 1 month ahead." }, { q: "Do you do trials?", a: "Yes, a trial session is available at an additional charge of ₹499 before the main event." }],
  reviews_data: [{ n: "Lakshmi B.", c: "#e91e8c", r: 5, d: "2025-03-05", t: "I looked absolutely stunning on my wedding day! Best decision to book home makeup." }, { n: "Preethi V.", c: "#9c27b0", r: 5, d: "2025-02-18", t: "Professional artist, makeup lasted the entire day!" }, { n: "Nithya R.", c: "#4f46e5", r: 5, d: "2025-02-02", t: "Exceeded my expectations. Highly recommended!" }]
};

SD["mehendi"] = {
  title: "Mehendi", sub: "Beautiful mehendi designs for all occasions.", cat: "Beauty", duration: "1-3 hrs", phone: "9876543220",
  about: "Get stunning mehendi designs at your home for weddings, functions, and festivals. Our skilled mehendi artists create beautiful bridal, Arabic, and party designs with premium quality henna.",
  steps: ["Book and share design preferences", "Mehendi artist arrives with henna cones", "Design applied as per your choice", "Drying tips and aftercare shared"],
  includes: ["Premium quality henna cones", "Design as per choice", "Both hands coverage", "Aftercare instructions", "Clean-up after application"],
  excludes: ["Feet mehendi (add-on)", "Colour/glitter mehendi (extra charge)", "Design printouts"],
  plans: [{ name: "Simple Design", price: "₹299", desc: "Basic party mehendi both hands", popular: false }, { name: "Arabic Design", price: "₹499", desc: "Detailed Arabic pattern both hands", popular: true }, { name: "Bridal Mehendi", price: "₹1499", desc: "Full bridal hands & feet", popular: false }],
  faq: [{ q: "How long does it take to dry?", a: "Mehendi takes about 1-2 hours to dry. Keep it on for 4-6 hours for the best dark colour." }, { q: "Do you do feet mehendi?", a: "Yes, feet mehendi is available as an add-on at extra charge." }],
  reviews_data: [{ n: "Sowmya K.", c: "#e91e8c", r: 5, d: "2025-03-10", t: "Beautiful bridal mehendi! Got so many compliments at my wedding." }, { n: "Radha P.", c: "#9c27b0", r: 5, d: "2025-02-22", t: "Very talented artist, design was exactly what I wanted." }, { n: "Anitha M.", c: "#4f46e5", r: 4, d: "2025-02-08", t: "Good mehendi, dark colour stayed for a week!" }]
};