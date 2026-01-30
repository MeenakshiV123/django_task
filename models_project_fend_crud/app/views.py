from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Students

def home(request):
    return render(request, "home.html")

@api_view(["GET"])
def get_students(request):
    students = Students.objects.all().values()
    return Response(list(students))


@api_view(['POST'])
def add_student(request):
        n = request.data.get("name")
        a = request.data.get("age")
        e = request.data.get("email")
        c = request.data.get("course")
        student = Students.objects.create(name=n, age=a, email=e, course=c)
        student_data = {
            "name": student.name,
            "age": student.age,
            "email": student.email,
            "course": student.course
        }
        return Response({
            "message": "Student added successfully","data": student_data
        })
        