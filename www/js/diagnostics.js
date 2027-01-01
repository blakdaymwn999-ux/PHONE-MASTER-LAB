window.PhoneDiagnostics = {
  async run() {
    const result = document.getElementById('result');
    const lines = [];

    const add = (label, value) => {
      lines.push(label + ': ' + value);
    };

    add('PHONE MASTER LAB', 'تقرير فحص الجهاز');
    add('المتصفح', navigator.userAgent);
    add('النظام المعلن', navigator.platform || 'غير متاح');
    add('لغة الجهاز', navigator.language);
    add('حالة الإنترنت', navigator.onLine ? 'متصل' : 'غير متصل');
    add('الشاشة', screen.width + ' × ' + screen.height);
    add('كثافة الشاشة', window.devicePixelRatio || 'غير متاحة');
    add('الذاكرة التقريبية', navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'غير متاحة');
    add('عدد المعالجات المنطقية', navigator.hardwareConcurrency || 'غير متاح');

    if (navigator.connection) {
      add('نوع الاتصال', navigator.connection.effectiveType || 'غير معروف');
      add('سرعة الاتصال المقدرة', navigator.connection.downlink ? navigator.connection.downlink + ' Mbps' : 'غير متاحة');
    } else {
      add('معلومات الشبكة', 'غير متاحة');
    }

    if (navigator.getBattery) {
      try {
        const battery = await navigator.getBattery();
        add('مستوى البطارية', Math.round(battery.level * 100) + '%');
        add('حالة الشحن', battery.charging ? 'قيد الشحن' : 'لا تشحن');
      } catch {
        add('البطارية', 'تعذر قراءة المعلومات');
      }
    } else {
      add('البطارية', 'واجهة القراءة غير مدعومة');
    }

    add('الشركة والموديل', 'يتطلبان إضافة Android Native');
    add('المعالج الحقيقي', 'يتطلبان صلاحيات Android Native');

    result.textContent = lines.join('\n');
  },

  vibration() {
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
      return 'تم إرسال اختبار الاهتزاز.';
    }
    return 'الاهتزاز غير مدعوم.';
  },

  screenTest() {
    document.body.style.background =
      document.body.style.background === 'white' ? '#0e141b' : 'white';
    return 'تم تشغيل اختبار لون الشاشة. اضغط مجدداً للعودة.';
  }
};
