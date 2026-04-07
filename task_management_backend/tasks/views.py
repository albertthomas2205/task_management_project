from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from .models import Task
from .serializers import TaskSerializer
import logging

logger = logging.getLogger(__name__)


class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Task CRUD operations.
    Provides list, create, retrieve, update, and delete endpoints.
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'priority']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'updated_at', 'due_date', 'priority']
    ordering = ['-created_at']

    def get_queryset(self):
        """
        Filter tasks for the current user.
        """
        user = self.request.user
        queryset = Task.objects.filter(user=user)
        
        # Optional: Filter by status from query params
        status_param = self.request.query_params.get('status', None)
        if status_param:
            queryset = queryset.filter(status=status_param)
        
        return queryset

    def perform_create(self, serializer):
        """
        Create a new task for the current user.
        """
        try:
            serializer.save(user=self.request.user)
            logger.info(f"Task created by user {self.request.user.id}")
        except Exception as e:
            logger.error(f"Error creating task: {str(e)}")
            raise

    def perform_update(self, serializer):
        """
        Update task with proper user association.
        """
        try:
            serializer.save()
            logger.info(f"Task {serializer.instance.id} updated by user {self.request.user.id}")
        except Exception as e:
            logger.error(f"Error updating task: {str(e)}")
            raise

    def perform_destroy(self, instance):
        """
        Delete a task.
        """
        try:
            task_id = instance.id
            instance.delete()
            logger.info(f"Task {task_id} deleted by user {self.request.user.id}")
        except Exception as e:
            logger.error(f"Error deleting task: {str(e)}")
            raise

    @action(detail=False, methods=['get'])
    def summary(self, request):
        """
        Get a summary of tasks: total, pending, completed counts.
        """
        try:
            queryset = self.get_queryset()
            total_tasks = queryset.count()
            pending_tasks = queryset.filter(status='pending').count()
            completed_tasks = queryset.filter(status='completed').count()
            
            return Response({
                'total': total_tasks,
                'pending': pending_tasks,
                'completed': completed_tasks,
            })
        except Exception as e:
            logger.error(f"Error getting task summary: {str(e)}")
            return Response(
                {'error': 'Failed to retrieve summary'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=True, methods=['patch'])
    def mark_completed(self, request, pk=None):
        """
        Mark a task as completed.
        """
        try:
            task = self.get_object()
            task.status = 'completed'
            task.save()
            serializer = self.get_serializer(task)
            logger.info(f"Task {pk} marked as completed by user {self.request.user.id}")
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Task.DoesNotExist:
            return Response(
                {'error': 'Task not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            logger.error(f"Error marking task as completed: {str(e)}")
            return Response(
                {'error': 'Failed to mark task as completed'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=True, methods=['patch'])
    def mark_pending(self, request, pk=None):
        """
        Mark a task as pending.
        """
        try:
            task = self.get_object()
            task.status = 'pending'
            task.save()
            serializer = self.get_serializer(task)
            logger.info(f"Task {pk} marked as pending by user {self.request.user.id}")
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Task.DoesNotExist:
            return Response(
                {'error': 'Task not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            logger.error(f"Error marking task as pending: {str(e)}")
            return Response(
                {'error': 'Failed to mark task as pending'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
