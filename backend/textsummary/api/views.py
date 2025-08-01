from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from transformers import pipeline
from .models import Summary
from .serializers import SummarySerializer

# Load model once
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

class TextSummaryAPIView(APIView):
    def post(self, request):
        text = request.data.get("text", "")
        if not text:
            return Response({"error": "Text is required."}, status=status.HTTP_400_BAD_REQUEST)

        words = text.split()
        word_count = len(words)
        estimated_tokens = int(word_count * 1.3)
        max_length = int(estimated_tokens // 3)
        min_length = int(max_length * 0.6)

        try:
            summary_result = summarizer(text, max_length=max_length, min_length=min_length, do_sample=False)
            summary_text = summary_result[0]['summary_text']

            # Save to DB
            summary = Summary.objects.create(input_text=text, summary_text=summary_text)
            serializer = SummarySerializer(summary)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
