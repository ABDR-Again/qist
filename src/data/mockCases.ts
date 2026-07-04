import type { AlertItem, CaseRecord, DocumentRecord } from '../types'
import { CUSTOMER_LOCATION, CUSTOMER_NAME } from '../lib/labels'

export const MOCK_CUSTOMER = {
  name: CUSTOMER_NAME,
  id: 'CUST-009872',
  segment: 'موظف براتب',
  income: 'SAR 4,800 / شهريًا',
  location: CUSTOMER_LOCATION,
  employer: 'شركة الرياض للأنظمة',
  tenureAtEmployer: '4 سنوات وشهران',
  cnic: 'هوية سعودية 1020-••••••-3',
  phone: '+966 50 ••• ••41',
  email: 'ohtman.saeed@example.sa',
  appliedDate: '18 يونيو 2026',
  requestedAmount: 1_000_000,
  requestedTenureMonths: 36,
}

export const CASES: CaseRecord[] = [
  { id: 'CASE-2101', customer: CUSTOMER_NAME, score: 84, riskLevel: 'Moderate-Low', qistDeviation: 0.143, rased: 'Clear', stage: 'مراجعة القرار', reviewState: 'Manual Review' },
  { id: 'CASE-2102', customer: CUSTOMER_NAME, score: 91, riskLevel: 'Low', qistDeviation: 0.062, rased: 'Clear', stage: 'قبول العرض', reviewState: 'Approved' },
  { id: 'CASE-2103', customer: CUSTOMER_NAME, score: 58, riskLevel: 'Moderate', qistDeviation: 0.098, rased: 'Watch', stage: 'المستندات', reviewState: 'In Progress' },
  { id: 'CASE-2104', customer: CUSTOMER_NAME, score: 88, riskLevel: 'Low', qistDeviation: 0.041, rased: 'Clear', stage: 'إرسال العرض', reviewState: 'Approved' },
  { id: 'CASE-2105', customer: CUSTOMER_NAME, score: 47, riskLevel: 'Moderate-High', qistDeviation: 0.112, rased: 'Watch', stage: 'المحاكاة', reviewState: 'Manual Review' },
  { id: 'CASE-2106', customer: CUSTOMER_NAME, score: 76, riskLevel: 'Moderate-Low', qistDeviation: 0.075, rased: 'Clear', stage: 'تشغيل قسط', reviewState: 'In Progress' },
  { id: 'CASE-2107', customer: CUSTOMER_NAME, score: 35, riskLevel: 'High', qistDeviation: 0.189, rased: 'Alert', stage: 'مراجعة', reviewState: 'Declined' },
  { id: 'CASE-2108', customer: CUSTOMER_NAME, score: 69, riskLevel: 'Moderate', qistDeviation: 0.128, rased: 'Clear', stage: 'مراجعة القرار', reviewState: 'Manual Review' },
  { id: 'CASE-2109', customer: CUSTOMER_NAME, score: 81, riskLevel: 'Moderate-Low', qistDeviation: 0.059, rased: 'Clear', stage: 'إرسال العرض', reviewState: 'Approved' },
  { id: 'CASE-2110', customer: CUSTOMER_NAME, score: 73, riskLevel: 'Moderate-Low', qistDeviation: 0.084, rased: 'Watch', stage: 'المراقبة', reviewState: 'Closed' },
]

export const CASE_TABS = ['All Cases', 'In Progress', 'Manual Review', 'Approved', 'Declined', 'Closed'] as const

