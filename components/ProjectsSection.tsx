import React from "react";
import Image from "next/image";
import Link from "next/link";
import SlideUp from "./SlideUp";
import { BsGithub, BsArrowUpRightSquare } from "react-icons/bs";

const projects = [
  {
    name: "Financial Forecasting & Scenario Modeling",
    description:
      "Quarterly forecasting (Prophet) with what-if scenarios for revenue, net income, and free cash flow. Exports clean CSVs for reporting.",
    image: "/Financial_Forecast.png",
    github: "https://github.com/Prudhviteja9/Financial-Forecasting-and-Scenario-Modeling",
    link: "https://github.com/Prudhviteja9/Financial-Forecasting-and-Scenario-Modeling",
  },
  {
    name: "Sales Profit Performance Dashboard",
    description:
      "End-to-end sales analytics with profitability, cohort views, and actionable SKU/category insights.",
    image: "/Sales and Profit Performance Dashboard.png",
    github: "https://github.com/Prudhviteja9/Sales-Profit-Performance-Dashboard",
    link: "https://github.com/Prudhviteja9/Sales-Profit-Performance-Dashboard",
  },
  {
    name: "Global Retail Analytics",
    description:
      "Exploratory analysis + KPI tracking for a global retail dataset; identifies drivers by product, region, and channel.",
    image: "/Global Retail Analytics.png",
    github: "https://github.com/Prudhviteja9/Global-Retail-Analytics",
    link: "https://github.com/Prudhviteja9/Global-Retail-Analytics",
  },
  {
    name: "Airlines Analysis",
    description:
      "EDA on airline operations: delays, seasonality, and route performance with clear data storytelling.",
    image: "/Airlines Analysis.png",
    github: "https://github.com/Prudhviteja9/Airlines-Analysis",
    link: "https://github.com/Prudhviteja9/Airlines-Analysis",
  },
  {
    name: "Sentiment Analysis of Movie Reviews",
    description:
      "NLP pipeline: text preprocessing + classic models; improves baseline accuracy with feature engineering.",
    image: "/Sentiment Anlaysis of Movies.webp",
    github: "https://github.com/Prudhviteja9/Sentiment-Analysis-of-Movie-Reviews",
    link: "https://github.com/Prudhviteja9/Sentiment-Analysis-of-Movie-Reviews",
  },
  {
    name: "Alice’s AI Companion",
    description:
      "Lightweight AI companion app; prompts, memory, and utilities for daily tasks.",
    image: "/chatbot.webp",
    github: "https://github.com/Prudhviteja9/Alice-s-AI-Companion",
    link: "https://github.com/Prudhviteja9/Alice-s-AI-Companion",
  },
  {
    name: "LeetCode Progress Tracker",
    description:
      "Simple tracker to visualize DSA grind by topic and day; motivates consistent practice.",
    image: "/Leetcode Progress.webp",
    github: "https://github.com/Prudhviteja9/leetcode-progress-tracker",
    link: "https://github.com/Prudhviteja9/leetcode-progress-tracker",
  },
  {
    name: "Resume Screener",
    description:
      "Embeddings + rules to rank resumes against a job profile; speeds up first-pass review.",
    image: "/Resume screener.webp",
    github: "https://github.com/Prudhviteja9/resume-screener",
    link: "https://github.com/Prudhviteja9/resume-screener",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects">
      <h1 className="my-10 text-center font-bold text-4xl">
        Projects
        <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded" />
      </h1>

      <div className="flex flex-col space-y-28">
        {projects.map((project, idx) => (
          <div key={idx}>
            <SlideUp offset="-300px 0px -300px 0px">
              <div className="flex flex-col animate-slideUpCubiBezier animation-delay-2 md:flex-row md:space-x-12">
                <div className="md:w-1/2">
                  <Link href={project.link} target="_blank">
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={1000}
                      height={1000}
                      className="rounded-xl shadow-xl hover:opacity-70"
                    />
                  </Link>
                </div>
                <div className="mt-8 md:w-1/2">
                  <h1 className="text-4xl font-bold mb-6">{project.name}</h1>
                  <p className="text-xl leading-7 mb-4 text-neutral-600 dark:text-neutral-400">
                    {project.description}
                  </p>
                  <div className="flex flex-row align-bottom space-x-4">
                    <Link href={project.github} target="_blank">
                      <BsGithub
                        size={30}
                        className="hover:-translate-y-1 transition-transform cursor-pointer"
                      />
                    </Link>
                    <Link href={project.link} target="_blank">
                      <BsArrowUpRightSquare
                        size={30}
                        className="hover:-translate-y-1 transition-transform cursor-pointer"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;

