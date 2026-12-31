window.PhoneDiagnostics = {
  run() {
    const report = [];
    report.push('PHONE MASTER LAB - DIAGNOSTIC REPORT');
    report.push('Browser: ' + navigator.userAgent);
    report.push('Screen: ' + screen.width + ' x ' + screen.height);
    report.push('Language: ' + navigator.language);
    report.push('Online: ' + navigator.onLine);
    report.push('Platform: ' + navigator.platform);

    if (navigator.getBattery) {
      navigator.getBattery().then(b => {
        report.push('Battery: ' + Math.round(b.level * 100) + '%');
        report.push('Charging: ' + b.charging);
        document.getElementById('result').textContent = report.join('\n');
      });
    } else {
      report.push('Battery API: Not available');
    }

    document.getElementById('result').textContent = report.join('\n');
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
