# موقع شظايا — دليل التشغيل (الإصدار 1.0.0)
تصميم: اسامه باعبيد

## ماذا يفعل الموقع؟
- يعرض فيديوهات قناتك تلقائياً (آخر 15 فيديو من خلاصة يوتيوب).
- يعرض عناوين مقالات سفر من أخبار جوجل (عنوان ومصدر ورابط فقط، بدون نسخ المقال).
- قسم "مختارات" لفيديوهات الآخرين، تضيفها أنت يدوياً.
- التحديث يتم كل يوم تلقائياً عبر GitHub Actions (خدمة جدولة مجانية).

## الخطوات (مرة واحدة فقط)

### 1) ارفع المشروع إلى GitHub
فك الضغط في `C:\dev\shazaia-site` ثم أنشئ مستودعاً (Repository) فارغاً في github.com باسم shazaia-site، وافتح الطرفية (Terminal) داخل المجلد ونفّذ:

    git init
    git add .
    git commit -m "الإصدار الأول"
    git branch -M main
    git remote add origin https://github.com/اسم_حسابك/shazaia-site.git
    git push -u origin main

### 2) شغّل التحديث أول مرة
في المستودع: تبويب Actions ← اختر update-data ← زر Run workflow.
بعد دقيقة تظهر الفيديوهات والمقالات في مجلد data.
(إن ظهر لك خطأ صلاحيات: Settings ← Actions ← General ← Workflow permissions ← Read and write.)

### 3) انشره مجاناً على Cloudflare Pages
dash.cloudflare.com ← Workers & Pages ← Create ← Pages ← Connect to Git ← اختر المستودع.
اترك Build command فارغاً، وضع Build output directory = `/` ثم Save and Deploy.
يعطيك رابطاً مثل: shazaia-site.pages.dev

## التعديل
- الاسم والوصف والإصدار والمواضيع: `data/config.json`
- فيديوهات الآخرين: `data/curated.json` — مثال:
  `{ "id": "رقم_الفيديو_11_حرفاً", "title": "العنوان", "author": "صاحب القناة" }`
- الشعار: استبدل `logo.svg` بشعارك الأصلي (الموجود حالياً شعار مؤقت).

## ودجت التضمين في أي موقع
ألصق هذا السطر في أي صفحة (بعد استبدال الرابط برابط موقعك):

    <script src="https://shazaia-site.pages.dev/widget.js" data-count="4" async></script>

## لم يُختبر على جهاز حقيقي
اختبرت فقط صحة صياغة الكود وملفات JSON ومنطق قراءة الخلاصة على نص تجريبي. لم أشغّل الموقع في متصفح، ولم أجرّب سحب يوتيوب وأخبار جوجل فعلياً، ولا Cloudflare ولا الودجت. افتح الموقع بعد النشر وأخبرني بأي خلل.
