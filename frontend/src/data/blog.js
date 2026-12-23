import { readingMinutes } from "./articleContent";
import aiImage from "../assets/blog-featured.jpg"; import ragImage from "../assets/blog1.jpg"; import etlImage from "../assets/blog2.jpg"; import agentImage from "../assets/blog3.jpg"; import docImage from "../assets/blog4.jpg"; import productImage from "../assets/blog5.jpg";
export const blogCategories=[['artificial-intelligence','Artificial Intelligence','Practical guidance on designing, evaluating and deploying AI systems.'],['generative-ai','Generative AI','Enterprise assistants, RAG and model evaluation.'],['ai-agents','AI Agents','Tools, workflows and appropriate human approvals.'],['data-engineering','Data Engineering','Pipelines, quality, integration and analytics systems.'],['automation','Automation','Document, approval and operational workflows.'],['software-development','Software Development','Reliable web applications, APIs and enterprise systems.'],['product-engineering','Product Engineering','MVPs, SaaS platforms and modernization.'],['cloud-devops','Cloud and DevOps','Deployment, monitoring and scalable operations.']].map(([slug,name,description])=>({slug,name,description}));
/* Card details. The text is in articleContent.js.

   Fill in reviews[slug] once a named person has checked an article:
     author     the real writer or reviewer, who must work at ARINSA (search engines are told so)
     published  the real date, "YYYY-MM-DD"
   The article then loses its draft label and enters search and the sitemap. */
const reviews = {
  // "designing-reliable-data-pipelines": { author: "", published: "" },
};
const article=(title,slug,category,image,excerpt,tags,services,featured=false)=>({id:slug,title,slug,category,image,excerpt,tags,services,featured,status:"published",contentType:"Technical Guide",readingTime:readingMinutes(slug),author:"ARINSA AI MINDS",reviewed:Boolean(reviews[slug]?.author&&reviews[slug]?.published),...reviews[slug]});
export const articles=[
article('Building a Production-Ready RAG Application','building-production-ready-rag-application','generative-ai',ragImage,'A practical guide to retrieval, grounded responses, evaluation and controls for private business knowledge.',['RAG','Large Language Models','Vector Databases'],['rag-solutions','generative-ai-development'],true),
article('How to Identify High-Value AI Use Cases','identifying-high-value-ai-use-cases','artificial-intelligence',aiImage,'A structured way to assess business value, feasibility, risk and ownership before committing to an AI initiative.',['Enterprise AI','AI Governance','Responsible AI'],['ai-strategy-consulting']),
article('Designing Reliable Data Pipelines','designing-reliable-data-pipelines','data-engineering',etlImage,'How clear contracts, validation and observable operations make data pipelines easier to trust and maintain.',['ETL','Data Pipelines','Data Quality'],['data-engineering','etl-elt-automation']),
article('Human-in-the-Loop AI Agent Design','human-in-the-loop-ai-agent-design','ai-agents',agentImage,'Why approvals, escalation rules and operational visibility matter when AI agents use tools and complete multi-step work.',['AI Agents','Workflow Automation','AI Governance'],['ai-agents','workflow-automation']),
article('Designing Human Review for Document AI','designing-human-review-for-document-ai','automation',docImage,'A practical framework for combining extraction, confidence signals and reviewer workflows in document-processing systems.',['OCR','Document AI','Workflow Automation'],['intelligent-document-processing','ocr-services']),
article('From MVP to a Scalable Product Foundation','from-mvp-to-scalable-product-foundation','product-engineering',productImage,'How to retain learning speed while strengthening architecture, access control, delivery practices and product operations.',['MVP Development','SaaS','Product Modernization'],['mvp-development','product-modernization','saas-development']),
];
export const publishedArticles=articles.filter(a=>a.status==='published'); export const articleBySlug=Object.fromEntries(publishedArticles.map(a=>[a.slug,a]));
