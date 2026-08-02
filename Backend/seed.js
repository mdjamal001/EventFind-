import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dns from "dns";

import User from "./Models/User.js";
import UserInfo from "./Models/UserInfo.js";
import Event2 from "./Models/Event2.js";
import UserEvent from "./Models/UserEvent.js";

// Set DNS servers to resolve MongoDB Atlas SRV lookup issues
try {
  dns.setDefaultResultOrder("ipv4first");
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
  console.log("DNS config notice:", e.message);
}

const dbUrl = process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/eventfind";

const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(dbUrl, { serverSelectionTimeoutMS: 10000 });
    console.log("Connected successfully!");

    // 1. Clear existing collections
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await UserInfo.deleteMany({});
    await Event2.deleteMany({});
    await UserEvent.deleteMany({});
    console.log("Collections cleared!");

    // 2. Hash default password
    const hashedPassword = await bcrypt.hash("password123", 10);

    // 3. Create Users
    console.log("Creating Users...");
    const organizerUser = await User.create({
      username: "alex_organizer",
      email: "alex@eventfind.com",
      password: hashedPassword,
    });

    const participantUser = await User.create({
      username: "sarah_participant",
      email: "sarah@eventfind.com",
      password: hashedPassword,
    });

    const volunteerUser = await User.create({
      username: "john_volunteer",
      email: "john@eventfind.com",
      password: hashedPassword,
    });

    // 4. Create UserInfo Profiles
    console.log("Creating User Profiles...");
    const orgInfo = await UserInfo.create({
      user: organizerUser._id,
      bio: "Passionate Event Host & Tech Community Leader with over 5 years of experience organizing hackathons and conferences.",
      skills: ["Event Management", "Public Speaking", "Community Building"],
      education: "B.Tech Computer Science, IIIT Hyderabad",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      stats: { participated: 2, organized: 5, volunteered: 1 },
    });
    organizerUser.userInfo = orgInfo._id;
    await organizerUser.save();

    const partInfo = await UserInfo.create({
      user: participantUser._id,
      bio: "Tech enthusiast, avid music lover, and web developer eager to learn and network.",
      skills: ["React", "JavaScript", "UI/UX Design"],
      education: "B.Sc Information Technology",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      stats: { participated: 4, organized: 0, volunteered: 2 },
    });
    participantUser.userInfo = partInfo._id;
    await participantUser.save();

    const volInfo = await UserInfo.create({
      user: volunteerUser._id,
      bio: "Enthusiastic volunteer dedicated to supporting community events, logistics, and hospitality.",
      skills: ["Logistics", "Teamwork", "First Aid"],
      education: "B.A Psychology",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      stats: { participated: 1, organized: 0, volunteered: 6 },
    });
    volunteerUser.userInfo = volInfo._id;
    await volunteerUser.save();

    // 5. Create Events
    console.log("Creating Sample Events...");
    const sampleEvents = [
      {
        title: "Global AI & Web Dev Summit 2026",
        category: "Tech",
        language: "English",
        state: "Telangana",
        city: "Hyderabad",
        date: "2026-08-15",
        time: "10:00 AM",
        duration: "6 Hours",
        eventType: "paid",
        price: 499,
        totaltickets: 200,
        tickets: 45,
        volunteers: {
          enabled: true,
          requiredCount: 5,
          acceptedCount: 2,
        },
        description: "Join top industry experts, AI researchers, and full-stack developers for a day filled with inspiring keynotes, live coding demonstrations, and high-impact networking opportunities.",
        termsandconditions: [
          "Please carry a valid government ID card for badge collection.",
          "Laptop required for hands-on workshop sessions.",
          "Ticket passes are non-refundable."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_tech_summit",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Sunburn EDM & Live Music Night",
        category: "Music",
        language: "English",
        state: "Maharashtra",
        city: "Mumbai",
        date: "2026-09-01",
        time: "06:00 PM",
        duration: "5 Hours",
        eventType: "paid",
        price: 999,
        totaltickets: 500,
        tickets: 120,
        volunteers: {
          enabled: true,
          requiredCount: 10,
          acceptedCount: 4,
        },
        description: "Experience an electrifying night featuring international DJs, immersive stage lights, laser shows, and non-stop dance music.",
        termsandconditions: [
          "Entry allowed strictly for ages 18 and above.",
          "Outside food and beverages are strictly prohibited.",
          "Re-entry is not permitted once scanned."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_music_fest",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Apex Esports Gaming Arena",
        category: "Games",
        language: "English",
        state: "Karnataka",
        city: "Bengaluru",
        date: "2026-08-28",
        time: "11:00 AM",
        duration: "8 Hours",
        eventType: "free",
        price: 0,
        totaltickets: 150,
        tickets: 60,
        volunteers: {
          enabled: true,
          requiredCount: 4,
          acceptedCount: 1,
        },
        description: "Competitive LAN tournament featuring Valorant, EA FC 24, and Tekken 8 with massive cash prizes, custom gaming rigs, and influencer meetups.",
        termsandconditions: [
          "Participants must bring their own gaming peripherals (headsets/controllers optional).",
          "Fair play rules apply strictly."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_gaming_arena",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Grand International Cultural Fiesta",
        category: "Cultural",
        language: "Hindi",
        state: "Delhi",
        city: "New Delhi",
        date: "2026-10-05",
        time: "04:00 PM",
        duration: "4 Hours",
        eventType: "free",
        price: 0,
        totaltickets: 300,
        tickets: 85,
        volunteers: {
          enabled: true,
          requiredCount: 8,
          acceptedCount: 3,
        },
        description: "A celebration of traditional music, folk dances, authentic food stalls, and artisanal craft displays from across the globe.",
        termsandconditions: [
          "Open to all age groups.",
          "Seating is available on a first-come, first-served basis."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_cultural_fest",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Starlight Dance & Movement Workshop",
        category: "Dance",
        language: "Telugu",
        state: "Telangana",
        city: "Hyderabad",
        date: "2026-09-12",
        time: "09:00 AM",
        duration: "3 Hours",
        eventType: "paid",
        price: 299,
        totaltickets: 80,
        tickets: 25,
        volunteers: {
          enabled: false,
          requiredCount: 0,
          acceptedCount: 0,
        },
        description: "Master modern hip-hop, salsa, and contemporary routines in an interactive studio masterclass led by professional choreographers.",
        termsandconditions: [
          "Please wear comfortable sports/dance attire.",
          "Water bottles provided."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_dance_workshop",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Annual Tech Startup Expo 2026 (Past Event)",
        category: "Tech",
        language: "English",
        state: "Karnataka",
        city: "Bengaluru",
        date: "2026-06-15",
        time: "10:00 AM",
        duration: "7 Hours",
        eventType: "free",
        price: 0,
        totaltickets: 300,
        tickets: 295,
        volunteers: {
          enabled: true,
          requiredCount: 10,
          acceptedCount: 10,
        },
        description: "Concluded tech startup showcase featuring venture capital pitch sessions, product demos, and angel investor networking.",
        termsandconditions: [
          "Event has ended."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_past_tech_expo",
        user_id: organizerUser._id.toString(),
      },
      {
        title: "Indie Art & Craft Workshop (Past Event)",
        category: "Art",
        language: "Hindi",
        state: "Maharashtra",
        city: "Mumbai",
        date: "2026-07-01",
        time: "02:00 PM",
        duration: "4 Hours",
        eventType: "paid",
        price: 199,
        totaltickets: 50,
        tickets: 50,
        volunteers: {
          enabled: false,
          requiredCount: 0,
          acceptedCount: 0,
        },
        description: "Hands-on pottery and canvas painting session hosted by renowned local artisans.",
        termsandconditions: [
          "Event has ended."
        ],
        coverImagePath: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
        coverImagepublicId: "sample_past_art",
        user_id: organizerUser._id.toString(),
      },
    ];

    const createdEvents = await Event2.insertMany(sampleEvents);

    console.log(`Created ${createdEvents.length} events successfully!`);

    // 6. Create UserEvent Registrations
    console.log("Creating Registrations & Volunteer Applications...");
    const sampleRegistrations = [
      // Organizer registration
      {
        user: organizerUser._id,
        event: createdEvents[0]._id,
        role: "Organizer",
        status: "registered",
        qrData: JSON.stringify({ userId: organizerUser._id, eventId: createdEvents[0]._id, role: "Organizer" }),
      },
      // Participant registration
      {
        user: participantUser._id,
        event: createdEvents[0]._id,
        role: "Participant",
        status: "registered",
        checkedIn: false,
        qrData: JSON.stringify({ userId: participantUser._id, eventId: createdEvents[0]._id, role: "Participant", timestamp: Date.now() }),
      },
      // Volunteer application
      {
        user: volunteerUser._id,
        event: createdEvents[0]._id,
        role: "Volunteer",
        status: "approved",
        checkedIn: true,
        checkedInAt: new Date(),
        rating: 5,
        qrData: JSON.stringify({ userId: volunteerUser._id, eventId: createdEvents[0]._id, role: "Volunteer", timestamp: Date.now() }),
      },
      {
        user: participantUser._id,
        event: createdEvents[1]._id,
        role: "Participant",
        status: "registered",
        checkedIn: false,
        qrData: JSON.stringify({ userId: participantUser._id, eventId: createdEvents[1]._id, role: "Participant", timestamp: Date.now() }),
      },
    ];

    await UserEvent.insertMany(sampleRegistrations);
    console.log("Sample registrations created!");

    console.log("\n=========================================");
    console.log("SEEDING COMPLETED SUCCESSFULLY!");
    console.log("Default Accounts Created:");
    console.log("1. Organizer   -> email: alex@eventfind.com    | password: password123");
    console.log("2. Participant -> email: sarah@eventfind.com   | password: password123");
    console.log("3. Volunteer   -> email: john@eventfind.com    | password: password123");
    console.log("=========================================\n");

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Error Seeding Database:", err);
    process.exit(1);
  }
};

seedDatabase();
