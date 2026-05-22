import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Copy, Check } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { certificatesAPI } from '../services/api';
import { cardHover } from '../lib/motion';

function CertCard({ cert }) {
  const [copied, setCopied] = useState(false);
  const copyCode = async () => {
    await navigator.clipboard.writeText(cert.certificate_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.article {...cardHover} className="ui-card ui-card-padded relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary-muted)] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="relative text-center">
        <Award className="w-12 h-12 text-[var(--primary)] mx-auto mb-4" strokeWidth={1.5} />
        <p className="text-overline">Certificate of completion</p>
        <h3 className="text-h1 mt-3">{cert.course_title}</h3>
        <p className="text-body mt-2">
          Awarded to <span className="font-medium text-[var(--text)]">{cert.full_name}</span>
        </p>
        <button
          type="button"
          onClick={copyCode}
          className="text-caption font-mono mt-4 px-3 py-1.5 rounded-[var(--radius)] bg-[var(--bg-subtle)] border border-[var(--border)] inline-flex items-center gap-2 hover:bg-[var(--surface-hover)] cursor-pointer"
        >
          {cert.certificate_code}
          {copied ? <Check className="w-3.5 h-3.5 text-[var(--success)]" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
        <p className="text-caption mt-2">
          {new Date(cert.issued_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
        </p>
      </div>
    </motion.article>
  );
}

export default function Certificates() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    certificatesAPI.list().then((r) => setCerts(r.data)).catch(() => {});
  }, []);

  return (
    <AppShell>
      <PageContainer>
        <PageHeader
          title="Certificates"
          description="Your earned credentials for completed courses."
          breadcrumbs={[{ label: 'Learn', to: '/certificates' }, { label: 'Certificates' }]}
        />

        {certs.length === 0 ? (
          <div className="ui-card">
            <EmptyState
              icon={Award}
              title="No certificates yet"
              description="Complete a course 100% to earn your first certificate."
              actionLabel="Browse courses"
              actionTo="/courses"
            />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {certs.map((cert) => <CertCard key={cert.id} cert={cert} />)}
          </div>
        )}
      </PageContainer>
    </AppShell>
  );
}
