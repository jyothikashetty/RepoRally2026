import { TranslationDictionary } from '../types';

export const ar: TranslationDictionary = {
  code: 'ar',
  nativeName: 'العربية',
  englishName: 'Arabic',
  brandName: 'CareBridge AI',
  languageLabel: 'اللغة',
  searchLanguage: 'ابحث في 26 لغة…',
  pauseAnimation: 'إيقاف الحركة',
  resumeAnimation: 'تشغيل الحركة',
  backToHome: 'الرئيسية',
  safetyBadge: 'للتنظيم والتوضيح فقط — ليس نصيحة طبية',
  safetyShort: 'تحقق من كل جرعة مع الورقة الأصلية أو الطبيب.',
  home: {
    sentence: 'حوّل أوراق المستشفى المعقدة إلى خطوات يومية واضحة',
    cta: 'الدخول إلى خطة الرعاية',
    caption: 'دعم بصري بسيط للتعافي في المنزل',
  },
  aboutLabel: 'حول هذه الميزة',
  patientChip: 'نموذج · راميش ناير (اليوم 3 في المنزل)',
  features: {
    reader: {
      navLabel: 'قراءة الملخص',
      title: 'قراءة ملخص الخروج',
      aboutTwoSentences:
        'يحول ملاحظات المستشفى إلى قائمة واضحة. ارفع أو الصق النص ثم تحقق واحفظ.',
    },
    medicines: {
      navLabel: 'جدول الأدوية',
      title: 'جدول الأدوية',
      aboutTwoSentences:
        'يرتب الحبوب إلى صباح وظهر وليل. اضغط "تم التناول" بعد كل جرعة.',
    },
    checkups: {
      navLabel: 'العلامات والمواعيد',
      title: 'علامات التحذير والمواعيد',
      aboutTwoSentences:
        'يعرض الأعراض المهمة والمواعيد القادمة. ضع علامة على المواعيد المكتملة.',
    },
    family: {
      navLabel: 'مشاركة العائلة',
      title: 'مشاركة مع العائلة',
      aboutTwoSentences:
        'يلخص حالة اليوم في رسالة قصيرة. اضغط "نسخ التحديث" لإرسالها لأهلك.',
    },
    ask: {
      navLabel: 'اطرح سؤالاً',
      title: 'اسأل عن كلمة',
      aboutTwoSentences:
        'يشرح المصطلحات الطبية في نقطتين بسيطتين. اختر كلمة أو اكتب سؤالك.',
    },
  },
  reader: {
    uploadBtn: 'رفع ملف',
    pastePlaceholder: 'الصق سطراً من ورقة المستشفى…',
    simplifyBtn: 'تبسيط',
    viewOriginalBtn: 'عرض الورقة الأصلية',
    hideOriginalBtn: 'إخفاء الورقة الأصلية',
    originalSample:
      'نموذج:\n• Clopidogrel 75mg صباحاً بعد الفطور\n• Aspirin 75mg ظهراً بعد الغداء\n• Atorvastatin 40mg ليلاً قبل النوم\n• Metoprolol 25mg صباحاً (افحص النبض — اسأل الطبيب)\n• تحليل دم صائم قبل 15 ديسمبر',
    unclearTag: 'تأكد مع الطبيب',
    confirmCheck: 'لقد راجعت هذا مع أوراق المستشفى الأصلية',
    saveBtn: 'حفظ في جدول الأدوية',
    savedToast: 'تم الحفظ في الجدول!',
    addedTag: 'تمت الإضافة',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'أسبرين 75 ملغ',
        shortRule: 'قرص بعد الغداء · يحافظ على سيولة الدم',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'ميتوبرولول 25 ملغ',
        shortRule: 'قرص صباحاً · افحص النبض قبل الجرعة',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'الصباح',
    afternoon: 'الظهر',
    night: 'الليل',
    takenCountLabel: 'تم تناوله اليوم',
    markTaken: 'تم التناول',
    takenTag: 'تم التناول',
    doctorCheckTag: 'تأكد من الجرعة',
    noneLabel: 'لا توجد أدوية هنا',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'كلوبيدوغريل 75 ملغ',
        shortRule: 'بعد الفطور · يحمي دعامة القلب',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'أتورفاستاتين 40 ملغ',
        shortRule: 'قبل النوم · يخفض الكوليسترول',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'اتصل بالطبيب',
    normalTag: 'تعافٍ طبيعي',
    callDoctorTitle: 'اتصل بالطبيب فوراً',
    normalTitle: 'علامات تعافٍ متوقعة',
    warningSigns: [
      'ضيق أو ألم في الصدر أثناء الراحة',
      'صعوبة مفاجئة في التنفس أو دوخة شديدة',
      'نزيف أو تورم في المعصم أو حمى',
    ],
    normalSigns: [
      'تعب خفيف في الأسبوع الأول',
      'كدمة صغيرة تتلاشى تدريجياً',
    ],
    upcomingTitle: 'الفحوصات القادمة',
    markDone: 'تم',
    doneTag: 'مكتمل',
    items: [
      {
        id: 'c-1',
        title: 'تحليل دم صائم',
        whenLabel: 'غداً · 7:30 صباحاً',
        prepTip: 'ماء فقط لمدة 12 ساعة قبل التحليل',
        done: false,
      },
      {
        id: 'c-2',
        title: 'مراجعة عيادة القلب',
        whenLabel: '15 ديسمبر · 10:30 صباحاً',
        prepTip: 'أحضر نتائج التحليل والملف',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'المريض',
    caregiverLabel: 'مقدمو الرعاية بالأسرة',
    takenLabel: 'الأدوية المأخوذة',
    nextVisitLabel: 'الموعد القادم',
    copyBtn: 'نسخ التحديث للعائلة',
    copiedTag: 'تم النسخ!',
    shareHeader: 'تحديث CareBridge — راميش ناير',
  },
  ask: {
    placeholder: 'اكتب كلمة طبية (مثل OD، صائم)…',
    tapPrompt: 'اضغط على كلمة لشرح من نقطتين:',
    fallbackBullets: [
      'غير موجودة في القائمة السريعة.',
      'اسأل طبيبك أو الصيدلي بناءً على ورقتك.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = مرة يومياً، BD = مرتان يومياً.',
          'HS = مرة ليلاً قبل النوم.',
        ],
      },
      {
        id: 'g2',
        term: 'تحليل صائم',
        bullets: [
          'بدون طعام أو حليب أو شاي لمدة 12 ساعة.',
          'شرب الماء العادي مسموح عادةً.',
        ],
      },
      {
        id: 'g3',
        term: 'مميع الدم',
        bullets: [
          'يمنع التجلط داخل دعامة القلب.',
          'لا تتوقف عنه دون استشارة الطبيب.',
        ],
      },
      {
        id: 'g4',
        term: 'فحص النبض',
        bullets: [
          'بعض أدوية القلب تبطئ النبض.',
          'اسأل العيادة عن الرقم الآمن لك.',
        ],
      },
    ],
  },
};

