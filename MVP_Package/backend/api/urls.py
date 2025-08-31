from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RestaurantViewSet, NGOViewSet, TransactionViewSet

router = DefaultRouter()
router.register(r'restaurants', RestaurantViewSet)
router.register(r'ngos', NGOViewSet)
router.register(r'transactions', TransactionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
