from django.db import models
from django.utils import timezone
from django.urls import reverse 
# Create your models here.

class Post(models.Model):
        title = models.CharField(max_length=160)
        slug = models.SlugField(unique=True)
        excerpt = models.CharField(max_length=240) # teaser text for the homepage
        body = models.TextField()
        cover_image = models.ImageField(upload_to='blog/', blank=True)
        category = models.CharField(max_length=60, blank=True)
        published = models.BooleanField(default=False)
        published_at = models.DateTimeField(default=timezone.now)


        class Meta:
                ordering = ['published_at']

        def get_absolute_url(self):
                return reverse('blog:post_detail', args=[self.slug])