from rest_framework import serializers
from .models import Task
from django.contrib.auth.models import User


class TaskSerializer(serializers.ModelSerializer):
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_id = serializers.IntegerField(source='user.id', read_only=True)

    class Meta:
        model = Task
        fields = [
            'id',
            'title',
            'description',
            'status',
            'created_at',
            'updated_at',
            'due_date',
            'priority',
            'user_id',
            'user_email',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'user_id', 'user_email']

    def validate_title(self, value):
        if not value or len(value.strip()) == 0:
            raise serializers.ValidationError("Title cannot be empty.")
        if len(value) > 255:
            raise serializers.ValidationError("Title cannot exceed 255 characters.")
        return value

    def validate_status(self, value):
        if value not in ['pending', 'completed']:
            raise serializers.ValidationError("Invalid status. Choose 'pending' or 'completed'.")
        return value

    def validate_priority(self, value):
        if value not in ['low', 'medium', 'high']:
            raise serializers.ValidationError("Invalid priority. Choose 'low', 'medium', or 'high'.")
        return value
