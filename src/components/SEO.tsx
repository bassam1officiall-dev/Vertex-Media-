import { useEffect } from 'react';
import { ActiveView } from '../types';

interface SEOProps {
  view: ActiveView;
}

export default function SEO({ view }: SEOProps) {
  useEffect(() => {
    // 1. Define metadata based on active informational view
    let title = 'ميديا فيرتكس | تحسين السيو المحلي وإدارة السمعة الرقمية للشركات';
    let description = 'تعتبر فيرتكس ميديا الشركة الرائدة في خدمات الـ Local SEO وإدارة السمعة الرقمية للشركات والمنشآت التجارية في القاهرة والشرق الأوسط. ضاعف عملاءك وتصدر الخرائط الآن.';
    let keywords = 'فيرتكس ميديا, سيو محلي, إدارة أزمات رقمية, تحسين تقييمات جوجل, سيو عيادات الاسنان, تصدر خرائط جوجل, Vertex Media, Local SEO Cairo';
    let path = '';
    let jsonLd: Record<string, any> | null = null;

    // Base URL defaults to current origin or placeholder
    const baseUrl = window.location.origin || 'https://vertex-media.com';

    switch (view) {
      case 'home':
        title = 'ميديا فيرتكس | تصدر نتائج بحث خرائط جوجل وبناء السمعة الرقمية للشركات';
        description = 'الخيار التقني والمهندسون الأول للشركات في القاهرة. نرفع تقييماتك، نحسن ظهورك، ونبني سمعتك عبر حلول السيو المحلي المتقدمة وإدارة المراجعات.';
        path = '';
        jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          'name': 'فيرتكس ميديا لإدارة السمعة والسيو',
          'alternateName': 'Vertex Media',
          'image': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
          '@id': `${baseUrl}/#localbusiness`,
          'url': baseUrl,
          'telephone': '+201000000000',
          'priceRange': '$$',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'شارع جامعة الدول العربية',
            'addressLocality': 'المهندسين، الجيزة',
            'addressRegion': 'القاهرة الكبرى',
            'postalCode': '12311',
            'addressCountry': 'EG'
          },
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': 30.0444,
            'longitude': 31.2357
          }
        };
        break;

      case 'services':
        title = 'خدماتنا الفنية لتوسيع حضورك السيو والسمعة | ميديا فيرتكس';
        description = 'تصفح خدماتنا الاحترافية في تهيئة السيو المحلي وتوسيع ظهور المنشآت الطبية، وعيادات الأسنان، والشركات وسلاسل المطاعم.';
        keywords = 'خدمات سيو, سيو خرائط جوجل, خدمات حذف التقييمات السلبية, سيو عيادة طبيب, أسعار سيو, Vertex Media Services';
        path = '#services-section';
        jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'Service',
          'serviceType': 'Search Engine Optimization & Reputation Management',
          'provider': {
            '@type': 'LocalBusiness',
            'name': 'فيرتكس ميديا',
            'url': baseUrl
          },
          'areaServed': 'EG'
        };
        break;

      case 'about':
        title = 'من نحن | رؤية ميديا فيرتكس وهويتها التقنية الرائدة';
        description = 'تعرف على فيرتكس ميديا كشريك فني رائد في تعزيز تصنيفات الأنشطة التجارية وتوفير صدارتها الرقمية ودفاعها التقني الصلب.';
        keywords = 'عن فيرتكس ميديا, سيو محلي مصر, رواد السمعة الرقمية, Vertex Media team';
        path = '#about-section';
        jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          'name': 'من نحن - فيرتكس ميديا',
          'description': 'عقول هندسية وفنية متخصصة في صناعة السمعة وبناء الحضور السيو المحلي للشركات والمصحات والماركات.'
        };
        break;
    }

    const canonicalUrl = `${baseUrl}/${path}`;

    // 2. Set Document Title
    document.title = title;

    // 3. Update or Create Meta Tags Helper
    const setMetaTag = (attribute: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentVal);
    };

    // Standard Meta Tag Updates
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);

    // OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:locale', 'ar_EG');
    setMetaTag('property', 'og:image', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80');

    // Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80');

    // 4. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 5. Inject / Update JSON-LD Script
    let jsonLdScript = document.getElementById('seo-structured-data');
    if (jsonLdScript) {
      jsonLdScript.remove();
    }
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'seo-structured-data';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(jsonLd);
      document.body.appendChild(script);
    }
  }, [view]);

  return null; // Side-effect only component
}
