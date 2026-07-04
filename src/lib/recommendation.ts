import type { RasedStatus, Recommendation, RecommendationCheck, RiskLevel } from '../types'
import { DEFAULT_REVIEW_THRESHOLD } from './qist'
import { pct } from './format'
import { rasedLabel, riskLabel } from './labels'

export interface RecommendationInput {
  score: number
  riskLevel: RiskLevel
  rasedStatus: RasedStatus
  maxDeviation: number
  threshold?: number
}

export function getRecommendation(input: RecommendationInput): Recommendation {
  const { score, riskLevel, rasedStatus, maxDeviation } = input
  const threshold = input.threshold ?? DEFAULT_REVIEW_THRESHOLD

  const deviationOk = maxDeviation <= threshold
  const riskLowBand = riskLevel === 'Low' || riskLevel === 'Moderate-Low'
  const riskHighBand = riskLevel === 'Moderate-High' || riskLevel === 'High'

  const checks: RecommendationCheck[] = [
    { label: 'درجة الوعي 75 أو أعلى', pass: score >= 75 },
    { label: 'مستوى المخاطر ضمن منخفض / متوسط منخفض', pass: riskLowBand },
    { label: `انحراف قسط عند ${pct(threshold, 0)} أو أقل`, pass: deviationOk },
    { label: 'حالة اتساق راصد واضحة', pass: rasedStatus === 'Clear' },
  ]

  if (score < 40 && riskLevel === 'High' && rasedStatus === 'Alert') {
    return {
      decision: 'Not Recommended',
      checks,
      explanation:
        `درجة الوعي ${score}/100 أقل من الحد الأدنى، ومستوى المخاطر مرتفع، كما رفع راصد تنبيهًا بشأن الاتساق. ` +
        'الملف المجمع لا يدعم حاليًا عرض تمويل مسؤول. يوصى بمسار توعية مالية موجه قبل إعادة التقييم.',
    }
  }

  if (!deviationOk || rasedStatus === 'Alert' || riskHighBand) {
    const reasons: string[] = []
    if (!deviationOk) {
      reasons.push(
        `انحراف الحصة العادلة في قسط (${pct(maxDeviation)}) يتجاوز حد المراجعة ${pct(threshold, 0)}`,
      )
    }
    if (rasedStatus === 'Alert') reasons.push('راصد رفع تنبيهًا بشأن الاتساق')
    if (riskHighBand) reasons.push(`مستوى المخاطر مصنف كـ ${riskLabel(riskLevel)}`)

    return {
      decision: 'Manual Review Required',
      checks,
      explanation:
        `تم توجيه هذه الحالة إلى مسؤول الائتمان لأن ${reasons.join(' و')}. ` +
        'قد يبقى ملف العميل سليمًا، لكن المراجعة تحمي العميل والبنك عبر إعادة فحص التسعير والتوزيع والاتساق قبل إصدار الشروط.',
    }
  }

  if (score >= 75 && riskLowBand && deviationOk && rasedStatus === 'Clear') {
    return {
      decision: 'Approve',
      checks,
      explanation:
        'يُظهر العميل سلوك سداد قويًا واستقرارًا في الدخل. ' +
        'توزيع قسط يقع ضمن حدود الانحراف المقبولة مقارنة بالتقسيم التقليدي، مما يدعم توصية موافقة عادلة وشفافة.',
    }
  }

  if (
    ((score >= 60 && score <= 74) || riskLevel === 'Moderate') &&
    deviationOk &&
    (rasedStatus === 'Clear' || rasedStatus === 'Watch')
  ) {
    return {
      decision: 'Approve with Adjusted Terms',
      checks,
      explanation:
        `درجة الوعي ${score}/100 ومستوى المخاطر ${riskLabel(riskLevel)} يدعمان التمويل بشروط معدلة، مثل مبلغ أصغر أو مدة أقصر أو حد تدريجي. ` +
        `انحراف قسط ${pct(maxDeviation)} ضمن حد ${pct(threshold, 0)}، لذلك يبقى التوزيع المقترح عادلًا.`,
    }
  }

  return {
    decision: 'Manual Review Required',
    checks,
    explanation:
      `لا يتطابق الملف بوضوح مع نطاق موافقة آلية (الدرجة ${score}/100، المخاطر ${riskLabel(riskLevel)}، راصد ${rasedLabel(rasedStatus)}). ` +
      'توجيه الحالة إلى مسؤول ائتمان لفحص بشري قصير يحافظ على عدالة القرار وقابليته للتفسير.',
  }
}
