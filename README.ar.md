# ألترا أو إس | ULTRA OS

**بداية صغيرة قابلة للإقلاع لاستكشاف لينكس.**

[الموقع](https://baha748-archif.github.io/ULTRA-OS/) ·
[التنزيلات](https://github.com/baha748-archif/ULTRA-OS/releases) ·
[المساهمة](CONTRIBUTING.md) ·
[English](README.md)

> **نسخة أولية:** ألترا أو إس نظام Debian Live تجريبي لأجهزة الحاسوب 64-بت
> (`amd64`). يعمل بسطر الأوامر فقط؛ ولا يتضمن سطح مكتب رسوميًا أو مثبّتًا
> للنظام.

## ما هو؟

صورة Debian Live تقلع من ذاكرة USB لتجربة بيئة لينكس مؤقتة دون استبدال نظام
الحاسوب المثبّت. تعتمد على Debian 12 (Bookworm) وأدوات Debian Live.

| | الصورة الحالية |
| --- | --- |
| الإصدار | 2.0، نسخة أولية قيد التطوير |
| النظام الأساسي | Debian 12 (Bookworm) |
| المعمارية | amd64، حواسيب 64-بت |
| الإقلاع | BIOS تقليدي وUEFI؛ يجب تعطيل Secure Boot |
| الواجهة | سطر أوامر نصي |
| التثبيت على القرص | غير متاح بعد |
| ترخيص شيفرة المشروع | لم يُنشر بعد |

## التنزيل والتحقق

لم يُنشر الإصدار العام الأول بعد. عند توفره، نزّل ملف `.iso` وملف `.sha256`
المطابق له من [صفحة الإصدارات](https://github.com/baha748-archif/ULTRA-OS/releases).
ستعرض [صفحة المشروع](https://baha748-archif.github.io/ULTRA-OS/) أحدث صورة
متاحة. الإصدارات ذات الوسم `v*` تُبنى وتُنشر تلقائيًا بعد نجاح فحوص البناء.

تحقق من سلامة التنزيل قبل نسخه إلى USB:

```bash
sha256sum --check ultra-os-2.0.0-alpha.1-amd64.iso.sha256
```

اسم الملف للتوضيح؛ استخدم الاسم الموجود في صفحة الإصدار، وضع ملفي ISO والتحقق
في المجلد نفسه.

## التجربة من USB

1. نزّل الصورة وملف التحقق من الإصدار نفسه.
2. تحقق من قيمة SHA-256 بالأمر أعلاه.
3. استخدم أداة موثوقة لكتابة الصورة، مثل GNOME Disks أو balenaEtcher.
   **كتابة الصورة تمسح ذاكرة USB التي تحددها.**
4. أعد تشغيل الحاسوب واختر USB من قائمة الإقلاع. عطّل Secure Boot إذا تطلبت
   البرامج الثابتة ذلك.
5. اختر الإقلاع المباشر. هذه صورة للتجربة وليست مثبّتًا للنظام.

## البناء من الشيفرة

يلزم حاسوب Linux بمعمارية `amd64` وDocker يعمل. نفّذ من جذر المستودع:

```bash
docker run --rm --privileged \
  --volume "$PWD:/workspace" \
  --workdir /workspace \
  debian:bookworm \
  bash -Eeuo pipefail -c '
    apt-get update
    apt-get install --yes --no-install-recommends \
      ca-certificates debian-archive-keyring debootstrap dosfstools \
      genisoimage grub-efi-amd64-bin isolinux live-build mtools \
      squashfs-tools syslinux syslinux-common syslinux-utils xorriso
    bash scripts/build.sh
  '
```

يفحص البناء وجود مدخلي إقلاع BIOS وUEFI، ثم يضع الصورة وقيمة التحقق في مجلد
`dist/`. راجع [`config/packages.list`](config/packages.list) لمعرفة البرامج
المضمّنة.

## الحالة والمساهمة

المشروع في مرحلة مبكرة، وليس نظامًا جاهزًا للإنتاج. لا يتضمن حاليًا سطح مكتب
رسوميًا أو مثبّتًا أو توقيعًا لـ Secure Boot. كما لم يُنشر ترخيص لشيفرة المشروع؛
لذلك لا تفترض إمكانية إعادة استخدامها أو إعادة توزيعها.

للمشكلات والاقتراحات، [افتح issue](https://github.com/baha748-archif/ULTRA-OS/issues/new/choose).
وقبل إرسال تغييرات، اقرأ [دليل المساهمة](CONTRIBUTING.md).

ألترا أو إس مبني على Debian وDebian Live؛ شكرًا لمشروع Debian ومطوري البرامج
المضمّنة.
