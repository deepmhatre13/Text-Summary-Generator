from django.urls import path
from .views import TextSummaryAPIView

urlpatterns = [
    path('summarize/', TextSummaryAPIView.as_view(), name='text-summarize'),
]
