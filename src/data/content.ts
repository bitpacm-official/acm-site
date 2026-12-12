// Edit this file to change site content. No other file needs touching.
export const site = {
  name: "BIT Patna ACM Student Chapter", year: 2026,
  tagline: "Learn. Build. Compete. Shape what computing does next.",
  logos: { acm: "/acm-logo.png", chapter: "/bitp-acm-logo.png", bit: "/bit-logo.png" }, // drop files in /public
  instagram: "https://instagram.com/bitp.acm",
  linkedin: "https://www.linkedin.com/company/bitpatna-acm/",
  phones: ["+91 6306875046"],
  email: "bitpacm@bitmesra.ac.in",
  address: "Birla Institute of Technology, Mesra, Patna Campus, PO BV College, Near JPNI Airport, Patna, Bihar, PIN - 800014",
};
export const nav = [
  { to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/domains", label: "Our Domains" },
  { to: "/events", label: "Events" }, { to: "/team", label: "Team" }, { to: "/contact", label: "Contact" },
];
export const quote = {
  text: "We can only see a short distance ahead, but we can see plenty there that needs to be done.",
  author: "Sir Alan Turing", image: "/turing.webp", // add a public domain portrait here
};
export const about = {
  whatIsAcm: "ACM is the world's largest educational and scientific computing society. It promotes research, hosts global conferences and offers professional development. ACM India works to expand the impact of computing in the country.",
  chapter: "The chapter represents Birla Institute of Technology, Patna Campus. Through workshops, technical sessions and peer interaction, members explore emerging technologies and turn shared ideas into practical solutions.",
  objectives: [
    { title: "Promote technical excellence", body: "Structured opportunities to stay current with emerging technologies." },
    { title: "Apply knowledge", body: "Platforms to apply concepts to real-world problems." },
    { title: "Programming excellence", body: "Logical thinking and algorithmic skill through hard challenges." },
    { title: "Collaborate", body: "Hackathons, group projects and open source that mirror industry work." },
  ],
  benefits: ["Networking opportunities", "Access to ACM resources worldwide", "Technical growth and competitive exposure", "Exposure to research and innovation", "Leadership and organisational experience"],
  membership: ["Technical test with a cutoff score", "Résumé based interview", "Wild card: the Chair may invite someone for excellence outside academics"],
};
export const domains = [
  { id: "fullstack", name: "Full Stack Development" },
  { id: "app", name: "App Development" },
  { id: "ai", name: "AI & ML" },
  { id: "research", name: "Academic Research" },
];
export interface EventItem {
  name: string; posters: string[]; dates: string; time?: string; venue: string;
  topics: string[]; speakers: string[]; panelists?: string[]; brief: string; description: string;
  sessions?: { date: string; title: string; speaker: string }[];
  photos: string[]; // add event photos here, e.g. "/events/robotics-1.jpg" (files go in public/events/)
}
export const events: EventItem[] = [
  { name: "3-Day Workshop on Robotics and Autonomous Systems", posters: ["/posters/RoboticsWrkshp.png"], dates: "6 to 8 March 2026", venue: "Online webinar, free for all students",
    topics: ["Foundations of robotics", "ROS2 and autonomous navigation", "Computer vision, AI and reinforcement learning"],
    speakers: ["Mr. Shreyash Gadgil, Principal Engineer, Robotics, Technology Innovation Hub, IIT Bombay"],
    brief: "Foundations to AI and autonomous systems in three days.",
    description: "Day 1 covers kinematics, sensors, actuators and robot architecture. Day 2 covers ROS2, path planning and SLAM. Day 3 covers computer vision, reinforcement learning and a career roadmap for robotics.",
    photos: [] },
  { name: "Kainotomia 2026 Workshops", posters: ["/posters/KainotomiaWorkshop_1.jpeg", "/posters/KainotomiaWorkshop_2.jpeg", "/posters/KainotomiaWorkshop_3.jpeg"],
    dates: "24, 25 and 31 August 2026", time: "6:30 PM onwards", venue: "Online mode, in association with Divya Club, BIT Patna",
    topics: ["Artificial intelligence", "Generative and multimodal AI", "Quantum computing", "Multimodal LLMs"],
    speakers: ["Dr. Joydeep Chandra, Assistant Professor, Dept. of CSE, IIT Patna", "Dr. Manish Kumar Pandey, Assistant Professor & HoD, Dept. of QEDS, BIT Mesra", "Dr. Naveen Saini, Assistant Professor, Dept. of IT, IIIT Allahabad"],
    brief: "Three expert talks on the future of AI.",
    description: "A future-tech conversation: three talks from faculty at IIT Patna, BIT Mesra and IIIT Allahabad.",
    sessions: [
      { date: "24 Aug 2026", title: "The Strength of the Ties in Machine Intelligence", speaker: "Dr. Joydeep Chandra" },
      { date: "25 Aug 2026", title: "From Data to Intelligence: Generative AI, Multimodal Learning and Quantum Computing for Real-World Applications", speaker: "Dr. Manish Kumar Pandey" },
      { date: "31 Aug 2026", title: "A Multimodal LLM-Based Detection and Reasoning Framework for Deciphering Offensive Memes on Social Media", speaker: "Dr. Naveen Saini" },
    ],
    photos: [] },
  { name: "Kainotomia Hackathon", posters: ["/posters/ctf.jpeg"], dates: "5 September 2026", time: "9:00 AM to 5:00 PM", venue: "CC2, BIT Patna",
    topics: ["Agentic AI", "Multimodal AI", "ML Ops"], speakers: [],
    panelists: ["Dr. Ratnesh Mishra, Assistant Professor, Dept. of CSE, BIT Mesra, Patna Campus", "Dr. Khusboo Jha, Assistant Professor, Dept. of CSE, BIT Mesra, Patna Campus", "Dr. Ajit Kr. Keshri, Assistant Professor, Dept. of CSE, BIT Mesra, Patna Campus", "Dr. Smita Pallavi, Assistant Professor, Dept. of CSE, BIT Mesra, Patna Campus"],
    brief: "A one day hackathon with a prize pool of Rs 5000.",
    description: "Teams build against three tracks: Agentic AI, Multimodal AI and ML Ops. Registration is through the QR code on the poster.",
    photos: [] },
];
export interface GalleryItem { image: string; caption: string; size?: "wide" | "tall" | "square" }
export const gallery: GalleryItem[] = [ // put photos in public/gallery/ and edit this list
  { image: "/gallery/ACM_inaug_final.jpeg", caption: "BIT Patna ACM Inaugration - Feb 2026", size: "wide" },
  { image: "/gallery/wksop_3.png", caption: "Robotics Workshop - Mar 2026", size: "wide" },
  { image: "/gallery/wrkshp_K.png", caption: "Kainotomia Workshops - Aug 2026", size: "wide" },
  { image: "/gallery/Kainotomia_Full.jpeg", caption: "Kainotomia Hackathon 2026 - Sept 2026", size: "wide" },
  { image: "/gallery/Panel.jpeg", caption: "Judge Panel", size: "wide" },
  { image: "/gallery/Feli_1.jpeg", caption: "Kainotomia Hackathon Felicitation - Sept 2026", size: "wide" },
  { image: "/gallery/Feli.jpeg", caption: "Kainotomia Closing Ceremony - Sept 2026", size: "wide" }
];
export interface Person { name: string; role: string; photo: string }
export const mentor = { name: "Dr. Smita Pallavi", role: "Faculty Sponsor", photo: "/team/smita.jpg", designation: "Assistant Professor, Dept. of CSE, BIT Mesra, Patna Campus" };
export const core: Person[] = [
  { name: "Sarvagya Dwivedi", role: "Chair", photo: "/team/sarvagya.jpeg" },
  { name: "Shashwat Singh", role: "Vice-Chair", photo: "/team/shashwat.jpg" },
  { name: "Garvish Kumar", role: "Secretary", photo: "/team/garvish.jpg" },
  { name: "Amon Harsh", role: "Treasurer", photo: "/team/amon.jpg" },
  { name: "Viraj Kumar", role: "Membership Chair", photo: "/team/viraj.jpg" },
];
export const members: string[] = ["Priyanshu Kumar","Anubhav Ratan","Punyak Ayush","Rohit Kumar","Ashwin Singh","Sarthak Jaiswal","Preyansh Kumar Singh","Krishna Rathore","Arnav Chand","Ahsan Abdullah","Rudra Kumar","Kshitiz Tiwari","Aditya Shrivastava"];