export const ALERTS: AlertItem[] = [
  { id: 'AL-01', severity: 'High', source: 'Qist', title: 'انحراف الحصة العادلة في قسط أعلى من الحد', detail: 'CASE-2101 · حصة البنك تنحرف 14.3% مقابل حد المراجعة 12%.', time: 'منذ 12 دقيقة' },
  { id: 'AL-02', severity: 'High', source: 'Rased', title: 'تم اكتشاف احتمال عدم اتساق', detail: 'CASE-2107 · نمط الإنفاق المعلن لا يطابق السلوك المرصود.', time: 'منذ 38 دقيقة' },
  { id: 'AL-03', severity: 'Medium', source: 'Reviews', title: 'يوصى بمراجعة يدوية', detail: 'CASE-2108 · الانحراف 12.8% أعلى قليلًا من حد المراجعة.', time: 'منذ ساعة' },
  { id: 'AL-04', severity: 'Info', source: 'Reviews', title: 'تمت الموافقة على الحالة', detail: `CASE-2104 · ${CUSTOMER_NAME} تمت الموافقة عليه بشروط قياسية.`, time: 'منذ ساعتين' },
  { id: 'AL-05', severity: 'Medium', source: 'Rased', title: 'تحديث مراقبة متاح', detail: 'CASE-2110 · تمت إعادة تحديث المطابقة السلوكية بعد بيانات كشف جديدة.', time: 'منذ 3 ساعات' },
  { id: 'AL-06', severity: 'Low', source: 'Tasks', title: 'تم رفع مستند', detail: 'CASE-2103 · تم استلام تعريف الراتب، بانتظار التحقق.', time: 'منذ 4 ساعات' },
  { id: 'AL-07', severity: 'Low', source: 'Tasks', title: 'تمت جدولة اتصال المستشار', detail: `CASE-2109 · ${CUSTOMER_NAME} طلب اتصالًا حول شروط العرض.`, time: 'أمس' },
  { id: 'AL-08', severity: 'Info', source: 'Qist', title: 'اكتمل تشغيل محرك قسط', detail: 'CASE-2106 · التوزيع ضمن الحد (7.5%). لا يلزم إجراء.', time: 'أمس' },
]

export const ALERT_TABS = ['All', 'Qist', 'Rased', 'Reviews', 'Tasks'] as const

export const DOCUMENTS: DocumentRecord[] = [
  { id: 'DOC-1', name: 'الهوية الوطنية', status: 'Verified', meta: 'تم الرفع 18 يونيو · 1.2 MB · التحقق من الهوية ناجح' },
  { id: 'DOC-2', name: 'تعريف الراتب', status: 'Verified', meta: 'تم الرفع 18 يونيو · 240 KB · يطابق الدخل المعلن' },
  { id: 'DOC-3', name: 'كشف الحساب البنكي', status: 'Needs Review', meta: 'تم الرفع 19 يونيو · 3.4 MB · كشف 6 أشهر' },
  { id: 'DOC-4', name: 'مستندات العمل', status: 'Pending', meta: 'غير منطبق لشريحة الموظفين براتب، اختياري' },
  { id: 'DOC-5', name: 'نموذج الطلب الموقع', status: 'Verified', meta: 'تم الرفع 18 يونيو · 620 KB · التوقيع الإلكتروني صالح' },
  { id: 'DOC-6', name: 'مستندات إضافية', status: 'Missing', meta: 'مطلوب فاتورة خدمات أو إثبات عنوان' },
]

export const KYC_CHECKLIST = [
  { label: 'تم التحقق من الهوية عبر قاعدة البيانات الوطنية', done: true },
  { label: 'تمت مطابقة العمل والدخل', done: true },
  { label: 'تم فحص العقوبات وقوائم المراقبة', done: true },
  { label: 'التحقق من العنوان', done: false },
  { label: 'إقرار مصدر الأموال', done: true },
]

export const RECENT_ACTIVITY = [
  { title: 'اكتملت المحاكاة', detail: `تم توليد درجة الوعي المالي لـ ${CUSTOMER_NAME}.`, time: 'منذ 24 دقيقة' },
  { title: 'فحص راصد قبل التمويل', detail: 'الإجابات متسقة، الحالة واضحة.', time: 'منذ 22 دقيقة' },
  { title: 'تمت صياغة المعاملة', detail: 'SAR 1,000,000 · تقسيم رأس المال 40 / 60 · عائد متوقع 14.5%.', time: 'منذ 10 دقائق' },
  { title: 'تشغيل محرك قسط', detail: 'تم احتساب توزيع الحصة العادلة عبر جميع الائتلافات الستة.', time: 'منذ دقيقتين' },
]

