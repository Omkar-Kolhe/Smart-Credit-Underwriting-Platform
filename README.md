# MediKiosk – Multilingual Voice & AI-Assisted Clinical Intake Suite

**MediKiosk** is a multilingual, voice-assisted healthcare kiosk and Electronic Medical Records (EMR) platform designed to streamline patient registration, clinical history collection, and doctor workflows in hospital OPDs.

The platform provides an interactive patient kiosk that enables individuals to complete structured medical intake in their preferred language before consultation. It also offers a doctor dashboard for reviewing patient information, managing OPD queues, and accessing AI-assisted clinical summaries.

Built using React, TypeScript, and Tailwind CSS on the frontend, with a Python FastAPI backend, the application integrates multilingual voice services, document OCR, AI-assisted clinical processing, and healthcare interoperability adapters.

## ✨ Features

### **Patient Kiosk**

- **Multilingual Voice Intake:** Supports voice-assisted patient interactions in Hindi, Marathi, and English using Web Speech API and configurable Bhashini integration.
- **SOCRATES Symptom Assessment:** Collects structured medical history, including symptom location, onset, character, radiation, associated symptoms, timing, aggravating factors, and severity.
- **AYUSH Self-Assessment:** Captures Agni, Koshtha, and Prakriti information for structured traditional health assessments.
- **Voice Interaction:** Provides speech recognition, text-to-speech, and interactive voice feedback.
- **Prescription OCR:** Supports camera-based document scanning and file uploads for prescription digitization.
- **Digital OPD Token Generation:** Generates patient queue tokens with triage priority indicators.
- **Interactive Patient Interface:** Provides a touch-friendly interface for guided patient registration and information collection.

### **Doctor EMR Dashboard**

- **Live OPD Queue Dashboard:** Displays patient queues, token information, and priority alerts.
- **Clinical Information Review:** Presents structured patient history and symptom information collected through the kiosk.
- **AI-Assisted Clinical Drafts:** Generates structured clinical summaries with source traceability.
- **Emergency Escalation:** Highlights potential red-flag symptoms for further clinical assessment.
- **AYUSH Assessment Matrix:** Displays Ashtavidha Pariksha, Agni, and Prakriti information.
- **Herb-Drug Safety Engine:** Identifies potential interactions between traditional formulations and prescribed medications.
- **Diagnostic Coding:** Supports ICD-11 and NAMASTE terminology mapping.
- **Doctor Workflow Management:** Provides tools for patient review, clinical documentation, and OPD queue management.

### **AI & Healthcare Integrations**

- **Gemini Integration:** Modular LLM adapter for AI-assisted clinical information processing.
- **Bhashini Integration:** Adapter-based multilingual language service integration.
- **OCR Integration:** Supports configurable vision-based OCR and mock processing adapters.
- **ABDM Integration:** Includes an ABDM sandbox adapter architecture for healthcare interoperability.
- **Clinical Rules Engine:** Implements structured clinical rules and red-flag assessment workflows.
- **Audit Support:** Provides audit-related functionality for application operations.

---

## 🛠️ Tech Stack

### **Frontend**

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Icons:** Lucide React

### **Backend**

- **Language:** Python 3.10+
- **Framework:** FastAPI
- **API Server:** Uvicorn
- **Validation:** Pydantic
- **Authentication:** JWT and Passlib

### **Database & Storage**

- **ORM:** SQLAlchemy
- **Development Database:** SQLite
- **Production Database:** PostgreSQL
- **Database Migration:** Alembic
- **Caching:** Redis

### **AI & Integrations**

- **LLM:** Google Gemini Adapter
- **Multilingual Services:** Bhashini Adapter
- **Speech Recognition:** Web Speech API
- **Speech Synthesis:** Web Speech API
- **OCR:** Vision OCR Adapter
- **Healthcare Interoperability:** ABDM Sandbox Adapter

### **Deployment**

- Docker
- Docker Compose

---

## 🏗️ System Architecture

MediKiosk follows a modular frontend-backend architecture with independent integration adapters for AI, language processing, OCR, and healthcare interoperability.

```text
                PATIENT KIOSK
                      |
                      v
              React + TypeScript
                  Frontend
                      |
                  REST APIs
                      |
                      v
                FastAPI Backend
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Patient     Documents   Authentication
       Intake        OCR
          |           |           |
          +-----------+-----------+
                      |
               Clinical Rules
                   Engine
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
        Gemini    Bhashini     ABDM
        Adapter    Adapter    Adapter
                      |
                      v
               Database Layer
                      |
                      v
               DOCTOR EMR
                      |
               Doctor Dashboard
                      |
              Patient Queue
              Clinical Review
```

---

## 📂 Project Structure

The repository is organized into two main components:

```text
MediKiosk/
│
├── client/                          # React + TypeScript frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PatientKioskApp.tsx  # Patient kiosk interface
│   │   │   └── DoctorDashboardApp.tsx
│   │   │                            # Doctor EMR dashboard
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.tsx        # Application routing
│   │   │
│   │   ├── services/
│   │   │   └── api.ts               # API integration
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── server/                          # Python FastAPI backend
│   ├── app/
│   │   ├── adapters/
│   │   │   ├── abdm/                # ABDM integration
│   │   │   ├── language/            # Bhashini integration
│   │   │   ├── llm/                 # Gemini integration
│   │   │   └── ocr/                 # OCR integration
│   │   │
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── abdm.py
│   │   │       ├── auth.py
│   │   │       ├── consents.py
│   │   │       ├── conversation.py
│   │   │       ├── doctor.py
│   │   │       └── patients.py
│   │   │
│   │   ├── core/
│   │   │   ├── audit.py
│   │   │   ├── rules_engine.py
│   │   │   └── security.py
│   │   │
│   │   ├── models/
│   │   │   └── schema_definitions.py
│   │   │
│   │   └── schemas/
│   │       └── kiosk_and_doctor_schemas.py
│   │
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── details/                         # Project documentation
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Installation & Setup Guide

### Prerequisites

Ensure the following are installed:

- Node.js 18+
- Python 3.10+
- npm
- Git
- Docker and Docker Compose (optional)

## 🌐 Application Interfaces

| Interface | Description |
|---|---|
| Patient Kiosk | Patient registration and multilingual clinical intake |
| Doctor Dashboard | OPD queue and clinical information review |
| FastAPI Swagger | Interactive backend API documentation |

---

## 🔄 Key Technical Implementations

1. **Multilingual Voice Interaction:** Integrates browser-based speech recognition and synthesis with configurable language service adapters.
2. **Structured Clinical Intake:** Implements SOCRATES-based symptom collection and AYUSH assessment workflows.
3. **Modular Integration Architecture:** Separates Gemini, Bhashini, OCR, and ABDM integrations into independent adapters.
4. **Clinical Rules Engine:** Supports structured clinical assessment and red-flag escalation workflows.
5. **Doctor EMR Workflow:** Connects patient intake information with doctor-facing patient review and queue management.
6. **Containerized Deployment:** Provides Docker and Docker Compose configurations for application services.

---

## 🔮 Future Enhancements

- Offline AI and speech recognition capabilities for low-connectivity healthcare environments.
- Support for additional Indian regional languages.
- Integration with healthcare monitoring devices.
- Expanded ABDM interoperability and FHIR-based data exchange.
- Enhanced clinical analytics and reporting.
- Additional automated testing and performance monitoring.

---
- Live Demo: [Open MediKiosk](https://swasthyasahayak-three.vercel.app/)

