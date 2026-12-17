from django.shortcuts import render

def terms(request):
        return render(request, 'legal/terms.html')

def privacy(request):
        return render(request, 'legal/privacy.html')

def security(request):
        return render(request, 'legal/security.html')

