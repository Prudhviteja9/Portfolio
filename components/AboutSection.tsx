import React from "react"
import Image from "next/image"

const skills = [
  // 🔹 Core Programming & Development
{ skill: "Python" },
{ skill: "SQL" },
{ skill: "JavaScript" },
{ skill: "TypeScript" },
{ skill: "React" },
{ skill: "Next.js" },
{ skill: "Tailwind CSS" },
{ skill: "HTML" },
{ skill: "CSS" },
{ skill: "Git" },
{ skill: "GitHub" },
{ skill: "Jupyter Notebooks" },
{ skill: "Streamlit" },
{ skill: "Flask" },
{ skill: "FastAPI" },
{ skill: "REST APIs" },
{ skill: "Docker" },

// 🔹 Machine Learning, AI & Data Science
{ skill: "Machine Learning" },
{ skill: "Deep Learning" },
{ skill: "Natural Language Processing (NLP)" },
{ skill: "Retrieval-Augmented Generation (RAG)" },
{ skill: "Prompt Engineering" },
{ skill: "LangChain" },
{ skill: "OpenAI API" },
{ skill: "Scikit-Learn" },
{ skill: "TensorFlow" },
{ skill: "PyTorch" },
{ skill: "Pandas" },
{ skill: "NumPy" },
{ skill: "Matplotlib" },
{ skill: "Seaborn" },
{ skill: "Data Visualization" },

// 🔹 Analytics & Business Intelligence
{ skill: "Tableau" },
{ skill: "Power BI" },
{ skill: "Data Modeling" },
{ skill: "ETL (Extract, Transform, Load)" },
{ skill: "Exploratory Data Analysis (EDA)" },
{ skill: "A/B Testing" },
{ skill: "Excel (Advanced Analytics)" },
{ skill: "Power Query" },
{ skill: "KPI Dashboards" },
{ skill: "Business Intelligence" },

// 🔹 Forecasting, Statistics & Finance
{ skill: "Time Series Forecasting" },
{ skill: "Time Series Analysis" },
{ skill: "Financial Forecasting" },
{ skill: "Scenario Modeling" },
{ skill: "Profitability Analysis" },
{ skill: "Cost Optimization" },
{ skill: "Investment Analysis" },
{ skill: "Revenue Modeling" },
{ skill: "Budgeting & Financial Planning" },
{ skill: "Financial Modeling (Excel / Python)" },
{ skill: "Corporate Finance" },
{ skill: "Descriptive & Predictive Analytics" },

// 🔹 Cloud & Deployment
{ skill: "Google Cloud Platform (GCP)" },
{ skill: "Amazon Web Services (AWS)" },

// 🔹 Data & Algorithmic Fundamentals
{ skill: "Algorithms" },
{ skill: "Data Structures" },
{ skill: "PostgreSQL" },
{ skill: "MySQL" },
{ skill: "Database Design" },
{ skill: "Data Pipelines" }

]

const AboutSection = () => {
  return (
    <section id="about">
      <div className="my-12 pb-12 md:pt-16 md:pb-48">
        <h1 className="text-center font-bold text-4xl">
          About Me
          <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded"></hr>
        </h1>

        <div className="flex flex-col space-y-10 items-stretch justify-center align-top md:space-x-10 md:space-y-0 md:p-4 md:flex-row md:text-left">
          <div className="md:w-1/2 ">
            <h1 className="text-center text-2xl font-bold mb-6 md:text-left">
              Get to know me!
            </h1>
            <p>
              Hi, my name is Prudhvi Teja Yedla and I am a{" "}
              <span className="font-bold">{"highly ambitious"}</span>,
              <span className="font-bold">{" self-motivated"}</span>, and
              <span className="font-bold">{" driven"}</span> Data Analyst / AI Developer
              passionate about turning data and AI into impactful business solutions
            </p>
            <br />
            <p>
              I graduated from Florida Atlantic University in 2025 with an MS in Data Science & Analytics and have been building data and AI applications ever since.
            </p>
            <br />
            <p>
              I have a wide range of hobbies and passions that keep me energized. Whether I’m experimenting with AI projects, diving into analytics, exploring new places, or creating digital content, I’m always 
              curious and love pushing myself to learn and grow.
            </p>
            <br />
            <p>
              I believe that you should{" "}
              <span className="font-bold text-teal-500">
                never stop growing
              </span>{" "}
              and that&#39;s what I strive to do, I have a passion for
              technology and a desire to always push the limits of what is
              possible. I am excited to see where my career takes me and am
              always open to new opportunities. 🙂
            </p>
          </div>
          <div className="text-center md:w-1/2 md:text-left">
            <h1 className="text-2xl font-bold mb-6">My Skills</h1>
            <div className="flex flex-wrap flex-row justify-center z-10 md:justify-start">
              {skills.map((item, idx) => {
                return (
                  <p
                    key={idx}
                    className="bg-gray-200 px-4 py-2 mr-2 mt-2 text-gray-500 rounded font-semibold"
                  >
                    {item.skill}
                  </p>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
