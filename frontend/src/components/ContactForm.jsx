import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { site } from '../config/site.js';
import { services } from '../data/services.js';

const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: 'other', label: 'Other' }];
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
  const [values, setValues] = useState({ name: '', company: '', email: '', phone: '+971 ', service: preset, message: '', consent: false, botcheck: false });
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
      <div className="card flex flex-col items-start gap-4 p-8 sm:p-10" role="status" data-testid="contact-success">
        <CheckCircle2 className="h-12 w-12 text-green-600" aria-hidden="true" />
        <h2 className="text-2xl font-extrabold">Thank you – we’ve received your enquiry</h2>
        <p className="text-[15px] leading-relaxed text-body">A member of our team will get back to you shortly. If your matter is urgent, please call or WhatsApp us.</p>
        <button type="button" className="btn-outline mt-2" onClick={() => { setValues((v) => ({ ...v, message: '' })); setStatus('idle'); }} data-testid="contact-send-another">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-10" data-testid="contact-form">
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
          {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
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
