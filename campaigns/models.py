from django.db import models

class Campaign(models.Model):
    STATUS_CHOICES = [
        ('PLANNED', 'Planned'),
        ('LIVE', 'Live'),
        ('PAUSED', 'Paused'),
        ('COMPLETED', 'Completed'),
    ]

    #Similar to columns in RDBMS
    name = models.CharField(max_length=200)
    client = models.CharField(max_length=200)
    budget = models.DecimalField(max_digits=10, decimal_places=2)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PLANNED')

    def __str__(self):
        return self.name


class CampaignMetric(models.Model):
    CHANNEL_CHOICES = [
        ('SEARCH', 'Search'),
        ('SOCIAL', 'Social'),
        ('DISPLAY', 'Display'),
        ('EMAIL', 'Email'),
    ]

    campaign = models.ForeignKey(Campaign, related_name='metrics', on_delete=models.CASCADE)
    channel = models.CharField(max_length=20, choices=CHANNEL_CHOICES)
    impressions = models.IntegerField()
    clicks = models.IntegerField()
    spend = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.campaign.name} - {self.channel}"
