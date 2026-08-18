import React from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';
import type { Certification } from '../../types/resume';

interface CertificationsFormProps {
  certifications: Certification[];
  onChange: (certs: Certification[]) => void;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({
  certifications,
  onChange
}) => {
  const handleAdd = () => {
    const newCert: Certification = {
      id: 'cert-' + Date.now(),
      name: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      credentialUrl: ''
    };
    onChange([...certifications, newCert]);
  };

  const handleRemove = (id: string) => {
    onChange(certifications.filter(c => c.id !== id));
  };

  const handleUpdate = (id: string, field: keyof Certification, value: any) => {
    onChange(
      certifications.map(c => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-rose-400" />
          <span>Certifications & Credentials ({certifications.length})</span>
        </h3>
        <button
          onClick={handleAdd}
          className="text-xs px-3 py-1.5 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/30 flex items-center gap-1 font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Certification</span>
        </button>
      </div>

      <div className="space-y-4">
        {certifications.map((cert, idx) => (
          <div key={cert.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-700/50 pb-2">
              <span className="text-xs font-bold text-slate-300">Certification #{idx + 1}</span>
              <button
                onClick={() => handleRemove(cert.id)}
                className="text-slate-400 hover:text-rose-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Certification Name</label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) => handleUpdate(cert.id, 'name', e.target.value)}
                  placeholder="e.g. AWS Certified Solutions Architect"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Issuer / Organization</label>
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => handleUpdate(cert.id, 'issuer', e.target.value)}
                  placeholder="e.g. Amazon Web Services, Scrum Alliance"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Issue Date</label>
                <input
                  type="month"
                  value={cert.issueDate}
                  onChange={(e) => handleUpdate(cert.id, 'issueDate', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Verification URL (Optional)</label>
                <input
                  type="text"
                  value={cert.credentialUrl || ''}
                  onChange={(e) => handleUpdate(cert.id, 'credentialUrl', e.target.value)}
                  placeholder="https://credential-link.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
