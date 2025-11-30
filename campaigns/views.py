from rest_framework import generics
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Sum
from .models import Campaign, CampaignMetric
from .serializers import CampaignSerializer, CampaignMetricSerializer


class CampaignListCreateView(generics.ListCreateAPIView):
    queryset = Campaign.objects.all().order_by('-id')
    serializer_class = CampaignSerializer


class CampaignDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Campaign.objects.all()
    serializer_class = CampaignSerializer


class CampaignMetricListCreateView(generics.ListCreateAPIView):
    queryset = CampaignMetric.objects.all().order_by('-created_at')
    serializer_class = CampaignMetricSerializer


@api_view(['GET'])
def campaign_summary(request):
    # group metrics by campaign and aggregate
    metrics = (
        CampaignMetric.objects
        .values('campaign__id', 'campaign__name')
        .annotate(
            total_impressions=Sum('impressions'),
            total_clicks=Sum('clicks'),
            total_spend=Sum('spend'),
        )
    )

    data = []
    for m in metrics:
        impressions = m['total_impressions'] or 0
        clicks = m['total_clicks'] or 0
        spend = float(m['total_spend'] or 0)

        ctr = (clicks / impressions * 100) if impressions else 0
        cpc = (spend / clicks) if clicks else 0

        data.append({
            "campaign_id": m['campaign__id'],
            "campaign_name": m['campaign__name'],
            "impressions": impressions,
            "clicks": clicks,
            "spend": spend,
            "ctr": round(ctr, 2),
            "cpc": round(cpc, 2),
        })

    return Response(data)
