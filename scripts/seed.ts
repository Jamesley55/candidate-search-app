import Database from "better-sqlite3";
import path from "path";
import OpenAI from "openai";
import { config } from "dotenv";

// Load environment variables
config();

// Debug: Check if API key is loaded
console.log("API Key loaded:", process.env.OPENAI_API_KEY ? "Yes" : "No");
console.log("API Key length:", process.env.OPENAI_API_KEY?.length || 0);

const dbPath = path.join(process.cwd(), "candidates.db");
const db = new Database(dbPath);

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Enable foreign keys
db.pragma("foreign_keys = ON");

// Create table
db.exec(`
  DROP TABLE IF EXISTS candidates;
  CREATE TABLE candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    country TEXT NOT NULL,
    years_of_experience INTEGER NOT NULL,
    expected_salary INTEGER NOT NULL,
    skills TEXT NOT NULL,
    resume TEXT NOT NULL,
    resume_embedding TEXT
  )
`);

const candidates = [
  {
    name: "Sarah Chen",
    email: "sarah.chen@email.com",
    country: "Canada",
    years_of_experience: 8,
    expected_salary: 125000,
    skills: JSON.stringify(["React", "TypeScript", "Node.js", "GraphQL", "AWS"]),
    resume: `Senior Full-Stack Engineer with 8 years of experience building scalable web applications. 
    Expert in React, TypeScript, and modern frontend architectures. Led migration of legacy monolith to 
    microservices architecture serving 2M+ users. Strong background in cloud infrastructure (AWS) and 
    DevOps practices. Passionate about clean code and mentoring junior developers.`,
  },
  {
    name: "Marcus Johnson",
    email: "marcus.j@email.com",
    country: "United States",
    years_of_experience: 6,
    expected_salary: 145000,
    skills: JSON.stringify(["Rust", "Python", "Machine Learning", "TensorFlow", "Docker"]),
    resume: `Software Engineer specializing in systems programming and AI/ML. 6 years of experience 
    building high-performance backend systems in Rust and Python. Developed ML pipelines for real-time 
    fraud detection processing 100K+ transactions/second. Strong foundation in algorithms, data structures, 
    and distributed systems. Published research in computer vision at CVPR 2023.`,
  },
  {
    name: "Elena Rodriguez",
    email: "elena.r@email.com",
    country: "Spain",
    years_of_experience: 10,
    expected_salary: 95000,
    skills: JSON.stringify(["Java", "Spring Boot", "Kubernetes", "PostgreSQL", "Microservices"]),
    resume: `Senior Backend Engineer with 10+ years building enterprise-grade applications. Deep expertise 
    in Java ecosystem, Spring Boot, and microservices architecture. Led teams of 5-8 engineers delivering 
    mission-critical financial systems. Strong focus on system reliability, performance optimization, and 
    security best practices. Experience with cloud-native technologies and Kubernetes orchestration.`,
  },
  {
    name: "Yuki Tanaka",
    email: "yuki.t@email.com",
    country: "Japan",
    years_of_experience: 5,
    expected_salary: 110000,
    skills: JSON.stringify(["Go", "Kubernetes", "Docker", "gRPC", "Redis"]),
    resume: `Backend Engineer with 5 years of experience in distributed systems and cloud infrastructure.
    Specialized in Go microservices and container orchestration. Built real-time messaging platform handling
    50M+ messages daily. Strong understanding of system design, scalability patterns, and performance tuning.
    Contributor to open-source projects including Kubernetes and Prometheus.`,
  },
  {
    name: "Aisha Patel",
    email: "aisha.patel@email.com",
    country: "India",
    years_of_experience: 7,
    expected_salary: 85000,
    skills: JSON.stringify(["React", "Vue.js", "JavaScript", "CSS", "Figma"]),
    resume: `Frontend Engineer with 7 years creating beautiful, accessible user interfaces. Expert in React
    and Vue.js with strong design sensibility. Led frontend architecture for e-commerce platform generating
    $50M+ annual revenue. Passionate about web performance, accessibility (WCAG 2.1), and user experience.
    Experienced in design systems and component libraries.`,
  },
  {
    name: "David Kim",
    email: "david.kim@email.com",
    country: "South Korea",
    years_of_experience: 12,
    expected_salary: 160000,
    skills: JSON.stringify(["C++", "Python", "CUDA", "Computer Vision", "Deep Learning"]),
    resume: `Principal Engineer with 12 years in computer vision and deep learning. PhD in Computer Science
    from Stanford. Built autonomous vehicle perception systems using C++ and CUDA. Expert in real-time image
    processing, 3D reconstruction, and neural network optimization. Led research team of 10+ engineers.
    Multiple patents in ML and computer vision.`,
  },
  {
    name: "Sophie Martin",
    email: "sophie.martin@email.com",
    country: "France",
    years_of_experience: 4,
    expected_salary: 75000,
    skills: JSON.stringify(["Python", "Django", "PostgreSQL", "REST API", "Git"]),
    resume: `Full-Stack Developer with 4 years building web applications. Proficient in Python/Django backend
    development and modern frontend frameworks. Developed RESTful APIs serving mobile and web clients.
    Experience with database design, optimization, and migrations. Strong problem-solving skills and quick
    learner. Contributed to several open-source Python projects.`,
  },
  {
    name: "Ahmed Hassan",
    email: "ahmed.h@email.com",
    country: "Egypt",
    years_of_experience: 9,
    expected_salary: 95000,
    skills: JSON.stringify(["JavaScript", "Node.js", "MongoDB", "Express", "React Native"]),
    resume: `Senior Full-Stack Engineer with 9 years in web and mobile development. Expert in JavaScript
    ecosystem including Node.js, React, and React Native. Built and scaled mobile apps to 1M+ users.
    Strong background in NoSQL databases and real-time applications using WebSockets. Experience leading
    distributed teams across multiple time zones.`,
  },
  {
    name: "Lisa Anderson",
    email: "lisa.anderson@email.com",
    country: "Canada",
    years_of_experience: 6,
    expected_salary: 120000,
    skills: JSON.stringify(["Rust", "WebAssembly", "JavaScript", "Performance", "Systems"]),
    resume: `Systems Engineer with 6 years specializing in high-performance web applications. Expert in Rust
    and WebAssembly for browser-based performance-critical applications. Built real-time collaborative
    editing tools and 3D rendering engines. Strong understanding of browser internals, memory management,
    and optimization techniques. Speaker at RustConf 2024.`,
  },
  {
    name: "Carlos Silva",
    email: "carlos.silva@email.com",
    country: "Brazil",
    years_of_experience: 8,
    expected_salary: 90000,
    skills: JSON.stringify(["PHP", "Laravel", "MySQL", "Vue.js", "AWS"]),
    resume: `Senior Web Developer with 8 years building enterprise web applications. Deep expertise in PHP/Laravel
    and MySQL database design. Led development of SaaS platform serving 500+ enterprise clients. Experience
    with cloud deployment on AWS, CI/CD pipelines, and agile methodologies. Strong focus on code quality
    and test-driven development.`,
  },
  {
    name: "Nina Kowalski",
    email: "nina.k@email.com",
    country: "Poland",
    years_of_experience: 5,
    expected_salary: 80000,
    skills: JSON.stringify(["C#", ".NET", "Azure", "SQL Server", "Blazor"]),
    resume: `Software Engineer with 5 years in .NET ecosystem. Proficient in C#, ASP.NET Core, and Azure
    cloud services. Developed enterprise applications for healthcare and finance sectors. Experience with
    microservices, event-driven architectures, and CQRS patterns. Strong understanding of security best
    practices and compliance requirements (HIPAA, GDPR).`,
  },
  {
    name: "Raj Sharma",
    email: "raj.sharma@email.com",
    country: "India",
    years_of_experience: 11,
    expected_salary: 100000,
    skills: JSON.stringify(["Java", "Scala", "Apache Spark", "Kafka", "Big Data"]),
    resume: `Senior Data Engineer with 11 years processing large-scale data pipelines. Expert in Java, Scala,
    and Apache Spark for distributed data processing. Built real-time analytics platforms handling petabytes
    of data. Strong background in stream processing with Kafka and batch processing with Hadoop. Experience
    with data warehousing and ETL optimization.`,
  },
  {
    name: "Emma Wilson",
    email: "emma.wilson@email.com",
    country: "United Kingdom",
    years_of_experience: 7,
    expected_salary: 115000,
    skills: JSON.stringify(["TypeScript", "React", "Next.js", "GraphQL", "Testing"]),
    resume: `Senior Frontend Engineer with 7 years building modern web applications. Expert in TypeScript,
    React, and Next.js with strong focus on performance and SEO. Led frontend architecture for fintech
    startup that reached Series B funding. Passionate about developer experience, testing strategies, and
    accessibility. Maintainer of popular open-source React libraries.`,
  },
  {
    name: "Miguel Torres",
    email: "miguel.torres@email.com",
    country: "Mexico",
    years_of_experience: 4,
    expected_salary: 70000,
    skills: JSON.stringify(["Python", "FastAPI", "Docker", "PostgreSQL", "Redis"]),
    resume: `Backend Developer with 4 years building scalable APIs and microservices. Proficient in Python
    with FastAPI and async programming. Experience with containerization, database optimization, and caching
    strategies. Built payment processing systems handling thousands of transactions daily. Strong foundation
    in software design patterns and clean architecture.`,
  },
  {
    name: "Olivia Brown",
    email: "olivia.brown@email.com",
    country: "Australia",
    years_of_experience: 9,
    expected_salary: 135000,
    skills: JSON.stringify(["Swift", "iOS", "Objective-C", "UIKit", "SwiftUI"]),
    resume: `Senior iOS Engineer with 9 years building native mobile applications. Expert in Swift, SwiftUI,
    and iOS SDK. Shipped 15+ apps to App Store with millions of downloads. Strong understanding of iOS
    architecture patterns (MVVM, Clean Architecture), performance optimization, and App Store guidelines.
    Experience with CI/CD for mobile and automated testing.`,
  },
  {
    name: "Hans Mueller",
    email: "hans.mueller@email.com",
    country: "Germany",
    years_of_experience: 13,
    expected_salary: 140000,
    skills: JSON.stringify(["C++", "Embedded", "Real-time", "Linux", "Automotive"]),
    resume: `Principal Embedded Systems Engineer with 13 years in automotive and IoT. Deep expertise in C++,
    real-time operating systems, and embedded Linux. Developed safety-critical systems for autonomous
    vehicles (ISO 26262). Strong background in hardware-software integration, device drivers, and low-level
    optimization. Led engineering teams delivering products to major automotive manufacturers.`,
  },
];
async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });
    return response.data[0].embedding;
  } catch (error) {
    console.error("Error generating embedding:", error);
    return [];
  }
}

async function seedDatabase() {
  console.log("🌱 Seeding database with candidates...");

  const insert = db.prepare(`
    INSERT INTO candidates (name, email, country, years_of_experience, expected_salary, skills, resume, resume_embedding)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const candidate of candidates) {
    console.log(`Processing ${candidate.name}...`);

    // Generate embedding for resume
    const embedding = await generateEmbedding(candidate.resume);
    const embeddingJson = JSON.stringify(embedding);

    insert.run(
      candidate.name,
      candidate.email,
      candidate.country,
      candidate.years_of_experience,
      candidate.expected_salary,
      candidate.skills,
      candidate.resume,
      embeddingJson
    );
  }

  console.log(`✅ Successfully seeded ${candidates.length} candidates!`);

  // Display some stats
  const stats = db.prepare("SELECT COUNT(*) as count FROM candidates").get() as { count: number };
  console.log(`📊 Total candidates in database: ${stats.count}`);

  db.close();
}

seedDatabase().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});
