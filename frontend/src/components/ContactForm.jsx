import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { site } from '../config/site.js';
import { enquiryGroups } from '../data/compliance.js';

const serviceOptions = enquiryGroups.flatMap((g) => g.options);
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.replace(/\D/g, '').length < 9) e.phone = 'Please enter a valid phone number.';
  if (!v.service) e.service = 'Please choose a service.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  if (!v.consent) e.consent = 'Please confirm you agree to the privacy policy.';
  return e;
}

function Field({ id, label, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label} {required && <span className="text-brand" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-brand" data-testid={`error-${id}`}>{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [params] = useSearchParams();
  const preset = serviceOptions.some((o) => o.value === params.get('service')) ? params.get('service') : '';
  const [values, setValues] = useState({ name: '', company: '', email: '', phone: '+971 ', service: '', message: '', consent: false, botcheck: false });
  // Applied after load so the pre-rendered HTML and the first client render match.
  useEffect(() => {
    if (preset) setValues((v) => (v.service ? v : { ...v, service: preset }));
  }, [preset]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });
  const cls = (k) => `field ${errors[k] ? 'field-error' : ''}`;

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    if (values.botcheck) {
      setStatus('success');
      return;
    }
    if (!site.web3formsAccessKey || site.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error');
      setErrorMsg('The enquiry form is not connected yet (missing Web3Forms access key). Please contact us by phone, WhatsApp or email instead.');
      return;
    }
    setStatus('sending');
    const serviceLabel = serviceOptions.find((o) => o.value === values.service)?.label ?? values.service;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsAccessKey,
          subject: `New website enquiry: ${serviceLabel}`,
          from_name: `${site.name} website`,
          name: values.name.trim(),
          company: values.company.trim() || '-',
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: serviceLabel,
          message: values.message.trim(),
          botcheck: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) throw new Error(data?.message || 'Submission failed');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Sorry, your message could not be sent. Please try again or contact us by phone, WhatsApp or email.');
    }
  }

  if (status === 'success') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-navy/[0.07] bg-white p-8 shadow-lift sm:p-12" role="status" data-testid="contact-success">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50/50"><CheckCircle2 className="h-9 w-9 text-green-600" aria-hidden="true" /></span>
        <h2 className="mt-7 text-2xl font-extrabold sm:text-3xl">Thank you – we’ve received your enquiry</h2>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-body">A member of our team will review your message and get back to you shortly. If your matter is urgent, please call or WhatsApp us.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {['We review your enquiry', 'We contact you to discuss', 'You receive a written quote'].map((t, i) => (
            <li key={t} className="rounded-xl bg-mist p-4 text-sm font-semibold text-navy"><span className="mb-2 block font-heading text-brand">0{i + 1}</span>{t}</li>
          ))}
        </ol>
        <button type="button" className="btn-outline mt-8" onClick={() => { setValues((v) => ({ ...v, message: '' })); setStatus('idle'); }} data-testid="contact-send-another">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-navy/[0.07] bg-white p-6 shadow-lift sm:p-10" data-testid="contact-form">
      <div>
        <h2 className="text-2xl font-extrabold">Send us an enquiry</h2>
        <p className="mt-2 text-[15px] text-body">Fields marked <span className="text-brand">*</span> are required.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name} required>
          <input id="name" name="name" autoComplete="name" className={cls('name')} value={values.name} onChange={set('name')} {...aria('name')} data-testid="contact-name-input" />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" className={cls('company')} value={values.company} onChange={set('company')} data-testid="contact-company-input" />
        </Field>
        <Field id="email" label="Email" error={errors.email} required>
          <input id="email" name="email" type="email" autoComplete="email" className={cls('email')} value={values.email} onChange={set('email')} {...aria('email')} data-testid="contact-email-input" />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone} required>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={cls('phone')} value={values.phone} onChange={set('phone')} {...aria('phone')} data-testid="contact-phone-input" />
        </Field>
      </div>
      <Field id="service" label="Service of interest" error={errors.service} required>
        <select id="service" name="service" className={cls('service')} value={values.service} onChange={set('service')} {...aria('service')} data-testid="contact-service-select">
          <option value="">Select a service</option>
          {enquiryGroups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field id="message" label="How can we help?" error={errors.message} required>
        <textarea id="message" name="message" rows={5} className={cls('message')} value={values.message} onChange={set('message')} {...aria('message')} data-testid="contact-message-input" />
      </Field>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" checked={values.botcheck} onChange={set('botcheck')} />

      <div>
        <label className="flex items-start gap-3 text-sm text-body">
          <input id="consent" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 rounded border-navy/30 accent-[#11203A]" checked={values.consent} onChange={set('consent')} {...aria('consent')} data-testid="contact-consent-checkbox" />
          <span>I agree that BizWing may use the details I have provided to respond to my enquiry, as described in the <Link to="/privacy-policy" className="font-semibold text-navy underline underline-offset-2 hover:text-brand">Privacy Policy</Link>.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1.5 text-sm text-brand" data-testid="error-consent">{errors.consent}</p>}
      </div>

      {status === 'error' && (
        <div className="flex gap-3 rounded-[10px] border border-brand/30 bg-brand/[0.06] p-4 text-sm text-navy" role="alert" data-testid="contact-error">
          <AlertCircle className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {errorMsg}
        </div>
      )}

      <button type="submit" className="btn-primary w-full px-8 py-3.5 sm:w-auto" disabled={status === 'sending'} data-testid="contact-submit-button">
        {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send enquiry <Send className="h-4 w-4" /></>}
      </button>
    </form>
  );
}
