from django.db import models
from django.utils.text import slugify


class Project(models.Model):
    SOFTWARE = 'software'
    IT = 'it'
    KIND_CHOICES = [(SOFTWARE, 'Software'), (IT, 'IT services')]

    title = models.CharField(max_length=140)
    slug = models.SlugField(unique=True, blank=True)
    kind = models.CharField(max_length=20, choices=KIND_CHOICES, default=SOFTWARE)
    client = models.CharField(max_length=140, blank=True)
    summary = models.CharField(max_length=240, help_text='One sentence shown on cards.')
    problem = models.TextField(blank=True)
    solution = models.TextField(blank=True)
    result = models.CharField(max_length=240, blank=True, help_text='A measurable outcome, e.g. "Stock errors down 60%".')
    tech = models.CharField(max_length=240, blank=True, help_text='Comma-separated, e.g. Django, PostgreSQL')
    cover_image = models.ImageField(upload_to='projects/', blank=True)
    featured = models.BooleanField(default=False, help_text='Show on the homepage.')
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
