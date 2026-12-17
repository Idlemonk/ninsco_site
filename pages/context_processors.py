from django.conf import settings


def site(request):
    return {
        'SITE_NAME': settings.SITE_NAME,
        'CONTACT_EMAIL': settings.CONTACT_EMAIL,
        'WHATSAPP_NUMBER': settings.WHATSAPP_NUMBER,
    }
