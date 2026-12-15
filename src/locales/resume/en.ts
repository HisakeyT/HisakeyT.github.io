import type { ResumeData } from '../../types/resume';

export const enData: ResumeData = {
  header: {
    name: "Hisaki Tomita",
    title: "Software Engineer",
    email: "alltimelow2011@gmail.com",
    linkedin: "https://www.linkedin.com/in/hisaki-tomita-200750287/",
    github: "https://github.com/HisakeyT"
  },
  summary: {
    title: "Summary",
    content: "Since June 2026, I have been developing web applications using Go and TypeScript at Photosynth Inc. My experience centers on backend development and spans database and API design through frontend development. I have worked on multiple products, including business systems built with Ruby on Rails, replacements of existing systems, and integrations with external systems. I prioritize the perspectives of users and operators and take an active role in clarifying requirements, solving problems, designing systems, and breaking down tasks. Beyond implementing features, I focus on improving software quality and the user experience.",
  },
  skills: {
    title: "Skills",
    categories: [
      {
        name: "Strengths",
        items: [
          {
            title: "Backend Development",
            details: [
              "Business system development using Ruby on Rails",
              "API design and external system integration",
              "Batch processing development and operational maintenance"
            ]
          },
          {
            title: "Database Design & Optimization",
            details: [
              "Database design using MySQL",
              "Query optimization",
              "Performance improvements including N+1 problem resolution"
            ]
          },
          {
            title: "Maintenance & Improvement",
            details: [
              "Refactoring",
              "Maintainability improvement through separation of concerns",
              "Specification clarification and review efficiency improvement"
            ]
          },
          {
            title: "Frontend",
            details: [
              "React / Vue.js / TypeScript",
              "Full-stack development capability"
            ]
          }
        ]
      },
      {
        name: "Tech Stack",
        items: [
          "Languages & Frameworks: Go, TypeScript, Ruby on Rails, Python, React, Vue.js",
          "Database: MySQL",
          "Infrastructure & Tools: Docker, GitHub, GitHub Actions, Slack, Figma",
          "Development Methodology: GitHub Flow, Agile Development, Scrum"
        ]
      }
    ]
  },
  projects: {
    title: "Work Experience",
    labels: {
      technologies: "Technologies",
      responsibilities: "Responsibilities",
      achievements: "Achievements"
    },
    experiences: [
      {
        company: "Photosynth Inc.",
        position: "Software Engineer",
        period: "June 2026 - Present",
        overview: "Developing core HESaaS products and products that integrate with external services.",
        technologies: ["Go", "TypeScript", "React", "Vue.js"],
        responsibilities: [
          "Frontend development for core products",
          "Development of products that integrate with external services"
        ],
        achievements: [
          "Frontend migration from Vue to React for a core product",
          "Architecture migration for a product that integrates with external services"
        ]
      },
      {
        company: "WYRD Inc.",
        position: "Web Engineer",
        period: "June 2023 - May 2026",
        overview: "Engaged in development and maintenance of multiple products including Logistics DX SaaS, educational platforms, and e-commerce site operations.",
        technologies: [
          "Ruby on Rails",
          "React",
          "Vue.js",
          "Shopify",
          "Remix",
          "MySQL",
          "Docker"
        ],
        responsibilities: [
          "Business system feature development and maintenance",
          "External API integration",
          "Performance improvement",
          "Shopify operations and feature extensions",
          "QA"
        ],
        achievements: [
          "CSV bulk registration and update feature design and development",
          "Legal compliance feature design and development",
          "Edit history feature design and development"
        ]
      }
    ]
  },
  education: {
    title: "Education & Certifications",
    categories: [
      {
        name: "Education",
        items: [
          "Department of Environmental Science and Technology, Faculty of Science and Technology, Meijo University (April 2011 - March 2015, Aichi, Japan)"
        ]
      },
      {
        name: "Certifications",
        items: [
          "Ruby Certified Programmer Gold (Sep 2023)",
          "Fundamental Information Technology Engineer (Jan 2024)",
          "Applied Information Technology Engineer (Jul 2024)",
          "TOEIC L&R 760 points (Jul 2024)"
        ]
      }
    ]
  },
  publications: {
    title: "Technical Activities & Personal Projects",
    categories: [
      {
        name: "Hisakey's Blog",
        url: "https://hisakit.hatenablog.com/",
        items: [
          {
            title: "First Steps with AST - Learning syntax trees through parser and RuboCop",
            url: "https://hisakit.hatenablog.com/entry/2025/07/07/182625"
          },
          {
            title: "How wrap_parameters Rails feature worked differently from frontend interface without knowing it",
            url: "https://hisakit.hatenablog.com/entry/2025/06/08/150641"
          }
        ]
      },
      {
        name: "Community Activities (kashiwarb)",
        url: "https://kashiwarb.connpass.com/",
        items: [
          {
            title: "Monthly study group sessions (retrospective article)",
            url: "https://hisakit.hatenablog.com/entry/2025/07/26/142523"
          }
        ]
      },
      {
        name: "Personal Development",
        items: [
          {
            title: "IoT Temperature & Humidity Management System (In Development) - Temperature and humidity management using Raspberry Pi (Python, Go, React)",
            url: "https://github.com/tomitahisaki/device-platform"
          },
          {
            title: "Slack Blog Reminder Bot - Bot for reminding blog updates in Slack",
            url: "https://github.com/tomitahisaki/blog_slack_reminder_template"
          }
        ]
      }
    ]
  }
};
