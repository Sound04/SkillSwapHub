export const initialUsers = [
  {
    id: 1,
    name: "Soundarya",
    email: "soundarya@skillswap.com",
    password: "password123",
    avatar: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", // Indigo/Purple
    bio: "Passionate Frontend Developer looking to expand my horizons into UI/UX Design and Business Intelligence.",
    skillsOffered: ["React", "JavaScript", "SQL"],
    skillsWanted: ["UI/UX", "Power BI"],
    experienceLevel: "Expert",
    category: "Development",
    coins: 120,
    connections: [2, 3],
    following: [2, 3, 4],
    followers: [2, 3],
    skillsLearned: ["HTML", "CSS"],
    reviews: [
      { from: "Liam Carter", rating: 5, comment: "Amazing React teacher! Very patient and clear." }
    ]
  },
  {
    id: 2,
    name: "Liam Carter",
    email: "liam@skillswap.com",
    password: "password123",
    avatar: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)", // Pink/Coral
    bio: "Senior UI/UX designer with 5+ years of experience crafting beautiful web and mobile interfaces. Eager to pick up modern web frameworks.",
    skillsOffered: ["UI/UX", "Figma", "Web Design"],
    skillsWanted: ["React", "Node.js"],
    experienceLevel: "Expert",
    category: "Design",
    coins: 250,
    connections: [1, 4],
    following: [1],
    followers: [1, 4],
    skillsLearned: ["Photoshop"],
    reviews: [
      { from: "Soundarya", rating: 5, comment: "Figma sessions were mind-blowing. Learnt about auto-layout easily!" }
    ]
  },
  {
    id: 3,
    name: "Priya Sharma",
    email: "priya@skillswap.com",
    password: "password123",
    avatar: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", // Gold/Orange
    bio: "Data Analyst specializing in Business Intelligence, reporting, and building interactive dashboards. Let's swap data skills for design skills!",
    skillsOffered: ["Power BI", "Python", "SQL"],
    skillsWanted: ["JavaScript", "Graphic Design"],
    experienceLevel: "Expert",
    category: "Business",
    coins: 180,
    connections: [1],
    following: [1, 2],
    followers: [1],
    skillsLearned: ["Excel VBA"],
    reviews: []
  },
  {
    id: 4,
    name: "Alex Chen",
    email: "alex@skillswap.com",
    password: "password123",
    avatar: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)", // Mint/Sky Blue
    bio: "Graphic Designer who loves vector art. Currently trying to code my own portfolio website with React and CSS.",
    skillsOffered: ["Graphic Design", "Illustrator", "Branding"],
    skillsWanted: ["React", "CSS", "Web Design"],
    experienceLevel: "Intermediate",
    category: "Design",
    coins: 90,
    connections: [2],
    following: [2],
    followers: [1, 2],
    skillsLearned: ["Typography"],
    reviews: []
  },
  {
    id: 5,
    name: "Sarah Jenkins",
    email: "sarah@skillswap.com",
    password: "password123",
    avatar: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)", // Soft Blue
    bio: "Agile Project Manager and Certified Scrum Master. Happy to teach agile processes, project setup, and public speaking in exchange for database query training.",
    skillsOffered: ["Project Management", "Agile", "Public Speaking"],
    skillsWanted: ["SQL", "Python"],
    experienceLevel: "Expert",
    category: "Business",
    coins: 300,
    connections: [],
    following: [3],
    followers: [],
    skillsLearned: ["Presentation Slides"],
    reviews: []
  }
];

export const mockRewards = [
  {
    id: "amazon-100",
    title: "Amazon Gift Card (₹100)",
    brand: "Amazon",
    cost: 100,
    icon: "amazon",
    description: "Get ₹100 added to your Amazon Pay Balance. Valid on all products."
  },
  {
    id: "myntra-250",
    title: "Myntra Coupon (₹250 Off)",
    brand: "Myntra",
    cost: 150,
    icon: "myntra",
    description: "Flat ₹250 off on minimum purchase of ₹999 on clothing and accessories."
  },
  {
    id: "flipkart-100",
    title: "Flipkart Gift Voucher (₹100)",
    brand: "Flipkart",
    cost: 100,
    icon: "flipkart",
    description: "Flipkart Electronic Gift Voucher worth ₹100, redeemable across the site."
  },
  {
    id: "amazon-500",
    title: "Amazon Gift Card (₹500)",
    brand: "Amazon",
    cost: 450,
    icon: "amazon",
    description: "Get ₹500 added to your Amazon Pay Balance. Perfect for shopping!"
  },
  {
    id: "myntra-500",
    title: "Myntra Coupon (₹500 Off)",
    brand: "Myntra",
    cost: 280,
    icon: "myntra",
    description: "Flat ₹500 off on minimum purchase of ₹1999 on all brands."
  },
  {
    id: "flipkart-500",
    title: "Flipkart Gift Voucher (₹500)",
    brand: "Flipkart",
    cost: 450,
    icon: "flipkart",
    description: "Flipkart Electronic Gift Voucher worth ₹500, valid for 1 full year."
  }
];
