from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated

from .models import Resume, Job
from .serializers import ResumeSerializer, ResumeCardSerializer, JobSerializer
from .gemini_extraction import extract_resume_fields

# -----------------------------
# 🔐 Authentication APIs
# -----------------------------
@api_view(['POST'])
def signup_view(request):
    username = request.data.get('username')
    first_name = request.data.get('first_name')
    last_name = request.data.get('last_name')
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not email or not password:
        return Response({'message': 'All fields required'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'message': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(email=email).exists():
        return Response({'message': 'Email already exists'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(
        username=username,
        first_name=first_name,
        last_name=last_name,
        email=email,
        password=password
    )
    token, _ = Token.objects.get_or_create(user=user)
    return Response({'message': 'User created successfully', 'token': token.key}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
def login_view(request):
    email = request.data.get('email')
    password = request.data.get('password')

    if not email or not password:
        return Response({'message': 'All fields required'}, status=status.HTTP_400_BAD_REQUEST)

    users = User.objects.filter(email=email)
    if not users.exists():
        return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

    user = authenticate(request, username=users.first().username, password=password)
    if user:
        token, _ = Token.objects.get_or_create(user=user)
        return Response({'message': 'Login successful', 'token': token.key}, status=status.HTTP_200_OK)

    return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def logout_view(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    token_key = auth_header.split('Token ')
    if len(token_key) == 2:
        try:
            token = Token.objects.get(key=token_key[1])
            token.delete()
            return Response({'message': 'Logout successful'}, status=status.HTTP_200_OK)
        except Token.DoesNotExist:
            return Response({'message': 'Invalid token'}, status=status.HTTP_400_BAD_REQUEST)

    return Response({'message': 'Token required in Authorization header'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    user = request.user
    data = {
        "username": user.username,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
    }
    return Response({"user": data}, status=status.HTTP_200_OK)


# -----------------------------
# 📄 Resume APIs
# -----------------------------
class ResumeUploadView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        files = request.FILES.getlist("resume_file")
        if not files:
            return Response({"error": "No files uploaded."}, status=status.HTTP_400_BAD_REQUEST)

        uploaded_resumes = []
        errors = []

        for f in files:
            serializer = ResumeSerializer(data={"resume_file": f})
            if serializer.is_valid():
                resume_instance = serializer.save()
                try:
                    extract_resume_fields(resume_instance)
                except Exception as e:
                    errors.append({"file": f.name, "error": str(e)})
                uploaded_resumes.append(serializer.data)
            else:
                errors.append({"file": f.name, "error": serializer.errors})

        return Response({"uploaded_resumes": uploaded_resumes, "errors": errors}, status=status.HTTP_201_CREATED)


class ResumeDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, resume_id):
        try:
            resume = Resume.objects.get(id=resume_id)
        except Resume.DoesNotExist:
            return Response({"error": "Resume not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = ResumeSerializer(resume)
        return Response(serializer.data)


class ResumeListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            limit = int(request.query_params.get('limit', 4))
            offset = int(request.query_params.get('offset', 0))
        except ValueError:
            limit = 4
            offset = 0

        resumes = Resume.objects.all().order_by('-uploaded_at')[offset:offset + limit]
        serializer = ResumeCardSerializer(resumes, many=True)
        return Response({
            "count": Resume.objects.count(),
            "limit": limit,
            "offset": offset,
            "resumes": serializer.data
        })


# -----------------------------
# 💼 Job APIs
# -----------------------------
class JobCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = JobSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class JobListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        jobs = Job.objects.all()
        serializer = JobSerializer(jobs, many=True)
        return Response(serializer.data)