export const CASE_TIMELINE = [
  { title: 'تم استلام الطلب', time: '18 يونيو 2026 · 10:12', done: true },
  { title: 'اكتملت المحاكاة، الدرجة 84', time: '18 يونيو 2026 · 10:41', done: true },
  { title: 'تم رفع المستندات (5 من 6)', time: '19 يونيو 2026 · 09:05', done: true },
  { title: 'تم تشغيل محرك قسط، الانحراف 14.3%', time: '19 يونيو 2026 · 09:22', done: true },
  { title: 'بانتظار مراجعة القرار', time: 'قيد التنفيذ', done: false },
]

export const NEXT_ACTIONS = [
  'حل مراجعة انحراف قسط (أعلى من حد 12%)',
  'طلب إثبات العنوان (مستندات إضافية)',
  'التحقق من كشف الحساب البنكي لمدة 6 أشهر',
  'تأكيد تفضيل مدة التمويل النهائية مع العميل',
]

export const DECLARED_OBSERVED = [
  { metric: 'الإنفاق الشهري', declared: 'SAR 45,000', observed: 'SAR 47,200', match: true },
  { metric: 'عادة الادخار', declared: 'منتظمة (شهريًا)', observed: 'منتظمة في 9 من 10 أشهر', match: true },
  { metric: 'أولوية القسط', declared: 'يدفع أولًا', observed: 'يدفع ضمن نافذة الاستحقاق', match: true },
  { metric: 'الإنفاق الاختياري', declared: 'منخفض', observed: 'ارتفاع في الأسبوع 3 (+9%)', match: false },
]

export const RASED_SIGNALS = [
  { severity: 'Info' as const, title: 'تم إنشاء البصمة الأساسية', detail: 'تم حفظ البصمة الائتمانية السلوكية من المحاكاة.', time: '18 يونيو' },
  { severity: 'Low' as const, title: 'تمت مزامنة بيانات الكشف', detail: 'تم إدخال كشف 6 أشهر للمطابقة السلوكية.', time: '19 يونيو' },
  { severity: 'Medium' as const, title: 'تباين إنفاق في الأسبوع 3', detail: 'الإنفاق الاختياري +9% مقابل النمط المعلن.', time: '26 يونيو' },
  { severity: 'Info' as const, title: 'تم تحديث المطابقة السلوكية', detail: 'المطابقة العامة ثابتة عند 91%.', time: '01 يوليو' },
]

export const ANALYTICS = {
  avgAwareness: 76,
  approvalRate: 0.64,
  manualReviewRate: 0.18,
  avgQistDeviation: 0.094,
  activeMonitored: 42,
  rasedAlerts: 5,
  awarenessTrend: [68, 71, 70, 74, 73, 77, 79, 82],
  approvalsByMonth: [
    { label: 'يناير', value: 34 },
    { label: 'فبراير', value: 41 },
    { label: 'مارس', value: 38 },
    { label: 'أبريل', value: 47 },
    { label: 'مايو', value: 52 },
    { label: 'يونيو', value: 58 },
  ],
  deviationDistribution: [
    { label: 'أقل من 5%', value: 46, color: 'var(--color-teal)' },
    { label: '5-12%', value: 38, color: 'var(--color-gold)' },
    { label: 'أعلى من 12%', value: 16, color: 'var(--color-danger)' },
  ],
  byRiskLevel: [
    { risk: 'Low', cases: 128, avgScore: 88, approval: 0.91 },
    { risk: 'Moderate-Low', cases: 176, avgScore: 78, approval: 0.74 },
    { risk: 'Moderate', cases: 121, avgScore: 63, approval: 0.48 },
    { risk: 'Moderate-High', cases: 64, avgScore: 47, approval: 0.21 },
    { risk: 'High', cases: 31, avgScore: 33, approval: 0.06 },
  ],
  byStage: [
    { stage: 'المحاكاة', cases: 58 },
    { stage: 'المستندات', cases: 44 },
    { stage: 'تشغيل قسط', cases: 37 },
    { stage: 'مراجعة القرار', cases: 29 },
    { stage: 'إرسال العرض', cases: 22 },
    { stage: 'المراقبة', cases: 42 },
  ],
}