export const ru: TranslationDictionary = {
  code: 'ru',
  nativeName: 'Русский',
  englishName: 'Russian',
  brandName: 'CareBridge AI',
  languageLabel: 'Язык',
  searchLanguage: 'Поиск среди 26 языков…',
  pauseAnimation: 'Пауза анимации',
  resumeAnimation: 'Запуск анимации',
  backToHome: 'Главная',
  safetyBadge: 'Только организация и ясность — не медицинский совет',
  safetyShort: 'Сверяйте каждую дозу с оригиналом выписки или врачом.',
  home: {
    sentence: 'Превратите сложные выписки из больницы в понятные шаги на каждый день',
    cta: 'Открыть план ухода',
    caption: 'Простая визуальная поддержка дома',
  },
  aboutLabel: 'О функции',
  patientChip: 'Пример · Рамеш Наир (День 3 дома)',
  features: {
    reader: {
      navLabel: 'Выписка',
      title: 'Чтение выписки',
      aboutTwoSentences:
        'Превращает заметки врача в простой список. Загрузите текст, сверьте с бумагой и сохраните.',
    },
    medicines: {
      navLabel: 'Лекарства',
      title: 'График лекарств',
      aboutTwoSentences:
        'Делит таблетки на Утро, День и Вечер. Нажмите «Принято» после каждого приёма.',
    },
    checkups: {
      navLabel: 'Сигналы и визиты',
      title: 'Тревожные знаки и визиты',
      aboutTwoSentences:
        'Показывает важные симптомы и ближайшие визиты. Отмечайте выполненные осмотры.',
    },
    family: {
      navLabel: 'Для семьи',
      title: 'Поделиться с семьёй',
      aboutTwoSentences:
        'Собирает статус дня в одну короткую сводку. Нажмите «Копировать» для отправки близким.',
    },
    ask: {
      navLabel: 'Задать вопрос',
      title: 'Простой словарь',
      aboutTwoSentences:
        'Объясняет медицинские слова в двух коротких пунктах. Выберите слово или введите своё.',
    },
  },
  reader: {
    uploadBtn: 'Загрузить файл',
    pastePlaceholder: 'Вставьте строку из выписки…',
    simplifyBtn: 'Упростить',
    viewOriginalBtn: 'Показать оригинал',
    hideOriginalBtn: 'Скрыть оригинал',
    originalSample:
      'ПРИМЕР ВЫПИСКИ:\n• Клопидогрел 75мг утром после завтрака\n• Аспирин 75мг днём после обеда\n• Аторвастатин 40мг на ночь\n• Метопролол 25мг утром (проверить пульс — уточнить порог)\n• Анализ крови натощак до 15 дек.',
    unclearTag: 'Уточнить у врача',
    confirmCheck: 'Я сверил(а) это с оригиналом больничных бумаг',
    saveBtn: 'Сохранить в график',
    savedToast: 'Сохранено в график лекарств!',
    addedTag: 'Добавлено',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Аспирин 75 мг',
        shortRule: '1 таблетка после обеда · Для текучести крови',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Метопролол 25 мг',
        shortRule: '1 таблетка утром · Проверить пульс до приёма',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Утро',
    afternoon: 'День',
    night: 'Ночь',
    takenCountLabel: 'Принято сегодня',
    markTaken: 'Принято',
    takenTag: 'Принято',
    doctorCheckTag: 'Уточнить дозу',
    noneLabel: 'Здесь нет лекарств',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Клопидогрел 75 мг',
        shortRule: 'После завтрака · Защита стента',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Аторвастатин 40 мг',
        shortRule: 'Перед сном · Снижает холестерин',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Вызвать врача',
    normalTag: 'Обычное заживление',
    callDoctorTitle: 'Срочно позвоните врачу',
    normalTitle: 'Ожидаемые ощущения',
    warningSigns: [
      'Сдавливание или боль в груди в покое',
      'Внезапная одышка или сильное головокружение',
      'Кровотечение на запястье, отёк или жар',
    ],
    normalSigns: [
      'Лёгкая усталость в первую неделю',
      'Небольшой синяк постепенно проходит',
    ],
    upcomingTitle: 'Ближайшие осмотры',
    markDone: 'Готово',
    doneTag: 'Пройдено',
    items: [
      {
        id: 'c-1',
        title: 'Анализ крови натощак',
        whenLabel: 'Завтра · 7:30',
        prepTip: 'За 12 часов только чистая вода',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Приём кардиолога',
        whenLabel: '15 дек · 10:30',
        prepTip: 'Взять бланк анализа и папку',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Пациент',
    caregiverLabel: 'Близкие',
    takenLabel: 'Принято лекарств',
    nextVisitLabel: 'Следующий визит',
    copyBtn: 'Скопировать сводку',
    copiedTag: 'Скопировано!',
    shareHeader: 'Сводка CareBridge — Рамеш Наир',
  },
  ask: {
    placeholder: 'Введите слово (напр. натощак, OD)…',
    tapPrompt: 'Нажмите на слово для ответа в 2 пунктах:',
    fallbackBullets: [
      'Нет в быстром списке.',
      'Спросите у лечащего врача или фармацевта.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 1 раз в день, BD = 2 раза в день.',
          'HS = вечером перед сном.',
        ],
      },
      {
        id: 'g2',
        term: 'Натощак',
        bullets: [
          '12 часов без еды, молока и чая.',
          'Обычную воду пить можно.',
        ],
      },
      {
        id: 'g3',
        term: 'Кроворазжижающее',
        bullets: [
          'Защищает сердечный стент от тромбов.',
          'Не отменяйте без совета врача.',
        ],
      },
      {
        id: 'g4',
        term: 'Пульс',
        bullets: [
          'Некоторые таблетки замедляют сердцебиение.',
          'Уточните безопасную границу в клинике.',
        ],
      },
    ],
  },
};

