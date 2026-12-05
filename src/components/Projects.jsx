import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./Projects.css";

/* =========================
   PROJECT COVER IMAGES
========================= */

const covers = import.meta.glob(
  "../assests/*-cover.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

/* Dedicated square lens previews */

const lensImages = import.meta.glob(
  [
    "../assests/*-lens.webp",
    "../assests/RepoFix AI code diff close-up-3.png",
    "../assests/Copper Flow Spreadsheet Review-4.png",
    "../assests/FirmFlow 360 workflow screens-5.png",
    "../assests/SpendWise laptop and phone mockup-2.png",
    "../assests/Split-tone heritage arch restoration-1.png",
    "../assests/Teal finance dashboard with AI insights-6.png",
    "../assests/Warm orange NGO resource dashboard-8.png",
    "../assests/Hindi-English news summarizer-7.png",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const lensFiles = {
  "repofix-ai": "RepoFix AI code diff close-up-3.png",
  "supplier-offer-sheet-converter": "Copper Flow Spreadsheet Review-4.png",
  "firmflow360": "FirmFlow 360 workflow screens-5.png",
  "spendwise": "SpendWise laptop and phone mockup-2.png",
  "heritage-image-restoration": "Split-tone heritage arch restoration-1.png",
  "fintrack-ai": "Teal finance dashboard with AI insights-6.png",
  "ngo-resource-management": "Warm orange NGO resource dashboard-8.png",
  "news-summarizer": "Hindi-English news summarizer-7.png",
};

const getLensImage = (slug) =>
  lensImages[`../assests/${slug}-lens.webp`] ||
  lensImages[`../assests/${lensFiles[slug]}`] ||
  null;

/* Only non-confidential screenshots */

const screenshots = import.meta.glob(
  [
    "../assests/repofix.png",
    "../assests/firmflow.png",
    "../assests/fintrack.png",
    "../assests/ngo.png",
    "../assests/news.png",
    "../assests/restoration.png",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const getCover = (slug) =>
  covers[`../assests/${slug}-cover.webp`] || null;

const getScreenshot = (name) =>
  screenshots[`../assests/${name}`] || null;

/* =========================
   PROJECT DATA
========================= */

const projects = [
  {
    "slug": "repofix-ai",
    "title": "RepoFix AI",
    "category": "Agentic AI & Developer Tools",
    "timeline": "Oct – Nov 2026",
    "initials": "RF",
    "color": "#a695f7",
    "visualText": "INSPECT. REASON. FIX.",
    "description": "An end-to-end, AI-assisted software maintenance system that investigates GitHub issues, traces likely root causes to verifiable source code, generates patches and regression tests, and validates the exact proposed changes before creating a human-approved draft pull request. I built separate investigation and validation experiences, with safeguards at each transition rather than allowing an AI agent to modify a repository autonomously.",
    "problem": "Developers spend considerable time navigating unfamiliar codebases, reproducing defects, identifying root causes, and validating proposed fixes. An AI-generated patch alone is not sufficient: it may cite nonexistent evidence, modify unrelated files, or pass tests that do not reproduce the original problem. RepoFix AI addresses this gap by connecting source-grounded investigation, reviewable patch proposals, controlled test execution, and explicit developer approval into one workflow.",
    "features": [
      "GitHub OAuth sign-in and session-based access to investigation and validation workflows.",
      "Repository selection, read-only inspection, file discovery, code search and bounded source-reading tools.",
      "Source-grounded AI reports with verifiable file and line citations; insufficient evidence is reported instead of inventing a root cause.",
      "Configurable OpenAI and Gemini model providers for investigation and proposal generation.",
      "Evidence-backed fix proposals containing the original and proposed file contents, reviewable diffs and regression tests.",
      "Human approval or rejection of the exact proposed patch, with persistent decision history and patch integrity checks.",
      "Separate baseline and patched Docker validation runs using the same selected Python/pytest tests.",
      "Saved investigation, proposal, review-decision and validation histories for revisiting previous work.",
      "Explicit confirmation before creating a draft PR on a separate GitHub branch, leaving the default branch untouched.",
      "140+ automated backend tests developed across the project."
    ],
    "detailStack": [
      "React.js",
      "Vite",
      "Python",
      "FastAPI",
      "OpenAI Agents SDK",
      "OpenAI / Gemini",
      "GitHub OAuth",
      "GitHub REST API",
      "HTTPX",
      "Pydantic Settings",
      "SQLite",
      "Docker",
      "Pytest"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "How the system is built.",
        "items": [
          {
            "title": "Frontend — React + Vite",
            "body": "Separate GitHub Investigation and Validation experiences for repository selection, reviewing reports and diffs, recording decisions, viewing validation comparisons, and initiating draft PR publication."
          },
          {
            "title": "Backend — FastAPI",
            "body": "Dedicated API routes for authentication, repositories, investigations, proposals and validations, composed through a configurable application that supports independent test setup."
          },
          {
            "title": "Agent execution — OpenAI Agents SDK",
            "body": "Bounded read-only repository tools provide source context to the configured OpenAI or Gemini model. Report citations are checked against the excerpts actually retrieved before accepting a grounded investigation."
          },
          {
            "title": "Persistence — SQLite",
            "body": "Account-scoped history stores preserve investigations, fix proposals, review decisions and validation results, allowing saved comparisons to be reopened without repeating the AI investigation."
          },
          {
            "title": "Validation and publication",
            "body": "A trusted Python/pytest Docker runtime executes baseline and patched phases. Publication uses a separate GitHub write token and verifies that the branch matches the validated proposal."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From issue to verified draft PR.",
        "items": [
          {
            "title": "01 — Authenticate and select a repository",
            "body": "Sign in with GitHub, choose a repository and describe the issue to investigate."
          },
          {
            "title": "02 — Investigate with source evidence",
            "body": "Inspect the repository through bounded read-only tools and generate a likely-cause report with verified citations, or report insufficient evidence."
          },
          {
            "title": "03 — Generate a fix and review the diff",
            "body": "Create a proposed patch and regression tests, show original and proposed files, and allow the developer to approve or reject the exact changes."
          },
          {
            "title": "04 — Validate the approved patch",
            "body": "Execute identical selected tests against original and patched code in separate Docker containers and preserve the comparison."
          },
          {
            "title": "05 — Confirm draft PR publication",
            "body": "After a separate human confirmation, create a new branch and a draft pull request containing the verified patch and test results."
          }
        ]
      },
      {
        "label": "03.3 / RELIABILITY AND SAFETY",
        "heading": "Engineering for controlled AI actions.",
        "items": [
          {
            "title": "Grounded evidence",
            "body": "Source citations are validated against retrieved excerpts. Tool-call budgets, request timeouts and provider error handling constrain investigation execution."
          },
          {
            "title": "Approval integrity",
            "body": "Proposal review is tied to the exact patch hash and revision; changed or rejected approval blocks future validation until a valid decision is recorded."
          },
          {
            "title": "Restricted test execution",
            "body": "A trusted Docker image uses an unprivileged user and runs original and patched payloads separately. Payload hashes, execution timeouts and cleanup controls help protect the validation process."
          },
          {
            "title": "Controlled repository writes",
            "body": "Read-only inspection and draft PR creation use separate credentials. Publication checks repository ownership, verified file changes and the current base commit; workflow and Git metadata changes are blocked."
          }
        ]
      }
    ],
    "outcome": "In a reproducible FastAPI order-quantity bug, the original API rejected a valid order of quantity 1. RepoFix identified the boundary condition, generated a fix and regression tests, and ran the same three selected tests in its Docker sandbox. The original implementation passed 2 of 3 tests (about 67%); the patched implementation passed all 3 (100%). A verified draft PR was created on a separate branch, and the demo repository's default branch was left untouched.",
    "scope": "The complete fix-to-PR workflow currently targets public repositories owned by the signed-in account. Private repositories can be inspected with a configured read-only token. The bundled validation runtime supports Python/pytest; validation results describe the selected tests, not a guarantee of correctness across the entire repository. Local validation and draft PR creation are available in development mode.",
    "stack": [
      "React.js",
      "Python",
      "FastAPI",
      "OpenAI Agents SDK",
      "Docker",
      "Pytest"
    ],
    "image": "repofix.png",
    "github": "https://github.com/ruhani11/repofix-ai",
    "demo": "https://github.com/ruhani11/repofix-demo/pull/1",
    "demoLabel": "View Verified Draft PR ↗",
    "confidential": false
  },
  {
    "slug": "supplier-offer-sheet-converter",
    "title": "Supplier Offer Sheet Converter",
    "category": "Enterprise Automation & Data Engineering",
    "timeline": "Jul – Aug 2026",
    "initials": "OS",
    "color": "#e3b66e",
    "visualText": "TRANSFORM. VALIDATE. EXPORT.",
    "description": "An enterprise data-engineering proof of concept for transforming heterogeneous supplier offer spreadsheets into consistent, reviewable records. I developed an interactive React and AG Grid review experience that bridges automated data transformation and human validation, allowing users to correct exceptions before approving standardized Excel exports.",
    "problem": "Supplier offer sheets may represent equivalent information using different column layouts, naming conventions and data formats. Manual conversion is repetitive and makes it difficult to identify missing or inconsistent information before downstream use. The challenge was to accommodate varying input formats without treating every transformed row as automatically reliable.",
    "features": [
      "Supplier-specific spreadsheet transformation into a common output structure.",
      "Interactive AG Grid dashboard for reviewing transformed records.",
      "Field-level validation to identify missing or inconsistent values.",
      "Editable review cells for correcting individual data issues.",
      "Bulk correction workflows for repeated data quality issues.",
      "Structured review of transformed records before output generation.",
      "Approval-controlled Excel exports to separate review from final delivery."
    ],
    "outcome": "Delivered a functional proof of concept combining spreadsheet transformation, interactive validation, bulk corrections and approval-controlled exports. The project demonstrates practical frontend engineering and data-quality workflows for enterprise automation.",
    "stack": [
      "React.js",
      "AG Grid",
      "Data Validation",
      "Excel Automation"
    ],
    "confidential": true,
    "detailStack": [
      "React.js",
      "AG Grid",
      "Data Transformation",
      "Data Validation",
      "Spreadsheet Processing",
      "Excel Automation"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "Designed around data quality.",
        "items": [
          {
            "title": "Input transformation",
            "body": "Different spreadsheet structures are mapped into a standardized representation before review."
          },
          {
            "title": "Review interface",
            "body": "The React dashboard presents normalized records in an interactive AG Grid table, supporting inspection and corrections."
          },
          {
            "title": "Validation layer",
            "body": "Field-level checks highlight data problems that require user attention rather than burying them in a raw spreadsheet."
          },
          {
            "title": "Approval and export",
            "body": "The workflow separates editable review records from the approved Excel output."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From supplier file to reviewed output.",
        "items": [
          {
            "title": "01 — Transform",
            "body": "Process an incoming supplier offer sheet into a consistent tabular structure."
          },
          {
            "title": "02 — Inspect",
            "body": "Review transformed fields and validation flags in the grid."
          },
          {
            "title": "03 — Correct",
            "body": "Resolve individual discrepancies or apply bulk corrections to recurring issues."
          },
          {
            "title": "04 — Review and approve",
            "body": "Confirm the corrected dataset before triggering the controlled export."
          },
          {
            "title": "05 — Export",
            "body": "Produce a standardized Excel file from the approved records."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Why human review matters.",
        "items": [
          {
            "title": "Schema consistency",
            "body": "A common representation reduces the need to build a different review experience for each spreadsheet format."
          },
          {
            "title": "Exception-driven review",
            "body": "Validation helps users concentrate on problematic fields instead of inspecting every value manually."
          },
          {
            "title": "Controlled output",
            "body": "An explicit approval step ensures that transformation is not treated as the same event as acceptance."
          }
        ]
      }
    ],
    "scope": "This was a confidential enterprise proof of concept. Client identities, supplier names, original spreadsheets, internal implementation details, source code and deployment links are intentionally omitted. The cover is a conceptual illustration."
  },
  {
    "slug": "firmflow360",
    "title": "FirmFlow 360",
    "category": "Enterprise Workflow Management",
    "timeline": "May – Jun 2026",
    "initials": "FF",
    "color": "#79a7db",
    "visualText": "ORGANIZE. CONNECT. MANAGE.",
    "description": "A MERN-stack practice management platform for Chartered Accountant firms, bringing client onboarding, staff coordination, assignment tracking and document handling into one role-aware application. The emphasis is on backend authorization, document lifecycle management and connecting operational records to the people responsible for them.",
    "problem": "Professional firms often coordinate work through spreadsheets, messages and disconnected file storage. This makes it difficult to track who owns an assignment, whether required documents have been received and which work is awaiting review. The project explores a centralized alternative with explicit roles and structured relationships between clients, staff, assignments and documents.",
    "features": [
      "Three role-based experiences for Admin, Staff and Client users.",
      "JWT-protected API routes and bcrypt-based password hashing.",
      "Client onboarding and staff profile management.",
      "Assignment creation, delegation, progress tracking and closure.",
      "Role-specific document upload and retrieval endpoints.",
      "Document replacement and deletion operations with authorization checks.",
      "Administrative document status updates and assignment linking.",
      "Client and assignment ownership checks and MongoDB identifier validation.",
      "Activity logging and recipient-specific in-app document notifications.",
      "Role-based dashboards for managing operational information."
    ],
    "outcome": "Implemented 10 role-protected Express.js document API endpoints covering upload, retrieval, review status, assignment linking, file replacement and deletion. The project demonstrates relational thinking in a document database, API design and multi-role business workflow engineering.",
    "stack": [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT"
    ],
    "image": "firmflow.png",
    "github": "https://github.com/ruhani11/firmflow360",
    "confidential": false,
    "detailStack": [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Multer",
      "REST APIs",
      "Postman",
      "Git / GitHub"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "A modular MERN application.",
        "items": [
          {
            "title": "Presentation layer",
            "body": "React components and role-based views separate the tasks performed by admins, staff and clients."
          },
          {
            "title": "API layer",
            "body": "Express routes, controllers and authentication middleware organize the backend around individual business modules."
          },
          {
            "title": "Data model",
            "body": "Mongoose models connect users, staff profiles, client profiles, assignments and document metadata."
          },
          {
            "title": "File handling",
            "body": "Multer processes multipart file uploads; document metadata retains the original filename, storage path, file type, uploader and review status."
          },
          {
            "title": "Operational events",
            "body": "Activity logging and notification utilities record document-related actions and send relevant events to users."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From assignment to document review.",
        "items": [
          {
            "title": "01 — Organize the work",
            "body": "Create client and staff records and associate work with an assignment."
          },
          {
            "title": "02 — Receive supporting files",
            "body": "Upload documents through the relevant Admin, Staff or Client workflow."
          },
          {
            "title": "03 — Validate ownership",
            "body": "Check the required fields and assignment relationships before persisting document records."
          },
          {
            "title": "04 — Review and associate",
            "body": "Administrators can update status and link a document to its relevant assignment."
          },
          {
            "title": "05 — Maintain records",
            "body": "Authorized users can replace or delete files while document actions produce activity and notification records."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Authorization beyond the UI.",
        "items": [
          {
            "title": "Role-aware routes",
            "body": "Separate routes support distinct upload and retrieval permissions instead of relying on frontend visibility alone."
          },
          {
            "title": "Relationship checks",
            "body": "Document operations validate client and assignment associations where required, reducing incorrect record linking."
          },
          {
            "title": "Backend contribution",
            "body": "Implemented 10 protected document endpoints: three upload routes, three retrieval routes, two administrative update routes, replacement and deletion."
          },
          {
            "title": "Traceable operations",
            "body": "Recording document activity and sending role-specific notifications makes workflow changes more visible."
          }
        ]
      }
    ],
    "scope": "This is an actively developed portfolio application. The public repository documents its current implementation; email notifications, invoicing and production deployment are listed as planned improvements rather than completed features."
  },
  {
    "slug": "spendwise",
    "title": "SpendWise",
    "category": "Full-Stack Internship Project",
    "timeline": "Jan – Jun 2026",
    "initials": "SW",
    "color": "#b6d77b",
    "visualText": "PLAN. TRACK. MANAGE.",
    "description": "A production-deployed full-stack shopping list and budget management application developed during my software engineering internship. I worked across React interfaces, Express REST APIs, MongoDB data models, authentication and deployment to deliver a practical workflow for planning purchases, organizing products and monitoring spending.",
    "problem": "Shopping plans, product details and spending limits are often tracked separately, making it difficult to maintain an accurate picture of intended purchases and actual expenses. SpendWise combines those workflows in a single application while also addressing the account management and data consistency requirements of a real deployed product.",
    "features": [
      "Shopping list creation and management.",
      "Product catalog, categories and units of measure management.",
      "Purchased and pending item tracking.",
      "Budget monitoring and shopping progress workflows.",
      "Reusable React interface components and responsive layouts.",
      "Node.js and Express REST APIs backed by MongoDB collections.",
      "JWT-based authentication and account registration.",
      "Email OTP verification, Google OAuth and password reset workflows.",
      "API integration and endpoint verification using Postman.",
      "Frontend and backend deployment through a GitHub Actions CI/CD workflow."
    ],
    "outcome": "Delivered a deployed full-stack internship application involving 5 functional modules, 20+ REST API endpoints, 10+ UI components and multiple authentication workflows. The work included 20+ Postman API checks and collaboration through code reviews, CI/CD and deployment.",
    "stack": [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT"
    ],
    "confidential": true,
    "detailStack": [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "Google OAuth",
      "OTP Verification",
      "REST APIs",
      "Postman",
      "GitHub Actions",
      "Vercel",
      "Render"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "A complete full-stack product.",
        "items": [
          {
            "title": "Frontend",
            "body": "React and Vite provide the interactive interfaces for account access, shopping lists, categories, products and spending workflows."
          },
          {
            "title": "Backend",
            "body": "Express REST modules handle authentication and the application's core resource operations."
          },
          {
            "title": "Persistence",
            "body": "MongoDB Atlas stores application records, with Mongoose supporting data modeling and database access."
          },
          {
            "title": "Authentication",
            "body": "Account workflows include JWT-based sessions, email verification, Google sign-in and password recovery."
          },
          {
            "title": "Deployment",
            "body": "Separate frontend and backend deployments are supported by version-controlled CI/CD workflows."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From shopping plan to spending overview.",
        "items": [
          {
            "title": "01 — Access the account",
            "body": "Register or sign in through the supported authentication flows."
          },
          {
            "title": "02 — Organize products",
            "body": "Manage products, categories and measurement units."
          },
          {
            "title": "03 — Build a shopping list",
            "body": "Create and maintain planned purchases within a budget-oriented workflow."
          },
          {
            "title": "04 — Track progress",
            "body": "Update purchased and pending items to keep the list current."
          },
          {
            "title": "05 — Monitor spending",
            "body": "Review shopping progress and budget information as purchases are recorded."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Building for real product delivery.",
        "items": [
          {
            "title": "Reusable interfaces",
            "body": "Developed more than 10 React components to support consistent, maintainable UI workflows."
          },
          {
            "title": "API design",
            "body": "Worked across more than 20 REST API endpoints and five functional modules, connecting frontend actions to structured backend operations."
          },
          {
            "title": "Authentication and verification",
            "body": "Integrated multiple account access and recovery workflows, and verified API behavior through Postman."
          },
          {
            "title": "Team engineering",
            "body": "Worked with senior developers through code reviews and deployment activities, gaining experience with professional delivery practices."
          }
        ]
      }
    ],
    "scope": "This project was delivered during a professional internship. Its repository, live application URL, company-specific data and actual product screenshots are not shared in this portfolio. The displayed artwork is conceptual."
  },
  {
    "slug": "heritage-image-restoration",
    "title": "Heritage Image Restoration",
    "category": "Generative AI & Computer Vision",
    "timeline": "Oct – Dec 2025",
    "initials": "HR",
    "color": "#cda67e",
    "visualText": "PRESERVE. RESTORE. REIMAGINE.",
    "description": "A training-free computer vision and generative AI project using Stable Diffusion 1.5 with Canny-conditioned ControlNet to enhance degraded historical photographs and architectural images. I combined edge preprocessing, pretrained diffusion models and an interactive Gradio comparison interface to explore restoration without training a new model or requiring paired clean targets.",
    "problem": "Historical images may have noise, fading, limited detail and damaged textures. Conventional enhancement can improve contrast but cannot necessarily recover missing visual details. Unconstrained generative models can introduce fictional imagery. The main engineering challenge was to improve perceptual quality while preserving the visible structure of heritage subjects.",
    "features": [
      "Dataset of 60 heritage images: 30 historical photographs and 30 architectural images.",
      "OpenCV-based Canny edge extraction for structural conditioning.",
      "Pretrained Stable Diffusion 1.5 as the restoration backbone.",
      "ControlNet Canny conditioning to guide edge-aligned generation.",
      "UniPC diffusion scheduler and prompt-conditioned inference.",
      "Training-free inference with frozen model weights.",
      "Gradio interface for photo restoration and building image enhancement.",
      "Side-by-side input and output comparisons for visual assessment."
    ],
    "outcome": "Evaluated the pipeline on 60 heritage images (30 photographs and 30 building images). Project observations describe improved sharpness, visibility and texture while retaining recognizable structural features. The Gradio interface makes raw-versus-restored comparison straightforward.",
    "stack": [
      "Python",
      "Stable Diffusion",
      "ControlNet",
      "Gradio",
      "OpenCV"
    ],
    "image": "restoration.png",
    "github": "https://github.com/ruhani11/Historical-Image-Restoration",
    "confidential": false,
    "detailStack": [
      "Python",
      "Stable Diffusion 1.5",
      "ControlNet Canny",
      "Hugging Face Diffusers",
      "Transformers",
      "PyTorch",
      "OpenCV",
      "Pillow",
      "UniPC Scheduler",
      "Gradio",
      "Google Colab"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "Combining vision and diffusion.",
        "items": [
          {
            "title": "Image preprocessing",
            "body": "Prepare source photographs and architectural images and extract their edge maps using OpenCV."
          },
          {
            "title": "Structural guidance",
            "body": "ControlNet takes the Canny edge map as conditioning information to constrain the generative process."
          },
          {
            "title": "Generative restoration",
            "body": "Pretrained diffusion weights and text prompts guide image synthesis without requiring additional training."
          },
          {
            "title": "User interface",
            "body": "Gradio allows users to submit images and compare the original with the generated restoration."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From degraded input to visual comparison.",
        "items": [
          {
            "title": "01 — Prepare the source",
            "body": "Organize heritage photographs and building images for inference."
          },
          {
            "title": "02 — Extract edges",
            "body": "Generate Canny structural maps from the source images."
          },
          {
            "title": "03 — Load pretrained models",
            "body": "Initialize Stable Diffusion, ControlNet and the diffusion scheduler."
          },
          {
            "title": "04 — Restore",
            "body": "Combine the prompt and edge map during diffusion inference."
          },
          {
            "title": "05 — Evaluate",
            "body": "Compare the original and generated images visually for sharpness, visibility, texture and structural alignment."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Preserving structure without retraining.",
        "items": [
          {
            "title": "Training-free design",
            "body": "Frozen pretrained weights avoid the need for a paired restoration dataset and extensive training."
          },
          {
            "title": "Edge-guided synthesis",
            "body": "Conditioning on visible contours helps mitigate structural changes compared with unconstrained generation."
          },
          {
            "title": "Evaluation approach",
            "body": "The project uses qualitative visual comparisons across 60 images rather than claiming objective recovery of unknown original details."
          },
          {
            "title": "Inference performance",
            "body": "The project README reports approximately 4–6 seconds per image on a Google Colab GPU; this is environment-dependent."
          }
        ]
      }
    ],
    "scope": "The output is a generative reconstruction, not a verified historical record. Evaluation was qualitative; edge conditioning reduces structural drift but cannot guarantee that generated details are historically accurate."
  },
  {
    "slug": "fintrack-ai",
    "title": "FinTrack AI",
    "category": "Generative AI & Finance",
    "timeline": "Jul – Aug 2025",
    "initials": "FT",
    "color": "#73c9a3",
    "visualText": "TRACK. ANALYZE. UNDERSTAND.",
    "description": "An AI-assisted personal finance dashboard that combines transaction recording, deterministic financial calculations, period-based reporting and LLM-assisted budgeting suggestions. I built separate Streamlit and Flask applications, SQLite persistence and OpenRouter integration, keeping numeric calculations in application code while using AI to express suggestions in clearer language.",
    "problem": "Expense tracking is useful only when raw transactions can be converted into meaningful summaries. An additional challenge arises when LLMs are asked to calculate financial figures: fluent responses may contain incorrect amounts or unwanted reasoning. The project separates financial computation from AI text generation and provides reports that users can inspect independently.",
    "features": [
      "Income and expense transaction recording with category, amount, date, month and year.",
      "Chronological transaction history and month/year selection.",
      "Monthly income, expenses and estimated savings calculations.",
      "Category-wise totals and month-wise summary tables.",
      "CSV exports for complete history, selected periods and monthly summaries.",
      "Flask REST API with input validation and SQLite database initialization.",
      "Backward-compatible database migration to populate transaction years.",
      "Rule-based budgeting calculations with OpenRouter-assisted rewriting.",
      "Backend AI response extraction, output filtering and deterministic fallback suggestions.",
      "Frontend detection of AI errors and separate backend connectivity checks.",
      "Separate frontend and backend deployments documented in the repository."
    ],
    "outcome": "Built an integrated dashboard with transaction persistence, monthly financial reporting, CSV exports and an AI-assisted budgeting workflow. The public repository documents a Streamlit frontend and Render-hosted Flask backend.",
    "stack": [
      "Python",
      "Flask",
      "Streamlit",
      "SQLite",
      "OpenRouter API"
    ],
    "image": "fintrack.png",
    "github": "https://github.com/ruhani11/Fintrack-ai",
    "confidential": false,
    "detailStack": [
      "Python",
      "Streamlit",
      "Pandas",
      "Requests",
      "Flask",
      "Flask-CORS",
      "SQLite",
      "OpenAI Python SDK",
      "OpenRouter API",
      "Gunicorn",
      "python-dotenv",
      "Render",
      "Streamlit Community Cloud"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "Deterministic calculations, assisted insights.",
        "items": [
          {
            "title": "Frontend",
            "body": "Streamlit provides transactions, period selectors, summary metrics and downloadable Pandas-generated CSV reports."
          },
          {
            "title": "REST API",
            "body": "Flask exposes endpoints for transaction creation, retrieval, monthly aggregation and AI budgeting tips, plus health endpoints."
          },
          {
            "title": "SQLite persistence",
            "body": "Parameterized SQL stores transaction records; initialization checks the schema and backfills missing year values for older records."
          },
          {
            "title": "Financial computation",
            "body": "Application logic calculates totals, estimated savings and category-wise spending before preparing a set of rule-based suggestions."
          },
          {
            "title": "AI integration",
            "body": "The OpenAI Python SDK connects to OpenRouter to rewrite those suggestions in concise language."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From transaction to actionable reporting.",
        "items": [
          {
            "title": "01 — Record",
            "body": "Enter an amount, category and date; the frontend derives month and year."
          },
          {
            "title": "02 — Store",
            "body": "Validate required fields and positive amounts before inserting the record into SQLite."
          },
          {
            "title": "03 — Analyze",
            "body": "Select a period and calculate income, expenses, estimated savings and category totals."
          },
          {
            "title": "04 — Generate insights",
            "body": "Send financial aggregates and draft rule-based tips to the configured AI model."
          },
          {
            "title": "05 — Review and export",
            "body": "Display cleaned tips or an appropriate fallback and download the relevant CSV report."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Keeping AI in a bounded role.",
        "items": [
          {
            "title": "Deterministic baseline",
            "body": "Monetary calculations and initial suggestions are generated in Python instead of delegating arithmetic to the LLM."
          },
          {
            "title": "Output quality controls",
            "body": "Backend parsing filters unwanted reasoning-style text and falls back to rule-based suggestions for unusable outputs."
          },
          {
            "title": "Frontend safeguards",
            "body": "AI error messages are detected before showing success; provider rate-limit and unavailability responses are handled explicitly."
          },
          {
            "title": "Deployment setup",
            "body": "The documented setup uses environment variables, Streamlit secrets and Gunicorn for separately deployed frontend and backend services."
          }
        ]
      }
    ],
    "scope": "FinTrack AI is a portfolio and learning demonstration, not a production financial advisory service. The documented version uses SQLite and has no multi-user authentication. AI output filtering is heuristic and does not guarantee numerical correctness. Use illustrative data in the public demo.",
    "demo": "https://fintrack-ai.streamlit.app/",
    "demoLabel": "Open Live Demo ↗"
  },
  {
    "slug": "ngo-resource-management",
    "title": "NGO Resource Management",
    "category": "Database Management System",
    "timeline": "Jun – Jul 2025",
    "initials": "NG",
    "color": "#dfa775",
    "visualText": "RESOURCES. PEOPLE. IMPACT.",
    "description": "A Python and MySQL resource management application for nonprofit organizations, integrating volunteer registration, donation tracking and inventory management into one Streamlit dashboard. The project emphasizes relational database design, SQL-based reporting and connecting resource intake to inventory changes.",
    "problem": "Nonprofits may maintain separate lists of volunteers, donors and available supplies, making it difficult to understand current resources and coordinate assistance. The challenge was to create structured records and accessible management workflows while keeping stock updates connected to donation entries.",
    "features": [
      "Volunteer registration with contact details, skills and availability.",
      "Searchable volunteer directory and availability filters.",
      "Donation entry with donor, resource type, quantity and date.",
      "Donation-linked inventory increases or creation of new stock records.",
      "Inventory management through the Streamlit dashboard.",
      "Dashboard metrics for volunteer counts, availability, donations and donated items.",
      "Recent donation views and resource distribution charts using Plotly.",
      "Six relational tables covering volunteers, donations, inventory, child profiles, events and participation.",
      "Unique email constraints, primary keys and participation foreign keys.",
      "SQL setup scripts, sample data and an AddDonation stored procedure."
    ],
    "outcome": "Designed a six-table MySQL schema and built an interactive Streamlit application for volunteer registration, donation intake, inventory updates and reporting. The project demonstrates SQL, database integration, resource management and data visualization.",
    "stack": [
      "Python",
      "MySQL",
      "Streamlit",
      "Pandas"
    ],
    "image": "ngo.png",
    "github": "https://github.com/ruhani11/NGO-Resources-Management-System",
    "confidential": false,
    "detailStack": [
      "Python",
      "MySQL",
      "MySQL Connector/Python",
      "SQL",
      "Streamlit",
      "Pandas",
      "Plotly",
      "MySQL Workbench"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "A database-first application.",
        "items": [
          {
            "title": "Schema design",
            "body": "Six tables represent core entities and additional organization records. Participation connects volunteer and event records through foreign keys."
          },
          {
            "title": "Database access",
            "body": "A Python MySQL connection module connects the Streamlit application to the relational database."
          },
          {
            "title": "Resource workflows",
            "body": "Donation entry inserts a donation and updates corresponding inventory within the same database operation before committing."
          },
          {
            "title": "Reporting",
            "body": "SQL aggregate queries and Pandas produce dashboard summaries; Plotly displays donation distributions."
          },
          {
            "title": "Database setup",
            "body": "Separate scripts define the database, tables, sample data and a donation stored procedure."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From resource intake to visibility.",
        "items": [
          {
            "title": "01 — Register volunteers",
            "body": "Collect names, contact details, skills and availability."
          },
          {
            "title": "02 — Record donations",
            "body": "Enter donor information, resource type and quantity."
          },
          {
            "title": "03 — Update stock",
            "body": "Increase the corresponding inventory quantity or create a new item record."
          },
          {
            "title": "04 — Inspect records",
            "body": "Use management views and filters to locate volunteers, donations and stock."
          },
          {
            "title": "05 — Review metrics",
            "body": "Inspect recent donations, volunteer availability and resource-type distributions through the dashboard."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Relational design in a practical workflow.",
        "items": [
          {
            "title": "Data separation",
            "body": "Dedicated tables avoid mixing unrelated volunteer, donation and stock attributes into a single record."
          },
          {
            "title": "Relationships and constraints",
            "body": "Primary keys, unique email values and foreign keys help establish identifiable and linked records."
          },
          {
            "title": "SQL aggregation",
            "body": "Database queries calculate counts, totals and grouped quantities instead of manually maintaining reporting figures."
          },
          {
            "title": "Shared update workflow",
            "body": "Donation and stock changes are executed before the commit, connecting intake to inventory management."
          }
        ]
      }
    ],
    "scope": "The implemented dashboard focuses on volunteers, donations and inventory. Child profiles, events and participation exist in the SQL schema; a complete UI for those modules is not claimed. Authentication and expanded export capabilities are listed as future enhancements."
  },
  {
    "slug": "news-summarizer",
    "title": "Hindi-English News Summarizer",
    "category": "Natural Language Processing",
    "timeline": "Apr – Jun 2025",
    "initials": "NS",
    "color": "#88caca",
    "visualText": "TRANSLATE. SUMMARIZE. CONNECT.",
    "description": "A cross-lingual NLP pipeline that collects Hindi news articles, translates them into English with a fine-tuned MarianMT model and produces concise English summaries using BART. I combined news scraping, neural machine translation, transformer-based summarization, evaluation and a Flask interface into a domain-specific workflow.",
    "problem": "Readers who do not understand Hindi may be unable to access regional news, while long articles make it difficult to identify their essential information quickly. The technical challenge is to translate domain-specific content into English before generating a concise summary, limiting information loss across two consecutive model stages.",
    "features": [
      "Scraping Hindi news headlines and article content using BeautifulSoup.",
      "Preparing Hindi-English text data and reference translations for experimentation.",
      "Baseline translation using pretrained Helsinki-NLP MarianMT.",
      "Domain-specific fine-tuning of the MarianMT Hindi-to-English model.",
      "BLEU evaluation of baseline and fine-tuned translation outputs.",
      "English abstractive summarization using Facebook BART.",
      "ROUGE-based summarization evaluation as part of the project methodology.",
      "Flask web interface for interacting with the translation and summarization pipeline.",
      "Jupyter notebook experiments documenting model training and evaluation."
    ],
    "outcome": "Implemented a Hindi-to-English translation and summarization pipeline. The recorded notebook experiment improved translation BLEU from 12.01 to 26.07 (approximately 117% relative improvement), demonstrating the measured benefit of fine-tuning in the evaluated experiment.",
    "stack": [
      "Python",
      "MarianMT",
      "BART",
      "Flask",
      "Hugging Face"
    ],
    "image": "news.png",
    "github": "https://github.com/ruhani11/Hindi-English-News-Translator-Summarizer",
    "confidential": false,
    "detailStack": [
      "Python",
      "Hugging Face Transformers",
      "Hugging Face Datasets",
      "MarianMT",
      "Facebook BART",
      "BeautifulSoup",
      "Pandas",
      "Flask",
      "Jupyter Notebooks",
      "BLEU",
      "ROUGE"
    ],
    "sections": [
      {
        "label": "03.1 / SYSTEM ARCHITECTURE",
        "heading": "Two transformer stages, one workflow.",
        "items": [
          {
            "title": "Content acquisition",
            "body": "Web scraping collects Hindi headlines and article content for the NLP pipeline."
          },
          {
            "title": "Translation model",
            "body": "MarianMT translates Hindi source text into English, with fine-tuning to adapt the pretrained translation model to the news domain."
          },
          {
            "title": "Summarization model",
            "body": "BART receives translated English text and generates a shorter abstractive summary."
          },
          {
            "title": "Evaluation",
            "body": "BLEU compares translation outputs against references; ROUGE is included in the summarization evaluation methodology."
          },
          {
            "title": "Interface",
            "body": "Flask provides a web interaction layer for the language processing workflow."
          }
        ]
      },
      {
        "label": "03.2 / END-TO-END WORKFLOW",
        "heading": "From regional news to English summaries.",
        "items": [
          {
            "title": "01 — Collect",
            "body": "Extract Hindi news text and prepare inputs."
          },
          {
            "title": "02 — Establish a baseline",
            "body": "Generate translations using the pretrained MarianMT model and calculate reference-based BLEU."
          },
          {
            "title": "03 — Fine-tune",
            "body": "Adapt the translation model using Hindi-English examples and evaluate the resulting predictions."
          },
          {
            "title": "04 — Summarize",
            "body": "Feed English translations to BART to produce condensed English summaries."
          },
          {
            "title": "05 — Present",
            "body": "Expose the translation and summarization workflow through the Flask interface."
          }
        ]
      },
      {
        "label": "03.3 / ENGINEERING DECISIONS",
        "heading": "Measuring model adaptation.",
        "items": [
          {
            "title": "Domain adaptation",
            "body": "Compare the pretrained model with the fine-tuned version rather than assuming fine-tuning improves output quality."
          },
          {
            "title": "Measured translation result",
            "body": "The notebook records BLEU increasing from 12.01 to 26.07, an absolute gain of approximately 14.06 points and a relative gain of approximately 117%."
          },
          {
            "title": "Modular pipeline",
            "body": "Independent translation and summarization stages make the models easier to inspect and evaluate separately."
          },
          {
            "title": "Limitations",
            "body": "Translation errors may propagate into the summary. Automatic overlap metrics do not independently verify factual accuracy."
          }
        ]
      }
    ],
    "scope": "The BLEU figures are from the recorded notebook experiment, not a new independent benchmark or a guarantee of generalization to unseen news. Summarization quality is a separate evaluation task."
  }
];

/* =========================
   PROJECT COVER COMPONENT
========================= */

function ProjectCover({ project, variant = "cover" }) {
  const cover =
    variant === "lens"
      ? getLensImage(project.slug) || getCover(project.slug)
      : getCover(project.slug);

  if (cover) {
    return (
      <img
        className="project-cover-image"
        src={cover}
        alt={`${project.title} conceptual cover`}
        draggable={false}
      />
    );
  }

  return (
    <div
      className="project-cover-art"
      style={{
        "--cover-accent": project.color,
      }}
    >
      <div className="cover-grid" />

      <div className="cover-orbit orbit-one" />
      <div className="cover-orbit orbit-two" />
      <div className="cover-orbit orbit-three" />

      <span className="cover-brand">
        RUHANI BHATIA / SELECTED WORK
      </span>

      <span className="cover-initials">
        {project.initials}
      </span>

      <div className="cover-information">
        <h3>{project.title}</h3>
        <p>{project.visualText}</p>
      </div>
    </div>
  );
}

/* =========================
   MAIN PROJECTS SECTION
========================= */

export default function Projects() {
  const [lens, setLens] = useState(null);

  /* Return to Projects once, but start at the Hero on a refresh. */
  useEffect(() => {
    const initialHash = window.location.hash;
    const navigation = performance.getEntriesByType("navigation")[0];
    const isReload = navigation?.type === "reload";

    const showProjects = !isReload && initialHash === "#projects";
    const showHero = isReload && (!initialHash || initialHash === "#projects");

    if (!showProjects && !showHero) return;

    // Prevent native scroll restoration from overriding the refresh behavior.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let firstFrame = 0;
    let secondFrame = 0;
    let cancelled = false;
    let consumedHash = false;

    const applyScroll = () => {
      if (cancelled) return;

      const currentHash = window.location.hash;
      if (currentHash !== initialHash && !(consumedHash && !currentHash)) {
        return;
      }

      if (showProjects) {
        const section = document.getElementById("projects");
        if (!section) return;
        section.scrollIntoView({ behavior: "instant", block: "start" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }

      // Consume the anchor without reloading or adding another history entry.
      if (window.location.hash === "#projects") {
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname + window.location.search
        );
        consumedHash = true;
      }
    };

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(applyScroll);
    });

    // Re-align after initial asset and font loading, without interrupting
    // visitors who have already started scrolling or interacting.
    if (document.readyState !== "complete") {
      window.addEventListener("load", applyScroll, { once: true });
    }
    document.fonts?.ready.then(applyScroll);

    const cancel = () => { cancelled = true; };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    events.forEach((event) =>
      window.addEventListener(event, cancel, { passive: true })
    );

    return () => {
      cancelled = true;
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      window.removeEventListener("load", applyScroll);
      events.forEach((event) => window.removeEventListener(event, cancel));
    };
  }, []);

  /* Preload the small lens images shortly before the Projects section. */
  useEffect(() => {
    if (
      window.innerWidth <= 750 ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) return;

    const section = document.getElementById("projects");
    if (!section) return;

    const preloaded = [];

    const preload = () => {
      projects.forEach((project) => {
        const src = getLensImage(project.slug) || getCover(project.slug);
        if (!src) return;
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        preloaded.push(img);
        img.decode?.().catch(() => {});
      });
    };

    if (!("IntersectionObserver" in window)) {
      preload();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preload();
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* Cursor-following preview */

  const moveLens = (event, project) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches ||
      window.innerWidth <= 750
    ) {
      return;
    }

    const size = Math.min(
      360,
      window.innerWidth - 24,
      window.innerHeight - 24
    );

    const gap = 22;

    let x = event.clientX + gap;

    if (x + size > window.innerWidth - 12) {
      x = event.clientX - size - gap;
    }

    x = Math.max(
      12,
      Math.min(x, window.innerWidth - size - 12)
    );

    const y = Math.max(
      12,
      Math.min(
        event.clientY - size / 2,
        window.innerHeight - size - 12
      )
    );

    setLens({
      project,
      x,
      y,
      size,
      visible: true,
    });
  };

  const hideLens = () => {
    setLens((previous) =>
      previous
        ? { ...previous, visible: false }
        : null
    );
  };

  useEffect(() => {
    const hide = () => {
      setLens((previous) =>
        previous
          ? { ...previous, visible: false }
          : null
      );
    };

    window.addEventListener("scroll", hide, {
      passive: true,
    });

    window.addEventListener("resize", hide);
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <section id="projects">
      <div className="projects-container">

        {/* Section heading */}

        <header className="projects-header">

          <div className="projects-eyebrow">
            <span />
            04 / SELECTED WORK
          </div>

          <h2>
            BUILT TO{" "}
            <span className="projects-outline">
              SOLVE.
            </span>
          </h2>

          <p className="projects-subtitle">
            A collection of software products,
            intelligent systems, and engineering
            experiments.
          </p>

        </header>

        {/* Interaction instructions */}

        <div className="projects-instruction">

          <div className="instruction-content">

            <span className="instruction-dot" />

            <p className="desktop-instruction">
              Hover to preview. Select a project to
              explore its full story.
            </p>

            <p className="mobile-instruction">
              Select a project to explore its full story.
            </p>

          </div>

          <span className="projects-count">
            (0{projects.length} PROJECTS)
          </span>

        </div>

        {/* Horizontal project list */}

        <div className="projects-table">

          <div className="projects-table-heading">
            <span>NO.</span>
            <span>PROJECT NAME</span>
            <span>TIMELINE</span>
            <span>TECHNOLOGIES</span>
            <span />
          </div>

          {projects.map((project, index) => (
            <a
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="project-row"
              onPointerEnter={(event) =>
                moveLens(event, project)
              }
              onPointerMove={(event) =>
                moveLens(event, project)
              }
              onPointerLeave={hideLens}
              onPointerCancel={hideLens}
            >

              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="project-name">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>

              <div className="project-timeline">
                {project.timeline}
              </div>

              <div className="project-technologies">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-arrow">
                ↗
              </div>

            </a>
          ))}

        </div>

        {/* Section footer */}

        <div className="projects-bottom">

          <span>
            FROM IDEAS TO IMPLEMENTATION.
          </span>

          <a
            href="https://github.com/ruhani11"
            target="_blank"
            rel="noopener noreferrer"
          >
            EXPLORE MY GITHUB ↗
          </a>

        </div>

      </div>

      {/* Cursor-following circular lens */}

      {lens &&
        createPortal(
          <div
            className={`project-lens ${
              lens.visible ? "lens-visible" : ""
            }`}
            style={{
              left: lens.x,
              top: lens.y,
              width: lens.size,
              height: lens.size,
            }}
            aria-hidden="true"
          >

            <div className="lens-inner">

              <ProjectCover
                key={lens.project.slug}
                project={lens.project}
                variant="lens"
              />

            </div>

          </div>,
          document.body
        )}

    </section>
  );
}

/* =========================
   INDIVIDUAL PROJECT PAGE
========================= */

export function ProjectDetail({ slug }) {
  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <section className="project-detail">
        <h1>Project not found.</h1>

        <a href="/#projects" className="project-back">
          ← BACK TO PROJECTS
        </a>
      </section>
    );
  }

  const screenshot = project.confidential
    ? null
    : getScreenshot(project.image);

  return (
    <section className="project-detail">
      <div className="project-detail-container">

        {/* Navigation */}

        <nav className="project-detail-nav">

          <a href="/#projects" className="project-back">
            ← BACK TO PROJECTS
          </a>

          <a href="/" className="project-owner">
            RUHANI BHATIA
          </a>

        </nav>

        {/* Project introduction */}

        <header className="project-detail-header">

          <div className="project-detail-category">
            <span />
            {project.category}
          </div>

          <h1>{project.title}</h1>

          <div className="project-detail-meta">

            <div>
              <span>TIMELINE</span>
              <p>{project.timeline}</p>
            </div>

            <div>
              <span>DISCIPLINE</span>
              <p>{project.category}</p>
            </div>

            <div>
              <span>AVAILABILITY</span>

              <p>
                {project.confidential
                  ? "Confidential Project"
                  : "Public Repository"}
              </p>
            </div>

          </div>

          <p className="project-detail-description">
            {project.description}
          </p>

          {/* Public project links only */}

          {!project.confidential && (
            <div className="project-detail-actions">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Repository ↗
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.demoLabel || "Watch Demo ↗"}
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Website ↗
                </a>
              )}

            </div>
          )}

          {/* Confidential project notice */}

          {project.confidential && (
            <div className="confidential-notice">

              <span className="confidential-icon">
                ◈
              </span>

              <div>
                <h3>Confidential Professional Project</h3>

                <p>
                  Source code, deployment links,
                  proprietary implementation details,
                  and internal screenshots are
                  intentionally withheld to respect
                  professional confidentiality.
                </p>
              </div>

            </div>
          )}

        </header>

        {/* Conceptual project cover */}

        <div className="project-detail-cover">
          <ProjectCover project={project} />
        </div>

        {/* Problem statement */}

        <div className="project-case-section">

          <p className="detail-eyebrow">
            01 / THE PROBLEM
          </p>

          <h2>What I wanted to solve.</h2>

          <p className="case-description">
            {project.problem}
          </p>

        </div>

        {/* Implementation and technical stack */}

        <div className="project-detail-information">

          <div className="project-detail-features">

            <p className="detail-eyebrow">
              02 / IMPLEMENTATION
            </p>

            <h2>Key Features.</h2>

            <ul>
              {project.features.map((feature) => (
                <li key={feature}>
                  <span>↗</span>
                  {feature}
                </li>
              ))}
            </ul>

          </div>

          <div className="project-detail-stack">

            <p className="detail-eyebrow">
              03 / ENGINEERING
            </p>

            <h2>Technical Stack.</h2>

            <div className="detail-tech-tags">

              {(project.detailStack || project.stack).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}

            </div>

          </div>

        </div>

        {/* Additional case-study sections — project-specific */}

        {project.sections?.map((section) => (
          <div
            className="project-case-section project-detail-features"
            key={section.label}
          >
            <p className="detail-eyebrow">{section.label}</p>
            <h2>{section.heading}</h2>

            <ul>
              {section.items.map((item) => (
                <li key={item.title}>
                  <span aria-hidden="true">↗</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p className="case-description">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Project outcome */}

        <div className="project-case-section">

          <p className="detail-eyebrow">
            04 / OUTCOME
          </p>

          <h2>From idea to implementation.</h2>

          <p className="case-description">
            {project.outcome}
          </p>

        </div>

        {project.scope && (
          <div className="project-case-section">
            <p className="detail-eyebrow">04.1 / CURRENT SCOPE</p>
            <h2>Supported workflows.</h2>
            <p className="case-description">{project.scope}</p>
          </div>
        )}

        {/* Actual screenshots for public projects */}

        {!project.confidential && screenshot && (
          <div className="project-screenshot-section">

            <p className="detail-eyebrow">
              05 / PRODUCT PREVIEW
            </p>

            <h2>Inside the Project.</h2>

            <div className="project-screenshot">

              <img
                src={screenshot}
                alt={`${project.title} screenshot`}
                loading="lazy"
              />

            </div>

          </div>
        )}

        {/* Return to main portfolio */}

        <a href="/#projects" className="project-return">
          ← BACK TO PROJECTS
        </a>

      </div>
    </section>
  );
}