from rest_framework import serializers
from .models import Campaign, CampaignMetric

class CampaignMetricSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampaignMetric
        fields = '__all__'


class CampaignSerializer(serializers.ModelSerializer):
    # show metrics inside a campaign when reading
    metrics = CampaignMetricSerializer(many=True, read_only=True)

    class Meta:
        model = Campaign
        fields = '__all__'
