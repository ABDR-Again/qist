import type { Scenario } from '../types'
import { CUSTOMER_NAME } from '../lib/labels'

export const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: 'مصروف غير متوقع',
    situation: `سيارة ${CUSTOMER_NAME} تحتاج إلى إصلاح عاجل بتكلفة SAR 45,000، ولم يكن يتوقع هذا المصروف هذا الشهر. ماذا يجب أن يفعل؟`,
    options: [
      {
        id: 'A',
        text: 'استخدام مدخرات الطوارئ المخصصة لمثل هذه الحالات.',
        scores: { awareness: 88, budgeting: 86, repaymentMindset: 84, riskAwareness: 82, consistency: 84, commitment: 86 },
      },
      {
        id: 'B',
        text: 'دفع المبلغ ببطاقة ائتمانية والتفكير في السداد لاحقًا.',
        scores: { awareness: 46, budgeting: 42, repaymentMindset: 50, riskAwareness: 38, consistency: 52, commitment: 48 },
      },
      {
        id: 'C',
        text: 'تأجيل المصروفات غير الضرورية هذا الشهر لتغطية الإصلاح.',
        scores: { awareness: 80, budgeting: 88, repaymentMindset: 74, riskAwareness: 72, consistency: 78, commitment: 76 },
      },
      {
        id: 'D',
        text: 'اقتراض المبلغ من العائلة أو الأصدقاء.',
        scores: { awareness: 58, budgeting: 54, repaymentMindset: 60, riskAwareness: 56, consistency: 58, commitment: 60 },
      },
    ],
  },
  {
    id: 2,
    title: 'مكافأة سنوية',
    situation: `يحصل ${CUSTOMER_NAME} على مكافأة سنوية تعادل راتب شهر واحد. كيف يجب أن يستخدمها؟`,
    options: [
      {
        id: 'A',
        text: 'تقسيمها: ادخار النصف، وسداد المستحقات القائمة، والاحتفاظ بجزء بسيط للترفيه.',
        scores: { awareness: 84, budgeting: 88, repaymentMindset: 80, riskAwareness: 78, consistency: 82, commitment: 84 },
      },
      {
        id: 'B',
        text: 'ترقية الهاتف ونمط الحياة، فالمكافآت للاستمتاع.',
        scores: { awareness: 34, budgeting: 30, repaymentMindset: 36, riskAwareness: 32, consistency: 40, commitment: 36 },
      },
      {
        id: 'C',
        text: 'استثمارها بالكامل في مشروع صديق يعد بعائد 40%.',
        scores: { awareness: 40, budgeting: 44, repaymentMindset: 42, riskAwareness: 20, consistency: 42, commitment: 40 },
      },
      {
        id: 'D',
        text: 'تركها في الحساب الجاري حتى يقرر لاحقًا.',
        scores: { awareness: 58, budgeting: 56, repaymentMindset: 54, riskAwareness: 60, consistency: 56, commitment: 52 },
      },
    ],
  },
  {
    id: 3,
    title: 'ضغط الميزانية منتصف الشهر',
    situation: `في منتصف الشهر، لاحظ ${CUSTOMER_NAME} أنه أنفق بالفعل 70% من ميزانيته الشهرية. ما أفضل خطوة تالية؟`,
    options: [
      {
        id: 'A',
        text: 'مراجعة المصروفات وتحديد سقف إنفاق لبقية الشهر.',
        scores: { awareness: 82, budgeting: 90, repaymentMindset: 78, riskAwareness: 76, consistency: 84, commitment: 82 },
      },
      {
        id: 'B',
        text: 'الاستمرار كالمعتاد ومحاولة التعديل في الشهر القادم.',
        scores: { awareness: 40, budgeting: 32, repaymentMindset: 42, riskAwareness: 44, consistency: 38, commitment: 40 },
      },
      {
        id: 'C',
        text: 'تغطية الفرق من المدخرات دون تتبع أين يذهب المال.',
        scores: { awareness: 52, budgeting: 44, repaymentMindset: 50, riskAwareness: 48, consistency: 50, commitment: 52 },
      },
      {
        id: 'D',
        text: 'تتبع الإنفاق يوميًا وخفض المشتريات الاختيارية حتى نهاية الشهر.',
        scores: { awareness: 78, budgeting: 86, repaymentMindset: 74, riskAwareness: 72, consistency: 82, commitment: 80 },
      },
    ],
  },
  {
    id: 4,
    title: 'القسط مقابل الالتزام الاجتماعي',
    situation: `لدى ${CUSTOMER_NAME} قسط تمويل مستحق وهدية زفاف لصديق قريب في الأسبوع نفسه. السيولة محدودة. ماذا يجب أن يفعل؟`,
    options: [
      {
        id: 'A',
        text: 'دفع القسط أولًا وتقليل قيمة الهدية.',
        scores: { awareness: 84, budgeting: 78, repaymentMindset: 92, riskAwareness: 80, consistency: 84, commitment: 88 },
      },
      {
        id: 'B',
        text: 'تأجيل القسط بضعة أيام ودفع الهدية أولًا.',
        scores: { awareness: 38, budgeting: 42, repaymentMindset: 26, riskAwareness: 36, consistency: 34, commitment: 32 },
      },
      {
        id: 'C',
        text: 'أخذ تمويل قصير الأجل صغير حتى يستطيع دفع الاثنين براحة.',
        scores: { awareness: 30, budgeting: 34, repaymentMindset: 32, riskAwareness: 18, consistency: 36, commitment: 30 },
      },
      {
        id: 'D',
        text: 'التواصل مع البنك أولًا لمعرفة الخيارات قبل فوات أي التزام.',
        scores: { awareness: 76, budgeting: 68, repaymentMindset: 78, riskAwareness: 70, consistency: 72, commitment: 74 },
      },
    ],
  },
  {
    id: 5,
    title: 'بناء شبكة أمان',
    situation: `يتقاضى ${CUSTOMER_NAME} راتبًا ثابتًا ويريد بناء صندوق طوارئ. أي نهج يجب أن يتبعه؟`,
    options: [
      {
        id: 'A',
        text: 'تحويل 10% تلقائيًا إلى حساب منفصل يوم الراتب قبل الإنفاق.',
        scores: { awareness: 86, budgeting: 88, repaymentMindset: 82, riskAwareness: 80, consistency: 88, commitment: 88 },
      },
      {
        id: 'B',
        text: 'ادخار ما يتبقى في نهاية كل شهر.',
        scores: { awareness: 52, budgeting: 48, repaymentMindset: 50, riskAwareness: 52, consistency: 46, commitment: 50 },
      },
      {
        id: 'C',
        text: 'الاعتماد على جمعية ادخار دورية مع الزملاء.',
        scores: { awareness: 60, budgeting: 62, repaymentMindset: 58, riskAwareness: 54, consistency: 64, commitment: 62 },
      },
      {
        id: 'D',
        text: 'تجاوز صندوق الطوارئ، فبطاقة الائتمان هي الاحتياط للطوارئ.',
        scores: { awareness: 30, budgeting: 28, repaymentMindset: 32, riskAwareness: 22, consistency: 30, commitment: 28 },
      },
    ],
  },
  {
    id: 6,
    title: 'عرض مغر',
    situation: 'تعرض مجموعة واتساب استثمارًا "مضمونًا" بعائد 8% شهريًا دون مخاطر. ماذا يجب أن يفعل العضو؟',
    options: [
      {
        id: 'A',
        text: 'رفض العرض والتحقق من أي مخطط عبر الجهة التنظيمية السعودية قبل الاستثمار.',
        scores: { awareness: 88, budgeting: 74, repaymentMindset: 76, riskAwareness: 94, consistency: 80, commitment: 78 },
      },
      {
        id: 'B',
        text: 'استثمار مبلغ اختبار صغير لمعرفة إن كانت العوائد حقيقية.',
        scores: { awareness: 48, budgeting: 50, repaymentMindset: 46, riskAwareness: 36, consistency: 50, commitment: 46 },
      },
      {
        id: 'C',
        text: 'استثمار معظم المدخرات، فالعوائد الشهرية المضمونة نادرة.',
        scores: { awareness: 18, budgeting: 20, repaymentMindset: 22, riskAwareness: 8, consistency: 24, commitment: 20 },
      },
      {
        id: 'D',
        text: 'سؤال الأصدقاء إن كانوا حصلوا على العائد ثم اتخاذ القرار بناءً على ذلك.',
        scores: { awareness: 44, budgeting: 46, repaymentMindset: 42, riskAwareness: 34, consistency: 46, commitment: 44 },
      },
    ],
  },
  {
    id: 7,
    title: 'انضباط الدخل المتغير',
    situation: `دخل ${CUSTOMER_NAME} يتغير من شهر إلى آخر. كيف يجب أن يتعامل مع أقساط التمويل؟`,
    options: [
      {
        id: 'A',
        text: 'حجز مبلغ القسط أولًا كلما حصل على دخل، داخل حساب احتياطي.',
        scores: { awareness: 82, budgeting: 80, repaymentMindset: 88, riskAwareness: 78, consistency: 90, commitment: 92 },
      },
      {
        id: 'B',
        text: 'الدفع عند وصول مشاريع كبيرة وتجاوز الأشهر الضعيفة.',
        scores: { awareness: 30, budgeting: 28, repaymentMindset: 24, riskAwareness: 30, consistency: 26, commitment: 24 },
      },
      {
        id: 'C',
        text: 'تعيين دفعة تلقائية أصغر وثابتة وزيادتها في الأشهر الجيدة.',
        scores: { awareness: 78, budgeting: 76, repaymentMindset: 84, riskAwareness: 74, consistency: 84, commitment: 86 },
      },
      {
        id: 'D',
        text: 'طلب تغطية الأقساط من الأقارب خلال الأشهر الضعيفة.',
        scores: { awareness: 46, budgeting: 44, repaymentMindset: 48, riskAwareness: 44, consistency: 46, commitment: 48 },
      },
    ],
  },
]

export const DEMO_SELECTION: number[] = [0, 0, 0, 0, 0, 0, 0]

export const MEASURED_DIMENSIONS = [
  { label: 'سلوك الميزانية', detail: 'كيف يتم تخطيط الإنفاق وتعديله' },
  { label: 'الالتزام بالسداد', detail: 'كيف يتم ترتيب الالتزامات حسب الأولوية' },
  { label: 'إدراك المخاطر', detail: 'كيف يتم تقييم العروض والمخاطر' },
  { label: 'الاتساق', detail: 'مدى ثبات نمط السلوك المالي' },
]
