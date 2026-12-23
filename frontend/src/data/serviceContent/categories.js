/* Unique text for the category pages that guide visitors to a service.
   Artificial Intelligence and Cloud use the full guides in core.js instead.
   choose: [what the visitor needs, service slug] */
export const categoryGuides = {
  "data-automation": {
    title: "Data and Automation Services: Pipelines, Documents, Workflows",
    description: "Find the right data or automation service: pipelines, ETL, document processing, OCR, data capture, workflow automation, integration or analytics.",
    heading: "Get data in, make it trustworthy, put it to work.",
    intro: ["These services sit along one line. Information arrives from documents, websites and other systems. It is cleaned and combined. Then it drives a report, a decision or the next step in a process.", "Start where the line breaks. If staff retype invoices, begin with documents. If reports disagree, begin with data engineering. If work waits for approval, begin with workflow."],
    choose: [["People retype details from invoices, forms or contracts", "intelligent-document-processing"], ["Reports disagree or arrive late", "data-engineering"], ["Requests get stuck between teams", "workflow-automation"], ["Two systems hold different versions of the same record", "api-integration"], ["Files must be merged and reshaped every week", "etl-elt-automation"], ["Scans need to become searchable text", "ocr-services"]],
    faqs: [["Should we fix our data before automating?", "Only the data that process uses. Cleaning everything first can delay useful work by a year."], ["What is the difference between OCR and document processing?", "OCR gives you the text on a page. Document processing finds the fields you need, checks them and sends them to another system."]],
  },
  "software-product-engineering": {
    title: "Software and Product Engineering: Build, Modernize, Test",
    description: "Software engineering services for internal systems, SaaS products, web applications, APIs, first versions, modernization and testing. See which fits.",
    heading: "The right service depends on who will use it.",
    intro: ["Software for your own staff, software you sell and software that replaces something old are three different jobs. Internal systems must fit existing habits. Products must win users and handle many customers safely. Replacements must not lose what the old system quietly did well.", "Tell us which of these you are facing and the choice of service becomes much simpler."],
    choose: [["Your process does not fit any product on the market", "custom-software-development"], ["You plan to sell software by subscription", "saas-development"], ["You need to test an idea with users before a full build", "mvp-development"], ["An existing application is hard to change", "product-modernization"], ["Several apps need one dependable back end", "backend-api-development"], ["Releases keep introducing faults", "quality-assurance-testing"]],
    faqs: [["Is an MVP the same as a prototype?", "No. A prototype is for learning and may be thrown away. An MVP is a small, real product that people can use."], ["Is it better to modernize or rebuild?", "Modernize in parts when the core rules are sound. Rebuild when the structure blocks nearly every change, and plan carefully for moving the data."]],
  },
  "digital-experience": {
    title: "Digital Experience: UX, Product and Website Design",
    description: "Design services covering user research, UI/UX, product design, websites and design systems, with an emphasis on clarity and accessibility.",
    heading: "Design that helps people finish what they came to do.",
    intro: ["A screen can look good and still leave people unsure what to press. We start from the task: what the person is trying to do, what they know at that moment and where they give up.", "The result is a set of tested screens and specifications that developers can build without guessing, including the empty, loading and error states that are usually forgotten."],
    choose: [["Users make mistakes or call for help", "ui-ux-design"], ["A new product idea needs shape", "product-design"], ["Your website does not explain what you do", "website-design-development"]],
    faqs: [["Do you test designs with real users?", "We recommend it. Even five short sessions with the right people usually reveal the main problems."], ["Can you design for an application another team will build?", "Yes. The work ends with specifications and a handover, and we can answer the developers’ questions while they build."]],
  },
  "advisory-transformation": {
    title: "Technology Advisory and Digital Transformation Services",
    description: "Advice for technology decisions: digital transformation, technology and product strategy, process review and planning before you commit a budget.",
    heading: "Decide well before you spend.",
    intro: ["The cheapest time to change a technology decision is before the contract is signed. This work is for leaders who have a choice to make and want the options, costs and risks set out plainly.", "Assignments are short and end with a decision, not only a presentation."],
    choose: [["Several departments need to change how they work", "digital-transformation"], ["You must choose a platform or set a technical direction", "technology-strategy"], ["You need to decide what a product should do next", "product-strategy"]],
    faqs: [["Do we have to use you for delivery afterwards?", "No. The findings are yours to use with any team."], ["How is this different from AI strategy?", "AI strategy looks at where AI is useful. This looks at processes, systems and products as a whole, and AI may be only a small part of the answer."]],
  },
  "managed-technology-services": {
    title: "Managed Technology Services: Maintenance and Support",
    description: "Care for live systems: application maintenance, product support, cloud operations and data pipeline monitoring. See which service fits your situation.",
    heading: "Live systems need regular care.",
    intro: ["Libraries go out of date, certificates expire, suppliers change their APIs and users find cases nobody imagined. Without planned care, a sound system becomes a risky one in a couple of years.", "Good maintenance starts with a list: what the system depends on, what could fail, who would notice and what should be updated first. That list decides which of these services you need."],
    choose: [["Bugs and updates pile up on a live application", "application-maintenance"], ["Users need help and small improvements", "product-support"], ["Nobody watches your cloud environment", "cloud-operations"]],
    faqs: [["Can you support software you did not build?", "Usually, after a review of the code, documentation and access. The review also shows the work needed to make it safe to maintain."], ["What should be maintained first?", "Start with anything exposed to the internet, anything holding personal data and any component that no longer receives security updates."]],
  },
};
