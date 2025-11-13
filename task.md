# **Test Assignment Brief: Contextual Prospect Generator**

---

## **Objective**

Build a small demonstration app that can take a **soft, natural-language description** of an ideal audience and automatically generate a **structured list of relevant entities** (companies, organizations, or individuals) enriched with AI-generated context and stored via **n8n**.

The goal is to assess your ability to integrate **AI reasoning** with **automation and data management**.

You are free to use any open APIs or mock data sources — the focus is on logic, flow, and system design, not proprietary data access.

---

## **Core Use Case**

A user should be able to enter a brief like:

- “Mid-sized industrial manufacturers in Germany focusing on sustainability.”
- “Founders of logistics companies that exited in the past five years.”
- “Organizations in North America involved in waste-to-energy research.”

The system should then:

1. Interpret and structure that request into search parameters.
2. Generate a candidate list of matching companies or people.
3. Enrich each entity with short, AI-generated contextual data (e.g., what they do, location, notable facts).
4. Store the structured results in a database via **n8n**.

Display the data in a lightweight UI.

---

## **Deliverables**

You are free to design and build this as you see fit, but your submission should include:

1. **Functional prototype**
    - Front-end: simple input form (plain text input + “Generate” button).
    - Output: structured table or list of entities with AI-generated summaries.
    - Minimum fields:
        - Name (company or person)
        - Type (company / person / organization)
        - Location (if available)
        - Summary (AI-generated)
        - Relevance score (AI-assigned)
        - Source or reference (real or mock).
2. **n8n integration**
    - Use n8n for at least one key orchestration step, e.g.:
        - Storing enriched results into a NocoDB, Airtable, or PostgreSQL table.
        - Triggering enrichment workflows or follow-up AI calls.
        - Sending notifications (e.g., via Slack, email, or webhook).
3. **Documentation**
    - Brief technical note explaining:
        - The architecture and data flow.
        - The reasoning behind your design choices.
        - How the AI component was integrated (prompting, model selection, etc.).
        - How n8n fits into the workflow.
    - Include example prompts or queries that demonstrate the system’s range.
4. **Optional bonus features (not required, but impressive if added):**
    - A simple dashboard or search interface to filter and view results.
    - Relationship discovery between entities (e.g., shared industries, locations).
    - Automatic deduplication across multiple searches.
    - Export to CSV or Google Sheets.

---

## **Evaluation Criteria**

| Category | What We’re Looking For |
| --- | --- |
| **AI Reasoning Quality** | Ability of the model to interpret vague input and produce structured, relevant results. |
| **System Architecture** | Logical flow between AI, application layer, and n8n automation. |
| **Integration Skill** | Correct use of APIs, webhooks, and database or CRM connectors via n8n. |
| **Data Quality** | Coherence, variety, and organization of the output dataset. |
| **Scalability Thinking** | Evidence that the solution could be extended to handle more queries or deeper enrichment. |
| **UX Simplicity** | Clean, intuitive interface demonstrating functional clarity. |
| **Documentation** | Clear explanation of how the system works and how to run it. |

---

## **Technical Notes**

- You may use **any tech stack** you’re comfortable with (Node, Python, React, Vue, etc.).
- For AI, you may use **OpenAI, Anthropic, or open-source LLMs** via API.
- You **must** use a modern building tool like google ai studio, cursor, replit or other to build this.
- For data storage, use **NocoDB**, **Airtable**, or another table database of your choice.
- **n8n integration is mandatory** — at least one meaningful orchestration step must occur through n8n.
- Mock data or limited scraping is fine; focus on showing workflow and intelligence rather than scale.

---

## **Submission**

- Deliver within 2 **days** of receiving the brief.
- Share:
    - Link to hosted demo or video walkthrough.
    - Access to the n8n workflow.
    - Documentation and code repository.

---

## **Purpose**

This is a small, contained project designed to show how you approach:

- Translating real-world objectives into working software.
- Combining AI intelligence with structured automation.
- Building modular, extensible systems that could evolve into production-grade tools.