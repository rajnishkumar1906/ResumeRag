# ResumeRAG: AI-Powered Resume Management & Search System

ResumeRAG is a full-stack web application for uploading, parsing, and searching resumes using the **Gemini API** for structured data extraction. The system features a Django REST Framework (DRF) backend and a React frontend.

## 🚀 Key Features

* **Resume Upload:** Supports PDF and DOCX file formats.
* **AI Extraction:** Uses **Gemini 2.5 Pro** via the `google-genai` SDK for real-time extraction of structured fields (name, email, skills, experience, etc.) into the database.
* **User Authentication:** Secure signup/login using Django's Token Authentication.
* **Frontend Search:** Allows filtering and sorting of resumes.
* **Job Posting:** Simple interface for creating job listings.

## 🛠️ Tech Stack

### Backend (`resumerag-backend`)
* **Framework:** Django / Django REST Framework (DRF)
* **Language:** Python
* **AI/LLM:** Google Gemini API
* **Data Extraction:** `PyPDF2`, `python-docx`
* **Database:** SQLite (local development), PostgreSQL (production/Vercel)

### Frontend (`resumerag-frontend`)
* **Framework:** React (Vite)
* **Styling:** Tailwind CSS
* **Routing & State:** `react-router-dom`, React Context API
* **HTTP Client:** Axios

## ⚙️ Deployment on Vercel

This project is configured as a Monorepo for deployment on Vercel, leveraging:
* **Vercel Serverless Functions** for the Django backend.
* **Vercel Static Hosting** for the React frontend.
* **Neon (PostgreSQL)** for the production database.

### Vercel Configuration Steps

1.  **Clone the Repository:**
    ```bash
    git clone <your-repo-url>
    cd ResumeRAG
    ```
2.  **Set Up Vercel Project:**
    * Log in to Vercel and import your Git repository.
    * Vercel will automatically detect the Monorepo structure via `vercel.json`.
3.  **Environment Variables (Critical):**
    Go to your Vercel project settings and add the following Environment Variables:

    | Variable Name | Value | Description |
    | :--- | :--- | :--- |
    | `GEMINI_API_KEY` | `your_gemini_api_key` | Get from Google AI Studio. |
    | `SECRET_KEY` | `a_long_random_string` | Django secret key for security. |
    | `DATABASE_URL` | `postgres://user:pass@host/db_name` | The connection string from your Neon/PostgreSQL database. |
    | `DJANGO_SETTINGS_MODULE` | `config.settings` | Required by Vercel for Django. |
    | `DEBUG` | `False` | Set to `False` for production. |

4.  **Database Migrations:**
    Since Vercel doesn't run management commands automatically, you'll need to run migrations after the first deployment. Use the Vercel CLI (or a remote runner) to execute the migration command against your production database:

    ```bash
    # Install Vercel CLI
    npm install -g vercel

    # Link to your project and execute migrations
    vercel env pull .env.prod # Pull the variables (optional, but good practice)
    vercel deploy
    # After a successful deploy, run migrations (this is an advanced step, often done via a CI/CD script or third-party service like GitHub Actions for Vercel)
    # The simplest method is a remote SSH session or a Vercel deploy hook if a database is used.
    ```
    *Note: For a fully managed database solution, you typically run migrations in a staging environment or via an automation tool.*

## 💻 Local Development

1.  **Backend Setup:**
    ```bash
    cd resumerag-backend
    python -m venv venv
    source venv/bin/activate # On Windows: .\venv\Scripts\activate
    pip install -r requirements.txt
    python manage.py makemigrations core
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver
    # Server will run at http://localhost:8000
    ```
    Create a `.env` file in `resumerag-backend` for environment variables:
    ```
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    SECRET_KEY=a-secret-key-for-dev
    ```

2.  **Frontend Setup:**
    ```bash
    cd resumerag-frontend
    npm install
    npm run dev
    # Frontend will run at http://localhost:5173
    ```

The frontend will automatically proxy API requests to the local Django server at `http://localhost:8000`.