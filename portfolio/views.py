from django.shortcuts import render

def project_list(request):
        kind = request.GET.get('type')  # 'software', 'it' or None 
        projects = Project.objects.filter(published=True)
        if kind in ('software', 'it'):
                projects = projects.filter(kind=kind)
        return render(request, 'portfolio/project_list.html',
                      {'projects': projects, 'active': kind})


