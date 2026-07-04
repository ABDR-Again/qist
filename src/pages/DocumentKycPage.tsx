import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  CloudUpload,
  FilePlus2,
  FileText,
  Loader2,
  ShieldCheck,
} from 'lucide-react'
import Badge, { type BadgeTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { DOCUMENTS, KYC_CHECKLIST, MOCK_CUSTOMER } from '../data/mockCases'
import { initials } from '../lib/format'
import { documentStatusLabel } from '../lib/labels'
import { useApp } from '../state'
import type { DocumentStatus } from '../types'

const STATUS_TONES: Record<DocumentStatus, BadgeTone> = {
  Verified: 'success',
  'Needs Review': 'warning',
  Pending: 'info',
  Missing: 'danger',
}

export default function DocumentKycPage() {
  const { navigate, toast } = useApp()
  const [docs, setDocs] = useState(DOCUMENTS)
  const [verifying, setVerifying] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const verified = docs.filter((d) => d.status === 'Verified').length
  const compliance = Math.round((verified / docs.length) * 100) + 3

  const verifyDoc = (id: string) => {
    setVerifying(id)
    window.setTimeout(() => {
      setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, status: 'Verified', meta: `${d.meta} · تم التحقق الآن` } : d)))
      setVerifying(null)
      toast('تم التحقق من كشف الحساب مقابل الدخل المعلن (تجريبي).')
    }, 1000)
  }

  const mockUpload = () => toast('تم استلام المستند وإدراجه للتحقق (تجريبي).', 'info')

  return (
    <div className="space-y-6">
      <Card className="anim-rise" pad="p-5">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
            {initials(MOCK_CUSTOMER.name)}
          </span>
          <div>
            <p className="font-semibold text-ink">{MOCK_CUSTOMER.name}</p>
            <p className="text-xs font-light text-muted">
              {MOCK_CUSTOMER.id} · CASE-2101 · تاريخ الطلب {MOCK_CUSTOMER.appliedDate}
            </p>
          </div>
          <Badge tone="warning" dot className="mr-auto">
            {docs.length - verified} مستندات متبقية
          </Badge>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <button
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(false)
              mockUpload()
            }}
            onClick={mockUpload}
            className={`anim-rise flex w-full flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed px-6 py-10 transition-all duration-200 ${
              dragOver ? 'border-teal bg-mint/70' : 'border-line bg-white hover:border-teal/50 hover:bg-mint/40'
            }`}
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal-dark transition-transform duration-200 ${dragOver ? 'scale-110' : ''}`}>
              <CloudUpload size={22} />
            </span>
            <p className="text-sm font-semibold text-ink">اسحب الملفات هنا أو انقر للرفع</p>
            <p className="text-xs font-light text-muted">PDF أو JPG أو PNG · حتى 10 MB · تجريبي فقط ولا يتم التخزين</p>
          </button>

          <div className="stagger grid gap-3 sm:grid-cols-2">
            {docs.map((doc) => (
              <Card key={doc.id} hover pad="p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-page text-muted">
                    <FileText size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-ink">{doc.name}</p>
                      <Badge tone={STATUS_TONES[doc.status]}>{documentStatusLabel(doc.status)}</Badge>
                    </div>
                    <p className="mt-1 text-xs font-light leading-relaxed text-muted">{doc.meta}</p>
                    {doc.status === 'Needs Review' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-2.5"
                        icon={verifying === doc.id ? <Loader2 size={14} className="animate-spin" /> : <ShieldCheck size={14} />}
                        disabled={verifying === doc.id}
                        onClick={() => verifyDoc(doc.id)}
                      >
                        {verifying === doc.id ? 'جارٍ التحقق...' : 'تحقق من الملف'}
                      </Button>
                    )}
                    {doc.status === 'Missing' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-2.5"
                        icon={<FilePlus2 size={14} />}
                        onClick={() => toast('تم إرسال الطلب إلى العميل عبر الرسائل والبريد (تجريبي).', 'info')}
                      >
                        طلبه من العميل
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Card title="درجة الالتزام" className="anim-slide-right">
            <p className="text-4xl font-semibold text-teal-dark">{compliance}%</p>
            <div className="mt-3">
              <ProgressBar value={compliance} />
            </div>
            <p className="mt-2.5 text-xs font-light leading-relaxed text-muted">
              تم التحقق من {verified} من {docs.length} مستندات. التحقق من العنوان هو بند KYC المفتوح الوحيد.
            </p>
          </Card>

          <Card title="قائمة تحقق KYC" className="anim-slide-right">
            <ul className="space-y-2.5">
              {KYC_CHECKLIST.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-ink">
                  {item.done ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success" />
                  ) : (
                    <Circle size={16} className="mt-0.5 shrink-0 text-muted/50" />
                  )}
                  <span className={item.done ? '' : 'text-muted'}>{item.label}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="ملخص المستندات" className="anim-slide-right">
            <dl className="space-y-2.5 text-sm">
              {(['Verified', 'Needs Review', 'Pending', 'Missing'] as DocumentStatus[]).map((status) => (
                <div key={status} className="flex items-center justify-between">
                  <dt className="font-light text-muted">{documentStatusLabel(status)}</dt>
                  <dd>
                    <Badge tone={STATUS_TONES[status]}>{docs.filter((d) => d.status === status).length}</Badge>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 space-y-2.5 border-t border-line pt-4">
              <Button
                size="sm"
                variant="secondary"
                full
                onClick={() => toast('تم إرسال تذكير لكل المستندات المتبقية (تجريبي).', 'info')}
              >
                طلب مستندات إضافية
              </Button>
              <Button size="sm" full iconRight={<ArrowRight size={14} />} onClick={() => navigate('dashboard')}>
                المتابعة إلى القرار
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
