'use client';

import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { buildEnquiryMessage, type Enquiry } from '@/lib/whatsapp';
import { waLink } from '@/lib/site.config';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';

/**
 * Form permintaan penawaran.
 *
 * Versi sebelumnya meminta sembilan isian: jenis pekerjaan, lingkup, luas area,
 * lokasi, target waktu, nama, email, telepon, dan catatan. Empat di antaranya
 * tidak pernah dibutuhkan untuk membalas:
 *
 *   telepon & email — pesannya tiba lewat akun WhatsApp pengirimnya sendiri,
 *                      jadi MUJ sudah memegang kontaknya begitu chat masuk.
 *   luas & target waktu — keduanya justru ditentukan saat survei; menanyakannya
 *                      di depan memaksa pengunjung menebak, dan tebakan itu
 *                      tidak dipakai siapa pun.
 *
 * Sisanya empat, dan tiap isian masih menentukan jawaban: siapa, pekerjaan apa,
 * di mana, dan apa yang ingin dikerjakan.
 */
export function EnquiryForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.contact.form;

  const emptyForm: Enquiry = { name: '', work: f.workTypes[0], location: '', message: '' };
  const [form, setForm] = useState<Enquiry>(emptyForm);
  const [isSent, setIsSent] = useState(false);

  const update = (field: keyof Enquiry) => (value: string) =>
    setForm((previous) => ({ ...previous, [field]: value }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    /* Jam diambil di sini, di klien, saat tombol ditekan — bukan di server dan
       bukan saat render. Jam server bukan jam pengunjung, dan menghitungnya
       saat render membuat markup server dan klien berbeda. */
    window.open(
      waLink(buildEnquiryMessage(form, new Date().getHours(), locale)),
      '_blank',
      'noopener,noreferrer',
    );
    setIsSent(true);
  };

  if (isSent) {
    const [before, after] = f.sentBody.split('{name}');

    return (
      <div className="enq enq--done">
        <span className="enq__tick">
          <Check size={28} className="stroke-[3px]" />
        </span>
        <h3 className="enq__heading">{f.sentHeading}</h3>
        <p className="enq__sentBody">
          {before}
          <strong className="enq__sentName">{form.name}</strong>
          {after}
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setIsSent(false);
          }}
          className="enq__submit enq__submit--again"
        >
          {f.sentAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="enq">
      <div className="enq__head">
        <h2 className="enq__heading">{f.heading}</h2>
        <p className="enq__intro">{f.intro}</p>
      </div>

      <Field label={f.name}>
        <input
          type="text"
          required
          value={form.name}
          onChange={(event) => update('name')(event.target.value)}
          placeholder={f.placeholderName}
          className="enq__field"
        />
      </Field>

      <Field label={f.work}>
        <select
          required
          value={form.work}
          onChange={(event) => update('work')(event.target.value)}
          className="enq__field"
        >
          {f.workTypes.map((option) => (
            <option key={option} value={option} className="enq__option">
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field label={f.location}>
        <input
          type="text"
          required
          value={form.location}
          onChange={(event) => update('location')(event.target.value)}
          placeholder={f.placeholderLocation}
          className="enq__field"
        />
      </Field>

      <Field label={f.message}>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(event) => update('message')(event.target.value)}
          placeholder={f.placeholderMessage}
          className="enq__field enq__field--area"
        />
      </Field>

      <button type="submit" className="enq__submit">
        <span>{f.submit}</span>
        <Send size={14} />
      </button>

      <p className="enq__note">{f.previewNote}</p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="enq__label">
      <span className="enq__labelText">{label}</span>
      {children}
    </label>
  );
}
