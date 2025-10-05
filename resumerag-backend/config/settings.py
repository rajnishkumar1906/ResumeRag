# from pathlib import Path

# # configuring gemini api with dotenv 
# from dotenv import load_dotenv
# import os
# import dj_database_url # <--- NEW IMPORT

# load_dotenv()  # Load environment variables from .env file
# GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")


# BASE_DIR = Path(__file__).resolve().parent.parent

# SECRET_KEY = os.getenv("SECRET_KEY")

# DEBUG = False 
# ALLOWED_HOSTS = [
#     '.vercel.app', 
#     '127.0.0.1', 
#     'localhost',
# ]

# CORS_ALLOWED_ORIGINS = [
#     "http://localhost:5173",
#     # Allow Vercel domains for CORS
#     "https://*.vercel.app", 
# ]

# # Allow credentials (cookies / auth tokens)
# CORS_ALLOW_CREDENTIALS = True

# # Optional: allow all headers (usually fine)
# CORS_ALLOW_HEADERS = [
#     "content-type",
#     "authorization",
#     "x-csrftoken",
#     "accept",
#     "origin",
#     "user-agent",
#     "dnt",
#     "cache-control",
#     "x-requested-with",
# ]


# INSTALLED_APPS = [
#     'django.contrib.admin',
#     'django.contrib.auth',
#     'django.contrib.contenttypes',
#     'django.contrib.sessions',
#     'django.contrib.messages',
#     'django.contrib.staticfiles',
#     'core',                 
#     'rest_framework',
#     'corsheaders',
#     'rest_framework.authtoken'
# ]

# MIDDLEWARE = [
#     'corsheaders.middleware.CorsMiddleware',
#     'django.middleware.security.SecurityMiddleware',
#     'django.contrib.sessions.middleware.SessionMiddleware',
#     'django.middleware.common.CommonMiddleware',
#     'django.middleware.csrf.CsrfViewMiddleware',
#     'django.contrib.auth.middleware.AuthenticationMiddleware',
#     'django.contrib.messages.middleware.MessageMiddleware',
#     'django.middleware.clickjacking.XFrameOptionsMiddleware',
# ]

# ROOT_URLCONF = 'config.urls'

# TEMPLATES = [
#     {
#         'BACKEND': 'django.template.backends.django.DjangoTemplates',
#         'DIRS': [],
#         'APP_DIRS': True,
#         'OPTIONS': {
#             'context_processors': [
#                 'django.template.context_processors.request',
#                 'django.contrib.auth.context_processors.auth',
#                 'django.contrib.messages.context_processors.messages',
#             ],
#         },
#     },
# ]

# WSGI_APPLICATION = 'config.wsgi.application'

# # Production-ready database configuration using DATABASE_URL environment variable
# DATABASES = {
#     'default': dj_database_url.config(
#         default=os.getenv("DATABASE_URL", f'sqlite:///{BASE_DIR / "db.sqlite3"}'),
#         conn_max_age=600,
#         conn_health_checks=True,
#     )
# }

# AUTH_PASSWORD_VALIDATORS = [
#     {
#         'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
#     },
#     {
#         'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
#     },
#     {
#         'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
#     },
#     {
#         'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
#     },
# ]

# LANGUAGE_CODE = 'en-us'
# TIME_ZONE = 'UTC'
# USE_I18N = True
# USE_TZ = True

# STATIC_URL = 'static/'
# DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# MEDIA_URL = '/media/'
# MEDIA_ROOT = BASE_DIR / 'media'

# # Optional: DRF default settings
# REST_FRAMEWORK = {
#     'DEFAULT_PERMISSION_CLASSES': [
#         'rest_framework.permissions.AllowAny',
#     ],
#     'DEFAULT_AUTHENTICATION_CLASSES': [
#         'rest_framework.authentication.TokenAuthentication',
#         'rest_framework.authentication.SessionAuthentication',
#         'rest_framework.authentication.BasicAuthentication',
#     ],     
# }

from pathlib import Path
from dotenv import load_dotenv
import os
import dj_database_url

# Load environment variables from .env file (for local dev)
load_dotenv()

# --- Security and Core Settings ---
BASE_DIR = Path(__file__).resolve().parent.parent

# Get secrets from environment variables
SECRET_KEY = os.getenv("SECRET_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Set to False in production
DEBUG = os.getenv("DEBUG", "False").lower() == "true" 

# ALLOWED_HOSTS is CRITICAL for security in production
ALLOWED_HOSTS = [
    # Required for Vercel Serverless Functions
    '.vercel.app', 
    '127.0.0.1', 
    'localhost',
    # Add your custom domain here if you use one (e.g., 'resumerag.com')
]

# --- CORS Settings ---
# Only allow your frontend domain(s)
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173", # Local development
    "https://*.vercel.app", # Vercel production and preview domains
    # Add your specific production domain if needed: 'https://resumerag.com',
]

CORS_ALLOW_CREDENTIALS = True

CORS_ALLOW_HEADERS = [
    "content-type",
    "authorization",
    "x-csrftoken",
    "accept",
    "origin",
    "user-agent",
    "dnt",
    "cache-control",
    "x-requested-with",
]

# --- Application Definitions ---
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third-party apps
    'rest_framework',
    'corsheaders',
    'rest_framework.authtoken',
    
    # Your local app
    'core',                 
]

# --- Middleware (Order matters for CORS/Security!) ---
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    
    # ADDED: Security header for production (HTTP Strict Transport Security)
    # This enforces HTTPS on your production environment
    'whitenoise.middleware.WhiteNoiseMiddleware', 
    
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

# ... (TEMPLATES and WSGI_APPLICATION remain unchanged) ...
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# --- Database Configuration ---
# Uses DATABASE_URL environment variable for production (PostgreSQL/Neon) 
# and falls back to SQLite for local development if the variable isn't set.
DATABASES = {
    'default': dj_database_url.config(
        default=os.getenv("DATABASE_URL", f'sqlite:///{BASE_DIR / "db.sqlite3"}'),
        conn_max_age=600,
        conn_health_checks=True,
    )
}

# --- Password Validation (remain unchanged) ---
AUTH_PASSWORD_VALIDATORS = [
    { 'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator', },
    { 'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator', },
    { 'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator', },
    { 'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator', },
]

# --- Internationalization (remain unchanged) ---
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# --- Static & Media Files (Crucial for Production) ---
# When deploying to Vercel, static files are typically collected into one place 
# (handled by vercel.json in your case, but these settings are still standard)

STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles' # Location where static files will be collected

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# --- Security Headers (BEST PRACTICE) ---
# Enforce HSTS (Strict-Transport-Security) headers for production
if not DEBUG:
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    # HSTS settings (set based on your needs, 1 year is standard)
    SECURE_HSTS_SECONDS = 31536000 
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True

# --- DRF Settings (remain unchanged) ---
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.BasicAuthentication',
    ],     
}