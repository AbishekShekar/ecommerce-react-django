from django.contrib import admin
from .models import Product

from django.urls import path, include

urlpatterns = [

    path('admin/', admin.site.urls),

    path("api/", include("products.urls")),

]