from django.urls import path
from .views import (
    signup_view, login_view, logout_view, profile_view,
    ResumeUploadView, ResumeDetailView, ResumeListView,
    JobCreateView, JobListView
)

urlpatterns = [
    path('auth/signup/', signup_view, name='signup'),
    path('auth/login/', login_view, name='login'),
    path('auth/logout/', logout_view, name='logout'),
    path('auth/profile/', profile_view, name='profile'),

    path('resumes/upload/', ResumeUploadView.as_view(), name='resume-upload'),
    path('resumes/<int:resume_id>/', ResumeDetailView.as_view(), name='resume-detail'),
    path('resumes/', ResumeListView.as_view(), name='resume-list'),

    path('jobs/post/', JobCreateView.as_view(), name='job-create'),
    path('jobs/', JobListView.as_view(), name='job-list'),
]
