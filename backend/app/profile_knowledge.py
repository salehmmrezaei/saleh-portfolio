
PROFILE_KNOWLEDGE = {
    "overview": {
        "name": "Saleh Rezaei",
        "title": "AI / ML Engineer",
        "summary": (
            "AI/ML engineer based in Italy with an M.Sc. in Artificial Intelligence "
            "from the University of Bologna and a background in software engineering. "
            "Professional work includes retrieval-augmented generation, LLM-based "
            "document processing, AI agent workflows, Python backend services, "
            "and applied machine learning. Personal projects include MediFlow AI, "
            "an AWS serverless healthcare workflow prototype with doctor review, "
            "and AI Rental Agent (Casa), a full-stack rental platform with "
            "role-scoped assistants and transactional rental workflows. Both have "
            "public demos with fictional data and simulated AI responses. "
            "FinAgent AI is a separate ongoing independent project exploring financial "
            "application processing, currently in requirements analysis, system design "
            "and pre-implementation planning; its proposed technologies are not "
            "completed integrations and it has no live demo."
        ),
    },
    "experience": [
        {
            "company": "CNR (ISMN) — Consiglio Nazionale delle Ricerche",
            "role": "AI Engineer",
            "start": "2025-11",
            "end": "2026-08",
            "location": "Bologna, Italy",
            "summary": (
                "Designed and deployed LLM-powered pipelines to extract structured "
                "information from scientific and technical documents. Built agentic "
                "workflows for document processing, prompt orchestration, structured "
                "outputs, validation, and downstream automation."
            ),
            "skills": [
                "Python",
                "LLMs",
                "LangChain",
                "AI agents",
                "Document information extraction",
                "Structured outputs",
                "Workflow automation",
            ],
        },
        {
            "company": "Zutre",
            "role": "R&D AI Engineer",
            "start": "2025-12",
            "end": "2026-06",
            "location": "Not publicly verified",
            "summary": (
                "Built RAG pipelines spanning ingestion, text chunking, embeddings, "
                "vector indexing, semantic retrieval, context assembly, and LLM "
                "generation. Compared LLMs, embedding models, vector databases, "
                "and retrieval approaches to guide component selection."
            ),
            "skills": [
                "Python",
                "RAG",
                "LLMs",
                "Embeddings",
                "Vector databases",
                "Semantic retrieval",
                "Model and retrieval evaluation",
            ],
        },
        {
            "company": "Denxa",
            "role": "Software Engineer",
            "start": "2022-12",
            "end": "2023-05",
            "location": "Not publicly verified",
            "summary": (
                "Developed Python backend services and REST APIs for data-intensive "
                "applications, integrating data-processing and machine-learning "
                "components. Used Docker and implemented testing, validation, "
                "logging, and error handling."
            ),
            "skills": [
                "Python",
                "REST APIs",
                "Backend development",
                "Docker",
                "Data processing",
                "Testing",
                "Validation and logging",
            ],
        },
        {
            "company": "Sulfate Shargh Co.",
            "role": "Software Engineer Intern",
            "start": "2022-01",
            "end": "2022-12",
            "location": "Not publicly verified",
            "summary": (
                "Supported machine-learning experiments for workflow optimization "
                "through data preprocessing, model evaluation, comparison of "
                "results, and experiment documentation."
            ),
            "skills": [
                "Python",
                "Machine learning",
                "Data preprocessing",
                "Model evaluation",
                "Experiment documentation",
            ],
        },
    ],
    "education": [
        {
            "institution": "University of Bologna",
            "degree": "M.Sc. Artificial Intelligence",
            "start": "2024-09",
            "end": "2026-07",
            "country": "Italy",
        },
        {
            "institution": "University of Zanjan",
            "degree": "B.Sc. Computer Engineering",
            "start": "2017-09",
            "end": "2022-05",
            "country": "Iran",
        },
    ],
    "skills": {
        "llm_and_generative_ai": [
            "LLM application development",
            "Retrieval-Augmented Generation (RAG)",
            "Embedding-based and hybrid retrieval",
            "Vector databases and pgvector",
            "PostgreSQL full-text and pgvector hybrid retrieval with reciprocal rank fusion (RepoPilot AI)",
            "LangChain",
            "AI agent workflows",
            "OpenAI Agents SDK and role-specific tool calling (AI Rental Agent / Casa)",
            "OpenAI Responses API and schema-validated structured outputs",
            "Evidence-linked answers and explicit missing-information handling (MediFlow AI)",
            "Human-reviewed AI drafts and explicitly confirmed agent actions",
            "Prompt orchestration and structured extraction",
            "LLM and retrieval evaluation",
            "Faster-Whisper transcription and local LLM inference with Ollama (Voice Notes AI)",
        ],
        "backend_and_production": [
            "Python",
            "FastAPI",
            "Pydantic schema validation and structured outputs",
            "REST APIs",
            "PostgreSQL",
            "Redis",
            "Celery",
            "Docker",
            "Background job processing",
            "Automated testing",
            "API input validation",
            "SQLAlchemy and Alembic",
            "Role-based authorization and ownership checks",
            "Idempotent API requests and optimistic concurrency",
            "Transactional PostgreSQL booking rules and retry handling (Casa)",
            "JWT authentication and Argon2id password hashing",
        ],
        "cloud_and_serverless": [
            "AWS serverless application engineering (MediFlow AI prototype)",
            "AWS Lambda, API Gateway and Mangum",
            "AWS Step Functions orchestration and background job recovery",
            "DynamoDB conditional writes and durable workflow state",
            "Amazon Cognito authorization code flow with PKCE",
            "AWS SAM and CloudFormation infrastructure as code",
            "AWS Secrets Manager, CloudWatch and EventBridge scheduled recovery (MediFlow AI)",
            "Vercel React/FastAPI deployment (Casa public demo)",
            "Neon PostgreSQL pooling and SQLAlchemy NullPool",
            "Shared serverless visitor/chat state and PostgreSQL rate limits",
            "Least-privilege runtime database access",
        ],
        "machine_learning_and_data": [
            "PyTorch",
            "Hugging Face Transformers",
            "scikit-learn",
            "XGBoost and LightGBM (time-series forecasting)",
            "Apache Spark, PySpark and Spark MLlib (news popularity prediction)",
            "Gymnasium (reinforcement learning experiments)",
            "Pandas",
            "NumPy",
            "SQL",
            "Data preprocessing and ETL",
            "Model training and evaluation",
            "Natural Language Processing",
            "Time-series forecasting",
            "Reinforcement learning",
        ],
        "full_stack_and_workflow": [
            "React",
            "TypeScript",
            "Git",
            "GitHub Actions CI",
            "Frontend/backend integration",
            "Docker Compose",
            "Vite and React Router",
            "Tailwind CSS (Casa)",
            "Zod validation and server-sent events (RepoPilot AI)",
            "MediaRecorder API (Voice Notes AI)",
            "React patient-context isolation and request cancellation (MediFlow AI)",
            "pytest, Vitest, React Testing Library and Playwright",
            "Ruff and mypy (RepoPilot AI)",
            "Deterministic public demos separated from live AI workflows",
        ],
        "algorithms_and_problem_solving": [
            "Algorithmic problem solving",
            "Combinatorial optimization with CP, SAT, and MIP",
            "Graph analysis with NetworkX",
            "Search and retrieval ranking algorithms",
        ],
    },
    "professional_interests": [
        {
            "topic": "Artificial Intelligence and AI Engineering",
            "confidence": "explicit",
            "basis": "Directly stated interest in AI-related positions across Europe.",
        },
        {
            "topic": "Machine Learning and applied ML engineering",
            "confidence": "explicit",
            "basis": "Directly stated interest in machine learning.",
        },
        {
            "topic": "LLMs and Generative AI",
            "confidence": "explicit",
            "basis": "Directly stated interest in LLMs and related AI engineering.",
        },
        {
            "topic": "Retrieval-Augmented Generation (RAG)",
            "confidence": "explicit",
            "basis": "Directly stated interest in RAG systems.",
        },
        {
            "topic": "AI Agents",
            "confidence": "explicit",
            "basis": "Directly stated interest in AI agents.",
        },
        {
            "topic": "Natural Language Processing (NLP)",
            "confidence": "explicit",
            "basis": "Directly stated interest in NLP.",
        },
        {
            "topic": "Production AI and backend engineering",
            "confidence": "strongly_inferred",
            "basis": (
                "CNR and Denxa work, plus RepoPilot AI, Voice Notes AI, "
                "MediFlow AI and AI Rental Agent (Casa), "
                "demonstrate sustained work on AI services and backend systems."
            ),
        },
    ],
    "availability": {
        "status": "Available to start immediately",
        "target_roles": [
            "AI Engineer",
            "Machine Learning Engineer",
            "LLM / Generative AI Engineer",
            "RAG Engineer",
            "AI Agent Engineer",
            "NLP Engineer",
            "Applied AI / ML Engineer",
            "Backend Engineer working on AI systems",
        ],
        "target_field": "Artificial Intelligence",
        "geographic_scope": "Europe",
        "notes": (
            "Open to AI-related positions across Europe. These example role titles "
            "are not an exhaustive or restrictive list; the target field is "
            "broadly AI rather than a single job title."
        ),
    },
    "work_authorization": {
        "italy": {
            "status": "Has valid work authorization",
        },
        "netherlands": {
            "status": "Expects to be able to obtain work authorization",
            "estimated_timeline": "Approximately 3 months",
        },
        "other_european_countries": {
            "status": "Not specified",
        },
    },
    "personal_interests": [
        {
            "topic": "Algorithms",
            "description": "Enjoys working on algorithms and algorithmic problem solving.",
        },
        {
            "topic": "Problem solving",
            "description": "Enjoys solving technical and analytical problems.",
        },
    ],
    "public_links": {
        "portfolio": "https://salehmmrezaei.com",
        "github": "https://github.com/salehmmrezaei",
        "linkedin": "https://www.linkedin.com/in/salehmmrezaei/",
        "email": "salehmmrezaei@gmail.com",
        "contact_page": "https://salehmmrezaei.com/#contact",
    },
}
