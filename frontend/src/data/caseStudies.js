/* image: shown on the site. shareImage: JPG for shared links, because some apps do not show WebP. */
import fraudImage from "../assets/web/ai-fraud-detection.webp"; import fraudShare from "../assets/optimized/ai-fraud-detection.jpg";
import recommendationImage from "../assets/web/recommendation-engine.webp"; import recommendationShare from "../assets/optimized/recommendation-engine.jpg";
import medicalImage from "../assets/web/medical-image-analysis.webp"; import medicalShare from "../assets/optimized/medical-image-analysis.jpg";
import partsImage from "../assets/web/case_studies_parts_intelligence.webp"; import partsShare from "../assets/case_studies_parts_intelligence.jpg";
import ragImage from "../assets/web/case_studies_rag_assistant.webp"; import ragShare from "../assets/case_studies_rag_assistant.jpg";
import procurementImage from "../assets/web/case_studies_procurement_ai.webp"; import procurementShare from "../assets/case_studies_procurement_ai.jpg";
/* Card details. The page text is in conceptContent.js. */
const study=(title,slug,industry,classification,[image,shareImage],summary,services,technologies)=>({id:slug,title,slug,industry,classification,image,shareImage,summary,services,technologies});
export const caseStudies=[
study("AI-Powered Fraud Detection System","ai-powered-fraud-detection","Financial Services","Solution concept",[fraudImage,fraudShare],"Rank alerts, explain them in plain words and leave the decision to an investigator.",["machine-learning","data-engineering","responsible-ai-governance"],["Python","Machine learning","SQL","Analytics"]),
study("Personalized Recommendation Engine","personalized-recommendation-engine","Retail and Consumer","Solution concept",[recommendationImage,recommendationShare],"Suggest products that suit the visitor and are in stock, using the session before the profile.",["machine-learning","data-engineering","api-integration"],["Python","Machine learning","REST APIs","SQL"]),
study("Medical Image Workflow Support","medical-image-analysis","Healthcare and Life Sciences","Solution concept",[medicalImage,medicalShare],"Check, protect and sort images before a specialist reads them. Not a diagnostic product.",["computer-vision","custom-software-development","responsible-ai-governance"],["Computer vision","Python","Secure APIs"]),
study("Manufacturing Knowledge Search Platform","parts-intelligence-platform","Manufacturing and Industrial","Solution concept",[partsImage,partsShare],"Find the right drawing, part or past repair from a number, a label or a symptom.",["rag-solutions","data-capture","custom-software-development"],["RAG","Python","React","PostgreSQL"]),
study("RAG-Based Enterprise Knowledge Assistant","enterprise-knowledge-assistant","Technology, SaaS and Digital Platforms","Solution concept",[ragImage,ragShare],"Answer staff questions from approved documents, within each person’s access rights, with sources.",["rag-solutions","generative-ai-development","ai-agents"],["Large language models","RAG","Vector databases","FastAPI"]),
study("AI Procurement Automation System","procurement-automation-system","Logistics, Transportation and Supply Chain","Solution concept",[procurementImage,procurementShare],"Move a purchase from request to payment with clear approvals and automatic matching.",["workflow-automation","intelligent-document-processing","api-integration"],["Python","OCR","REST APIs","PostgreSQL"]),
];
export const caseStudyBySlug=Object.fromEntries(caseStudies.map(item=>[item.slug,item]));
