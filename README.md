# Smart Credit Underwriting Platform

The **Smart Credit Underwriting Platform** is a full-stack credit decisioning application designed to streamline loan evaluation for Non-Banking Financial Companies (NBFCs). It features a configurable Business Rule Engine (BRE), ML-based credit risk assessment, loan simulation, and multi-level exception approval workflows.

Built with a React and TypeScript frontend, a Node.js and Express backend, and MongoDB for data persistence, the platform enables structured credit evaluation, configurable lending policies, secure application management, and explainable loan decisions.

## ✨ Features

- **Configurable Business Rule Engine:** Dynamically evaluates credit applications using configurable rules, conditions, thresholds, actions, and reason codes without modifying core decision-making logic.
- **ML-Based Credit Risk Assessment:** Integrates a Python-based machine learning service for credit risk evaluation and risk classification.
- **Loan Eligibility & Simulation:** Evaluates applicant financial information and calculates loan eligibility, EMI, and applicable pricing.
- **Multi-Level Exception Approval:** Implements L1 Manager and L2 Credit Head approval workflows for applications requiring manual review.
- **Secure Authentication:** Implements JWT-based authentication, password hashing, and Role-Based Access Control (RBAC).
- **Applicant Data Management:** Handles applicant information, financial details, credit indicators, and application records.
- **PDF Document Processing:** Integrates a FastAPI-based extraction service using pdfplumber for processing financial documents.
- **Audit Trail:** Maintains SHA-256 hash-chained audit records to provide tamper-evident tracking of application decisions and changes.
- **Data Privacy:** Implements masking of sensitive applicant information in application responses and logs.
- **Rule Management:** Allows authorized administrators to manage and update underwriting rules through the application.

---

## 🛠️ Tech Stack

### **Frontend**

- **Framework:** React with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **API Client:** Axios
- **State Management:** TanStack React Query

### **Backend**

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** JavaScript
- **Database Integration:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcryptjs
- **API Protection:** Express Rate Limit

### **Database**

- **Database:** MongoDB
- **ODM:** Mongoose

### **Machine Learning & Document Processing**

- **Language:** Python
- **Framework:** FastAPI
- **Machine Learning:** Scikit-learn
- **Model Storage:** Joblib
- **PDF Processing:** pdfplumber
- **API Server:** Uvicorn

---

## 🏗️ System Architecture

The application follows a modular architecture with separate frontend, backend, and Python-based extraction and ML services.

```text
              React + TypeScript
                    Frontend
                       |
                       | REST APIs
                       |
                       v
               Node.js + Express
                 Backend API
                       |
          +------------+------------+
          |            |            |
          v            v            v
      MongoDB      Rule Engine   Authentication
          |            |
          |            v
          |       Risk Evaluation
          |            |
          |       Decision Engine
          |            |
          |     +------+------+
          |     |      |      |
          |   Approve Reject Exception
          |                   |
          |              L1 / L2 Review
          |
          v
       Audit Trail

          Python FastAPI Service
                  |
          +-------+-------+
          |               |
          v               v
      PDF Extraction  ML Risk Model
```

---

## 📂 Project Structure

The repository is organized into three main components:

```text
Smart-Credit-Underwriting-Platform/
│
├── backend/                         # Node.js + Express backend
│   ├── src/
│   │   ├── config/                  # Database and environment configuration
│   │   ├── controllers/              # Application controllers
│   │   ├── middleware/               # Authentication and rate limiting
│   │   ├── models/                   # MongoDB models
│   │   ├── routes/                   # REST API routes
│   │   ├── scripts/                  # Seed and testing scripts
│   │   ├── services/                 # Business logic and services
│   │   └── utils/                    # Utility functions
│   │
│   ├── server.js                     # Backend entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/                         # React + TypeScript frontend
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   ├── pages/                    # Application pages
│   │   ├── assets/                   # Static assets
│   │   └── App.tsx                   # Main application component
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── extractor-service/                # Python extraction and ML service
│   ├── ml/
│   │   ├── model.joblib
│   │   ├── model_meta.json
│   │   ├── risk_model.py
│   │   └── train_model.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── PROBLEM_STATEMENT.md
└── .gitignore
```
---

## 🔄 Credit Decision Workflow

1. Loan application submission.
2. Applicant data validation and normalization.
3. Financial metric calculation.
4. Configurable business rule evaluation.
5. ML-based credit risk assessment.
6. Decision generation.
7. Loan eligibility and pricing calculation.
8. Exception approval when required.
9. Audit trail generation.

### Decision Outcomes

- **APPROVED:** Application satisfies the configured approval conditions.
- **HARD_REJECT:** Application triggers a mandatory rejection rule.
- **EXCEPTION_L1:** Application requires first-level approval.
- **EXCEPTION_L2:** Application requires second-level approval.
- **INSUFFICIENT_DATA:** Application does not contain sufficient information for evaluation.

---

## 🔮 Future Enhancements

- Integration with external credit bureau APIs.
- Advanced financial document extraction.
- Enhanced credit risk prediction models.
- Advanced underwriting analytics and reporting.
- Additional automated testing and monitoring.
- Improved deployment and scalability.

---


This project uses a synthetic credit policy for demonstration and educational purposes. It is not an actual NBFC underwriting system and should not be used as the sole basis for real-world lending decisions.
