from django.contrib import admin
from django.urls import path
from campaigns.views import (
    CampaignListCreateView,
    CampaignDetailView,
    CampaignMetricListCreateView,
    campaign_summary,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    # API endpoints
    path('api/campaigns/', CampaignListCreateView.as_view()),
    path('api/campaigns/<int:pk>/', CampaignDetailView.as_view()),
    path('api/metrics/', CampaignMetricListCreateView.as_view()),
    path('api/summary/', campaign_summary),
]
