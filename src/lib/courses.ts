
export type Course = {
  slug: string;
  title: string;
  description: string;
  curriculum: {
    module: number;
    title: string;
    content: string;
  }[];
  learningOutcomes: string[];
  image: string;
};

export const courses: Course[] = [
  {
    slug: 'python-programming',
    title: 'The Art of Python Programming',
    description:
      "This beginner-friendly course teaches you the fundamentals of Python, the world's most popular programming language. From basic syntax to data structures and object-oriented programming, you'll gain the skills to write clean, efficient, and powerful code.",
    curriculum: [
      {
        module: 1,
        title: 'Python Fundamentals',
        content: 'Variables, Data Types, Operators',
      },
      { module: 2, title: 'Control Flow', content: 'Conditionals and Loops' },
      { module: 3, title: 'Functions and Modules', content: '' },
      {
        module: 4,
        title: 'Data Structures',
        content: 'Lists, Dictionaries, Tuples, Sets',
      },
      {
        module: 5,
        title: 'Object-Oriented Programming',
        content: 'Classes and Objects',
      },
      { module: 6, title: 'File I/O and Error Handling', content: '' },
    ],
    learningOutcomes: [
      'Write and execute Python programs from scratch.',
      'Understand and use fundamental data types and structures.',
      'Apply object-oriented principles to solve problems.',
    ],
    image: 'https://picsum.photos/seed/python/600/400',
  },
  {
    slug: 'data-structures-algorithms',
    title: 'Mastering Data Structures & Algorithms',
    description:
      'A critical course for any serious programmer. Learn the foundational concepts of data structures and algorithms that are essential for building efficient software and acing technical interviews.',
    curriculum: [
      {
        module: 1,
        title: 'Introduction to Time and Space Complexity',
        content: 'Big O notation',
      },
      {
        module: 2,
        title: 'Linear Data Structures',
        content: 'Arrays, Linked Lists, Stacks, Queues',
      },
      {
        module: 3,
        title: 'Non-Linear Data Structures',
        content: 'Trees, Heaps, Graphs',
      },
      {
        module: 4,
        title: 'Sorting Algorithms',
        content: 'Bubble, Insertion, Merge, Quick Sort',
      },
      {
        module: 5,
        title: 'Searching Algorithms',
        content: 'Linear and Binary Search',
      },
      {
        module: 6,
        title: 'Advanced Topics',
        content: 'Dynamic Programming, Greedy Algorithms',
      },
    ],
    learningOutcomes: [
      'Analyze the performance of algorithms using Big O notation.',
      'Implement various data structures from scratch.',
      'Solve complex problems using common algorithmic techniques.',
    ],
    image: 'https://picsum.photos/seed/algorithm/600/400',
  },
  {
    slug: 'web-development',
    title: 'The Fundamentals of Web Development',
    description:
      'Launch your career as a web developer! This comprehensive course covers the core technologies of the web—HTML, CSS, and JavaScript—and teaches you how to build beautiful, responsive, and interactive websites.',
    curriculum: [
      { module: 1, title: 'HTML', content: 'Structure and Semantics' },
      {
        module: 2,
        title: 'CSS',
        content: 'Styling and Layout with Flexbox & Grid',
      },
      {
        module: 3,
        title: 'JavaScript',
        content: 'Introduction to Client-Side Scripting',
      },
      {
        module: 4,
        title: 'DOM Manipulation and Event Handling',
        content: '',
      },
      {
        module: 5,
        title: 'Responsive Design and Modern CSS techniques',
        content: '',
      },
      {
        module: 6,
        title: 'Web APIs and Asynchronous JavaScript',
        content: '',
      },
    ],
    learningOutcomes: [
      'Build a complete, multi-page website using HTML, CSS, and JavaScript.',
      'Create responsive layouts that look great on any device.',
      'Add dynamic, interactive elements to your web pages.',
    ],
    image: 'https://picsum.photos/seed/web/600/400',
  },
  {
    slug: 'cloud-computing-aws',
    title: 'Introduction to Cloud Computing with AWS',
    description:
      'Get a foundational understanding of cloud computing and a hands-on introduction to Amazon Web Services (AWS), the leading cloud platform. Learn about core services, security, and cloud architecture.',
    curriculum: [
      {
        module: 1,
        title: 'Cloud Concepts & Terminology',
        content: 'IaaS, PaaS, SaaS',
      },
      {
        module: 2,
        title: 'Introduction to AWS',
        content: 'Regions, Availability Zones, and Core Services',
      },
      { module: 3, title: 'AWS Compute', content: 'EC2, Lambda' },
      {
        module: 4,
        title: 'AWS Storage',
        content: 'S3, EBS) and Databases (RDS',
      },
      { module: 5, title: 'Networking in AWS', content: 'VPC' },
      {
        module: 6,
        title: 'Cloud Security and Monitoring',
        content: 'IAM, CloudWatch',
      },
    ],
    learningOutcomes: [
      'Explain the core concepts of cloud computing.',
      'Navigate and use the AWS Management Console.',
      'Deploy a basic web application on AWS.',
    ],
    image: 'https://picsum.photos/seed/cloud/600/400',
  },
  {
    slug: 'advanced-cybersecurity',
    title: 'Advanced Cybersecurity',
    description:
      'Dive into the world of offensive and defensive cybersecurity. This course goes beyond the basics to cover advanced topics, including ethical hacking techniques, vulnerability assessment, and threat intelligence.',
    curriculum: [
      {
        module: 1,
        title: 'Introduction to Advanced Threats and Attack Vectors',
        content: '',
      },
      { module: 2, title: 'Network Penetration Testing and Scanning', content: '' },
      {
        module: 3,
        title: 'Web Application Security',
        content: 'SQL Injection, XSS',
      },
      { module: 4, title: 'Wireless and Mobile Security', content: '' },
      { module: 5, title: 'Digital Forensics and Incident Response', content: '' },
      { module: 6, title: 'Cryptography and Secure Communication', content: '' },
    ],
    learningOutcomes: [
      'Identify and exploit common vulnerabilities in systems and applications.',
      'Perform a basic penetration test on a network.',
      'Understand and apply security best practices to protect digital assets.',
    ],
    image: 'https://picsum.photos/seed/cybersecurity/600/400',
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
