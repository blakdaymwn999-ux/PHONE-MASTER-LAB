window.FRPLab = {
  diagnose(brand, problem, version) {
    const solutions = {
      screen: 'قفل الشاشة: استخدم وسائل استرداد الحساب أو الشركة الرسمية. إعادة ضبط المصنع قد تحذف البيانات.',
      frp: 'حماية FRP: يلزم استرداد حساب Google السابق أو إثبات ملكية الجهاز عبر مركز خدمة معتمد.',
      account: 'الحساب: ابدأ باستعادة حساب Google من accounts.google.com/signin/recovery.',
      boot: 'مشكلة الإقلاع: افحص تحديث النظام وRecovery وسلامة ملفات النظام.'
    };

    return [
      'PHONE MASTER LAB - FRP DIAGNOSTIC',
      'Brand: ' + brand,
      'Android: ' + version,
      'Problem: ' + problem,
      '',
      solutions[problem] || 'يرجى تحديد نوع المشكلة.',
      '',
      'Security: لا يتم تعطيل حماية ملكية الجهاز.'
    ].join('\n');
  }
};
