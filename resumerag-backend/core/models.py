from django.db import models

class Job(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    location = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    salary = models.CharField(max_length=100, blank=True, null=True)
    posted_date = models.DateField(auto_now_add=True)
    last_date = models.DateField()

    def __str__(self):
        return self.title


# models.py

class Resume(models.Model):
    name = models.CharField(max_length=100, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    education = models.TextField(blank=True, null=True)
    
    # Separate fields for experience
    experience_text = models.TextField(blank=True, null=True)  # Original text from resume
    experience_years = models.FloatField(blank=True, null=True)  # Numeric experience in years

    skills = models.TextField(blank=True, null=True)
    projects = models.TextField(blank=True, null=True)
    achievements = models.TextField(blank=True, null=True)
    location = models.CharField(max_length=100, blank=True, null=True)
    linkedin_url = models.URLField(blank=True, null=True)
    github_url = models.URLField(blank=True, null=True)
    resume_file = models.FileField(upload_to='resumes/')
    summary = models.TextField(blank=True, null=True)
    embedding = models.JSONField(blank=True, null=True)

    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name or 'Unnamed'} ({self.email or 'No Email'})"
