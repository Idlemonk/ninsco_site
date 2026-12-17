from django.shortcuts import render
from blog.models import Post
from portfolio.models import Project

# Sample status lines for the hero panel. Replace with your real figures.
STATUS_LINES = [
    ('Client portal', 'Operational'),
    ('Nightly backups', 'Completed'),
    ('Latest release', 'Deployed, no downtime'),
    ('Support queue', 'Average reply under 30 min'),
]


def home(request):
    projects = Project.objects.filter(featured=True)[:3]
    posts = Post.objects.filter(published=True)[:3]
    return render(request, 'pages/home.html', {
        'projects': projects,
        'posts': posts,
        'status_lines': STATUS_LINES,
    })
