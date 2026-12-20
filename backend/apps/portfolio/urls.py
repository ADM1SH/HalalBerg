from django.urls import path

from .views import HoldingCreateView, HoldingDeleteView, PortfolioSummaryView

urlpatterns = [
    path("summary/", PortfolioSummaryView.as_view(), name="portfolio-summary"),
    path("holdings/", HoldingCreateView.as_view(), name="portfolio-holding-create"),
    path(
        "holdings/<int:pk>/",
        HoldingDeleteView.as_view(),
        name="portfolio-holding-delete",
    ),
]
