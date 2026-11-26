// Single source for personal details used across the site.
// SITE_URL: change this if Netlify gives the site a different address,
// or when you buy a domain.
export const SITE_URL = "https://ajayathithan.netlify.app";

export const profile = {
  name: "Ajayathithan G",
  short: "Ajay",
  role: "Data Engineer",
  location: "Dublin, Ireland",
  email: "ajayathithang183@gmail.com",
  phone: "+353 899893028",
  linkedin: "https://www.linkedin.com/in/ajayathithan-g",
  linkedinLabel: "linkedin.com/in/ajayathithan-g",
  description:
    "Data engineer in Dublin. 3+ years at Amdocs on AT&T's data warehouse, including a 1,000+ table Teradata-to-Snowflake migration. MSc Data Analytics at the National College of Ireland, researching when an LLM's fix to a broken pipeline is safe to apply.",
};

export const skills: Record<string, string[]> = {
  warehousing: [
    "Snowflake (Snowpipe, Snowpark, stored procedures)",
    "Snowflake performance tuning",
    "Teradata",
    "Oracle",
    "DuckDB",
    "Data modelling",
    "ETL/ELT design",
    "Cloud migration",
  ],
  data_quality: [
    "Data validation",
    "Source-to-target reconciliation",
    "dbt tests",
    "Control totals",
    "Root-cause analysis",
  ],
  pipelines: [
    "dbt",
    "Apache Airflow",
    "IBM TWS",
    "Informatica",
    "Oracle GoldenGate",
    "Kafka",
    "AzCopy",
    "SFTP / Connect:Direct",
  ],
  languages: ["SQL", "Python", "Shell scripting", "JavaScript", "HTML/CSS"],
  cloud: ["Microsoft Azure (Storage, Event Hub, Data Lake)", "Snowflake", "Databricks"],
  ai_analytics: [
    "LLMs (Llama 4 Maverick, Qwen2.5-Coder)",
    "Machine learning",
    "Deep learning",
    "Statistics (McNemar's test)",
    "BI dashboards and reporting",
    "Streamlit",
  ],
};

export const certs = [
  { when: "Sept 2025", name: "SnowPro Advanced: Architect", note: "Snowflake · valid to Sept 2027" },
  { when: "Dec 2024", name: "SnowPro Advanced: Data Engineer", note: "Snowflake · valid to Sept 2027" },
  { when: "Aug 2024", name: "SnowPro Core", note: "Snowflake · valid to Sept 2027" },
];