export const ja: TranslationDictionary = {
  code: 'ja',
  nativeName: '日本語',
  englishName: 'Japanese',
  brandName: 'CareBridge AI',
  languageLabel: '言語',
  searchLanguage: '26言語を検索…',
  pauseAnimation: '動きを止める',
  resumeAnimation: '動きを再開',
  backToHome: 'ホーム',
  safetyBadge: '整理・理解のためのツール — 医療助言ではありません',
  safetyShort: '必ず元の退院書類や医師・薬剤師にご確認ください。',
  home: {
    sentence: '分かりにくい退院書類を、毎日のやさしいステップに変えます',
    cta: 'ケアプランを開く',
    caption: '自宅療養のためのシンプルな視覚サポート',
  },
  aboutLabel: 'この機能について',
  patientChip: 'サンプル · ラメシュ・ナイル（自宅3日目）',
  features: {
    reader: {
      navLabel: 'サマリー読取',
      title: '退院サマリーを読む',
      aboutTwoSentences:
        '病院のメモを分かりやすいリストにします。入力・確認してから保存してください。',
    },
    medicines: {
      navLabel: 'お薬スケジュール',
      title: 'お薬スケジュール',
      aboutTwoSentences:
        'お薬を朝・昼・夜に整理して表示します。飲んだら「飲んだ」を押してください。',
    },
    checkups: {
      navLabel: '注意サイン・受診',
      title: '注意サインと受診予定',
      aboutTwoSentences:
        '受診が必要なサインと次の予定を表示します。終わったら完了を押してください。',
    },
    family: {
      navLabel: '家族へ共有',
      title: '家族へ共有',
      aboutTwoSentences:
        '今日の服薬状況と次の受診を1枚にまとめます。「コピー」で家族に送れます。',
    },
    ask: {
      navLabel: '質問する',
      title: '言葉をやさしく解説',
      aboutTwoSentences:
        '難しい医療用語を2つの短い要点で説明します。単語をタップするか入力してください。',
    },
  },
  reader: {
    uploadBtn: 'ファイルを選択',
    pastePlaceholder: '退院書類の文を貼り付け…',
    simplifyBtn: 'やさしく変換',
    viewOriginalBtn: '元の書類を見る',
    hideOriginalBtn: '元の書類を隠す',
    originalSample:
      'サンプル書類:\n• クロピドグレル 75mg 朝食後\n• アスピリン 75mg 昼食後\n• アトルバスタチン 40mg 就寝前\n• メトプロロール 25mg 朝（脈拍確認 — 医師へ基準確認）\n• 12/15受診前に空腹時採血',
    unclearTag: '医師に確認',
    confirmCheck: '元の退院書類と照らし合わせて確認しました',
    saveBtn: 'お薬表に保存',
    savedToast: 'お薬スケジュールに保存しました！',
    addedTag: '追加済み',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'アスピリン 75 mg',
        shortRule: '昼食後1錠 · 血液をサラサラに保つ',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'メトプロロール 25 mg',
        shortRule: '朝1錠 · 服用前に脈拍を確認',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: '朝',
    afternoon: '昼',
    night: '夜',
    takenCountLabel: '本日の服薬',
    markTaken: '飲んだ',
    takenTag: '服用済み',
    doctorCheckTag: '用量確認',
    noneLabel: 'お薬はありません',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'クロピドグレル 75 mg',
        shortRule: '朝食後 · ステントを守るお薬',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'アトルバスタチン 40 mg',
        shortRule: '就寝前 · コレステロールを下げる',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'すぐ連絡',
    normalTag: '通常の回復',
    callDoctorTitle: 'すぐ病院へ連絡するサイン',
    normalTitle: 'よくある回復の様子',
    warningSigns: [
      '安静時の胸の圧迫感や痛み',
      '急な息苦しさや強いめまい',
      '手首の出血・腫れ・発熱',
    ],
    normalSigns: [
      '最初の1週間の軽いだるさ',
      '手首の小さなあざが徐々に薄くなる',
    ],
    upcomingTitle: '今後の検査・受診',
    markDone: '完了',
    doneTag: '完了',
    items: [
      {
        id: 'c-1',
        title: '空腹時血液検査',
        whenLabel: '明日 · 午前7:30',
        prepTip: '12時間前から水のみ可',
        done: false,
      },
      {
        id: 'c-2',
        title: '循環器外来受診',
        whenLabel: '12月15日 · 午前10:30',
        prepTip: '検査結果と書類を持参',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: '患者',
    caregiverLabel: 'ご家族',
    takenLabel: '飲んだお薬',
    nextVisitLabel: '次の受診',
    copyBtn: '家族向け報告をコピー',
    copiedTag: 'コピーしました！',
    shareHeader: 'CareBridge 報告 — ラメシュ・ナイル',
  },
  ask: {
    placeholder: '医療用語を入力（例：OD、空腹時）…',
    tapPrompt: 'タップして2つの要点を見る：',
    fallbackBullets: [
      'クイック辞書に見つかりません。',
      '元の書類を持って医師・薬剤師にご確認ください。',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD＝1日1回、BD＝1日2回。',
          'HS＝夜、寝る前に服用。',
        ],
      },
      {
        id: 'g2',
        term: '空腹時検査',
        bullets: [
          '採血12時間前から食事・お茶・牛乳は不可。',
          'お水のみ飲めるのが一般的です。',
        ],
      },
      {
        id: 'g3',
        term: '血液サラサラ薬',
        bullets: [
          '心臓ステント内の血栓を防ぎます。',
          '医師に相談せず中止しないでください。',
        ],
      },
      {
        id: 'g4',
        term: '脈拍確認',
        bullets: [
          '薬によっては脈がゆっくりになります。',
          '安全な脈拍数の目安を病院で確認しましょう。',
        ],
      },
    ],
  },
};

