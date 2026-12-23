/* Questions shown on /faq and used for its structured data.
   Keep answers factual: no prices, client names or results that are not verified. */
export const answers = [
  {
    question: "What does ARINSA AI MINDS do?",
    answer: [
      "ARINSA AI MINDS is a technology company in Kolkata, India. It designs and builds AI applications, workflow automation, custom software, data pipelines and cloud systems for organizations.",
    ],
    links: [["About ARINSA AI MINDS", "/about"], ["All services", "/services"]],
  },
  {
    question: "What AI services does ARINSA AI MINDS provide?",
    answer: [
      "The AI services cover strategy and consulting, generative AI applications, retrieval-augmented generation (RAG), AI agents, machine learning, natural language processing, computer vision, and responsible AI and governance.",
      "Data engineering, API integration, software development and cloud services support those projects, because most AI systems depend on them.",
    ],
    links: [["Artificial intelligence services", "/services/artificial-intelligence"], ["All services", "/services"]],
  },
  {
    question: "How can a business implement generative AI?",
    answer: [
      "Start with one specific task that takes real time today, such as answering questions from internal documents or drafting routine replies. Check that the information it needs is available, accurate and permitted for that use.",
      "Then build a small version, test it with real examples, and have people review its output. Expand only when the results are reliable and someone in your organization is responsible for the system.",
    ],
    links: [["Generative AI development", "/services/artificial-intelligence/generative-ai-development"], ["How to identify high-value AI use cases", "/blog/identifying-high-value-ai-use-cases"]],
  },
  {
    question: "What is enterprise AI automation?",
    answer: [
      "Enterprise AI automation uses AI inside a business process to handle steps that fixed rules cannot, such as reading documents, sorting requests or summarizing information. Ordinary software then moves the work to the next step.",
      "A well-designed process keeps a record of each action and sends unclear or important cases to a person.",
    ],
    links: [["Workflow automation", "/services/data-automation/workflow-automation"], ["Intelligent document processing", "/services/data-automation/intelligent-document-processing"]],
  },
  {
    question: "How can a company implement RAG?",
    answer: [
      "Retrieval-augmented generation (RAG) lets a language model answer from your own approved documents. The usual steps are to choose the sources, split and index them, retrieve the relevant passages for each question, and generate an answer that cites them.",
      "Access permissions, keeping content up to date, and testing with real questions matter as much as the choice of model.",
    ],
    links: [["RAG services", "/services/artificial-intelligence/rag-solutions"], ["Building a production-ready RAG application", "/blog/building-production-ready-rag-application"]],
  },
  {
    question: "How can AI agents automate business workflows?",
    answer: [
      "An AI agent can read a request, decide which step comes next, and use approved tools such as a CRM, a database or email to complete it. This suits work with several steps and varied inputs.",
      "Agents should have limited permissions, a log of what they did, and human approval for actions that carry financial, legal or customer impact.",
    ],
    links: [["AI agents and agentic automation", "/services/artificial-intelligence/ai-agents"], ["Human-in-the-loop AI agent design", "/blog/human-in-the-loop-ai-agent-design"]],
  },
  {
    question: "How much does an enterprise AI solution cost?",
    answer: [
      "There is no standard price. The cost depends on the scope, the condition of your data, the number of systems to connect, security requirements, and expected usage. AI model and hosting fees are usually ongoing costs on top of development.",
      "ARINSA AI MINDS prepares a quotation after reviewing your requirements. A small proof of concept is often a sensible way to limit the first commitment.",
    ],
    links: [["Request a quotation", "/contact"]],
  },
  {
    question: "How can AI be integrated with existing business systems?",
    answer: [
      "AI is normally connected through APIs, so your current CRM, ERP or database stays in place and the AI service exchanges data with it. Older systems without an API can often be connected through file exchange, database access or a small integration layer.",
      "Access rights, data flows and error handling should be agreed before development starts.",
    ],
    links: [["API and system integration", "/services/data-automation/api-integration"]],
  },
  {
    question: "What industries does ARINSA AI MINDS work with?",
    answer: [
      "ARINSA AI MINDS designs solutions for organizations in finance and banking, insurance, healthcare and life sciences, retail and e-commerce, manufacturing, logistics, telecommunications, education, real estate, government, energy and utilities, legal and professional services, and technology companies.",
    ],
    links: [["Industries", "/industries"]],
  },
  {
    question: "How can a business start its AI transformation?",
    answer: [
      "List the processes that are slow, repetitive or error-prone, then compare them by business value, data readiness, risk and effort. Choose one with a clear owner and a result you can measure.",
      "Use that first project to settle how your organization handles data access, review and support. Those decisions make later projects faster.",
    ],
    links: [["AI strategy and consulting", "/services/artificial-intelligence/ai-strategy-consulting"], ["Discuss your AI project", "/contact"]],
  },
  {
    question: "How does a project with ARINSA AI MINDS run?",
    answer: [
      "A project has five stages: discover, design, develop, deploy and optimize. Each stage ends with something you can review and a decision, such as approving the scope or choosing what to build next.",
      "You can begin with an assessment, a proof of concept or a first release, depending on how much is still uncertain.",
    ],
    links: [["How we work", "/how-we-work"]],
  },
  {
    question: "Can organizations outside India contact ARINSA AI MINDS?",
    answer: [
      "Yes. The company is based in Kolkata, India, and welcomes enquiries from other countries. Office hours are Monday to Friday, 9 AM to 7 PM India time (UTC+5:30), which overlaps with the working day in the Gulf and Singapore and with the morning in Europe.",
      "For North America, email is the simplest way to start. Include your time zone when you suggest a call.",
    ],
    links: [["Contact and office hours", "/contact"]],
  },
  {
    question: "What should we include in a first enquiry?",
    answer: [
      "Describe the process you want to improve, who does it today, which software is involved and what a good result would be. Mention any deadline or rules about where data may be stored.",
      "A full specification is not needed. Please do not send passwords or confidential records in the form.",
    ],
    links: [["Send an enquiry", "/contact"], ["How to prepare", "/how-we-work"]],
  },
];
