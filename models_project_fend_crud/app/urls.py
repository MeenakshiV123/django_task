from django.urls import path
from .views import home, add_student, get_students

urlpatterns = [
    path("", home),
    path("add_student/", add_student),
    path("get_students/", get_students),
]