export const ko: TranslationDictionary = {
  code: 'ko',
  nativeName: '한국어',
  englishName: 'Korean',
  brandName: 'CareBridge AI',
  languageLabel: '언어',
  searchLanguage: '26개 언어 검색…',
  pauseAnimation: '애니메이션 정지',
  resumeAnimation: '애니메이션 재생',
  backToHome: '홈',
  safetyBadge: '정리 및 안내 전용 — 의학적 조언이 아닙니다',
  safetyShort: '모든 복용량은 원본 퇴원 서류 또는 의사와 꼭 확인하세요.',
  home: {
    sentence: '어려운 병원 퇴원 서류를 쉬운 매일의 단계로 바꿔 드립니다',
    cta: '돌봄 계획 열기',
    caption: '집에서의 편안한 회복을 돕는 시각 안내',
  },
  aboutLabel: '기능 안내',
  patientChip: '샘플 · 라메시 나이르 (퇴원 3일차)',
  features: {
    reader: {
      navLabel: '요약 읽기',
      title: '퇴원 요약 읽기',
      aboutTwoSentences:
        '병원 기록을 깔끔한 체크리스트로 정리합니다. 업로드하거나 붙여넣어 확인 후 저장하세요.',
    },
    medicines: {
      navLabel: '복약 일정',
      title: '복약 일정',
      aboutTwoSentences:
        '약을 아침, 점심, 밤 카드로 나누어 보여줍니다. 복용 후 "복용 완료"를 누르세요.',
    },
    checkups: {
      navLabel: '주의 증상·검진',
      title: '주의 증상 및 검진',
      aboutTwoSentences:
        '병원에 연락할 증상과 다가오는 일정을 보여줍니다. 마친 일정은 완료로 표시하세요.',
    },
    family: {
      navLabel: '가족 공유',
      title: '가족과 공유',
      aboutTwoSentences:
        '오늘의 복약 상태와 다음 진료를 한눈에 요약합니다. "복사"를 눌러 가족에게 보내세요.',
    },
    ask: {
      navLabel: '질문하기',
      title: '쉬운 용어 설명',
      aboutTwoSentences:
        '어려운 병원 용어를 짧은 2줄로 풀어드립니다. 단어를 누르거나 직접 입력하세요.',
    },
  },
  reader: {
    uploadBtn: '파일 올리기',
    pastePlaceholder: '퇴원 서류 문장을 붙여넣으세요…',
    simplifyBtn: '쉽게 정리',
    viewOriginalBtn: '원본 서류 보기',
    hideOriginalBtn: '원본 서류 닫기',
    originalSample:
      '샘플 기록:\n• 클로피도그렐 75mg 아침 식후\n• 아스피린 75mg 점심 식후\n• 아토르바스타틴 40mg 취침 전\n• 메토프롤롤 25mg 아침 (맥박 확인 — 의사에게 기준 문의)\n• 12월 15일 전 공복 혈액검사',
    unclearTag: '의사에게 확인',
    confirmCheck: '원본 병원 서류와 대조하여 확인했습니다',
    saveBtn: '복약 일정에 저장',
    savedToast: '복약 일정에 저장되었습니다!',
    addedTag: '추가됨',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: '아스피린 75 mg',
        shortRule: '점심 식후 1정 · 혈액 흐름 원활',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: '메토프롤롤 25 mg',
        shortRule: '아침 1정 · 복용 전 맥박 확인',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: '아침',
    afternoon: '점심',
    night: '밤',
    takenCountLabel: '오늘 복용',
    markTaken: '복용 완료',
    takenTag: '복용함',
    doctorCheckTag: '용량 확인',
    noneLabel: '해당 시간 약 없음',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: '클로피도그렐 75 mg',
        shortRule: '아침 식후 · 심장 스텐트 보호',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: '아토르바스타틴 40 mg',
        shortRule: '취침 전 · 콜레스테롤 낮춤',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: '병원 연락',
    normalTag: '정상 회복',
    callDoctorTitle: '즉시 병원에 연락하세요',
    normalTitle: '일반적인 회복 증상',
    warningSigns: [
      '휴식 중에도 가라앉지 않는 가슴 답답함·통증',
      '갑작스러운 호흡 곤란 또는 심한 어지러움',
      '손목 시술 부위 출혈, 부종 또는 고열',
    ],
    normalSigns: [
      '첫 주 동안의 가벼운 피로감',
      '손목의 작은 멍이 서서히 옅어짐',
    ],
    upcomingTitle: '다가오는 검진',
    markDone: '완료',
    doneTag: '완료됨',
    items: [
      {
        id: 'c-1',
        title: '공복 혈액검사',
        whenLabel: '내일 · 오전 7:30',
        prepTip: '12시간 전부터 물만 섭취',
        done: false,
      },
      {
        id: 'c-2',
        title: '심장내과 외래 진료',
        whenLabel: '12월 15일 · 오전 10:30',
        prepTip: '검사 결과지와 서류 지참',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: '환자',
    caregiverLabel: '가족 보호자',
    takenLabel: '복용한 약',
    nextVisitLabel: '다음 일정',
    copyBtn: '가족 알림 복사',
    copiedTag: '복사됨!',
    shareHeader: 'CareBridge 알림 — 라메시 나이르',
  },
  ask: {
    placeholder: '병원 단어 입력 (예: OD, 공복)…',
    tapPrompt: '단어를 누르면 2줄로 설명해 드려요:',
    fallbackBullets: [
      '간편 목록에서 찾지 못했습니다.',
      '원본 서류를 가지고 의사나 약사에게 문의하세요.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 하루 1번, BD = 하루 2번.',
          'HS = 밤에 자기 전 복용.',
        ],
      },
      {
        id: 'g2',
        term: '공복 검사',
        bullets: [
          '채혈 12시간 전부터 음식·우유·차 금지.',
          '맹물은 마셔도 되는 경우가 많습니다.',
        ],
      },
      {
        id: 'g3',
        term: '혈전 예방약',
        bullets: [
          '심장 스텐트 안의 혈전을 막아줍니다.',
          '의사 상의 없이 절대 임의로 중단하지 마세요.',
        ],
      },
      {
        id: 'g4',
        term: '맥박 확인',
        bullets: [
          '일부 혈압·심장약은 맥박을 느리게 합니다.',
          '병원에 안전한 기준 맥박수를 물어보세요.',
        ],
      },
    ],
  },
};

