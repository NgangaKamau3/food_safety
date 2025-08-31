from django.db import models

class Restaurant(models.Model):
    name = models.CharField(max_length=100)
    city = models.CharField(max_length=50)
    csr_badge = models.CharField(max_length=20)
    contact = models.CharField(max_length=20)

class NGO(models.Model):
    name = models.CharField(max_length=100)
    county = models.CharField(max_length=50)
    contact = models.CharField(max_length=20)

class Transaction(models.Model):
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    ngo = models.ForeignKey(NGO, on_delete=models.CASCADE)
    meals_saved = models.IntegerField()
    city = models.CharField(max_length=50)
    pickup_time = models.DateTimeField()
    delivery_partner = models.CharField(max_length=50)
