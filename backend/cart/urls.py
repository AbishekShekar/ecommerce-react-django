from django.urls import path
from .views import (
    CartList,
    CartDetail,
    CartItemList,
    CartItemDetail,
)

urlpatterns = [
    path("", CartList.as_view(), name="cart-list"),
    path("<int:pk>/", CartDetail.as_view(), name="cart-detail"),

    path("items/", CartItemList.as_view(), name="cart-item-list"),
    path("items/<int:pk>/", CartItemDetail.as_view(), name="cart-item-detail"),
]