export const zh: TranslationDictionary = {
  code: 'zh',
  nativeName: '中文',
  englishName: 'Mandarin Chinese',
  brandName: 'CareBridge AI',
  languageLabel: '语言',
  searchLanguage: '搜索 26 种语言…',
  pauseAnimation: '暂停动画',
  resumeAnimation: '播放动画',
  backToHome: '首页',
  safetyBadge: '仅用于整理与清晰说明 — 非医疗建议',
  safetyShort: '请务必对照原始出院单或向医生、药师核对剂量。',
  home: {
    sentence: '将复杂的医院出院单转化为清晰的每日居家步骤',
    cta: '进入照护计划',
    caption: '简单直观的居家康复支持',
  },
  aboutLabel: '功能简介',
  patientChip: '示例 · Ramesh Nair（居家第 3 天）',
  features: {
    reader: {
      navLabel: '读取摘要',
      title: '读取出院摘要',
      aboutTwoSentences:
        '把医院记录整理成清晰清单。上传或粘贴文字，核对原件后保存。',
    },
    medicines: {
      navLabel: '用药计划',
      title: '每日用药计划',
      aboutTwoSentences:
        '按早、中、晚分组展示药片。每次服药后点击“已服用”。',
    },
    checkups: {
      navLabel: '预警与复诊',
      title: '预警症状与复诊',
      aboutTwoSentences:
        '列出需立即就医的信号及后续复查。完成后请点击打卡。',
    },
    family: {
      navLabel: '家人共享',
      title: '与家人共享',
      aboutTwoSentences:
        '将今日服药与复诊汇成简短摘要。点击“复制更新”即可发给家人。',
    },
    ask: {
      navLabel: '提问解答',
      title: '医学词汇简明解答',
      aboutTwoSentences:
        '用两句大白话解释常见医院用词。点击词条或输入问题即可查看。',
    },
  },
  reader: {
    uploadBtn: '上传文件',
    pastePlaceholder: '在此粘贴出院单中的一句说明…',
    simplifyBtn: '简化说明',
    viewOriginalBtn: '查看原始出院单',
    hideOriginalBtn: '隐藏原始出院单',
    originalSample:
      '示例出院单：\n• 氯吡格雷 75mg 早餐后一次\n• 阿司匹林 75mg 午餐后一次\n• 阿托伐他汀 40mg 睡前一次\n• 美托洛尔 25mg 早晨（服前测脉搏 — 请问医生标准）\n• 12月15日复诊前空腹抽血',
    unclearTag: '请向医生确认',
    confirmCheck: '我已对照原始医院文件核对以上内容',
    saveBtn: '保存到用药计划',
    savedToast: '已保存到用药计划！',
    addedTag: '已添加',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: '阿司匹林 75 mg',
        shortRule: '午餐后 1 片 · 保持血液顺畅',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: '美托洛尔 25 mg',
        shortRule: '早晨 1 片 · 服前请先测脉搏',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: '早晨',
    afternoon: '中午',
    night: '晚上',
    takenCountLabel: '今日已服',
    markTaken: '标记已服',
    takenTag: '已服用',
    doctorCheckTag: '确认剂量',
    noneLabel: '此时段暂无药物',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: '氯吡格雷 75 mg',
        shortRule: '早餐后 · 保护心脏支架',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: '阿托伐他汀 40 mg',
        shortRule: '睡前 · 降低胆固醇',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: '立即联系医生',
    normalTag: '正常恢复',
    callDoctorTitle: '出现以下情况请立即联系医生',
    normalTitle: '常见恢复表现',
    warningSigns: [
      '休息时仍感到胸闷或胸痛',
      '突发呼吸困难或明显头晕',
      '手腕穿刺处出血、红肿或发热',
    ],
    normalSigns: [
      '第一周出现轻微乏力',
      '手腕小块淤青逐渐消退',
    ],
    upcomingTitle: '即将进行的检查与复诊',
    markDone: '完成',
    doneTag: '已完成',
    items: [
      {
        id: 'c-1',
        title: '空腹血液检查',
        whenLabel: '明天 · 上午 7:30',
        prepTip: '抽血前 12 小时仅可喝白水',
        done: false,
      },
      {
        id: 'c-2',
        title: '心内科门诊复查',
        whenLabel: '12月15日 · 上午 10:30',
        prepTip: '请携带化验单与出院资料',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: '患者',
    caregiverLabel: '家庭照护人',
    takenLabel: '已服药物',
    nextVisitLabel: '下次复查',
    copyBtn: '复制家人通知',
    copiedTag: '已复制！',
    shareHeader: 'CareBridge 今日同步 — Ramesh Nair',
  },
  ask: {
    placeholder: '输入医学词汇（如 OD、空腹）…',
    tapPrompt: '点击词汇查看 2 条简明解释：',
    fallbackBullets: [
      '快速词库中暂未收录此词。',
      '请携带原件向医生或药师确认。',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 每日一次，BD = 每日两次。',
          'HS = 晚上临睡前服用。',
        ],
      },
      {
        id: 'g2',
        term: '空腹检查',
        bullets: [
          '抽血前 12 小时不吃食物、牛奶或茶。',
          '通常可饮用少量白开水。',
        ],
      },
      {
        id: 'g3',
        term: '抗血小板药',
        bullets: [
          '防止心脏支架内形成血栓。',
          '切勿未经心内科医生同意自行停药。',
        ],
      },
      {
        id: 'g4',
        term: '测量脉搏',
        bullets: [
          '部分心脏药物会让心跳变慢。',
          '请向医院确认您的安全心率下限。',
        ],
      },
    ],
  },
};
