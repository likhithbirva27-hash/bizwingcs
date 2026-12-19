import { Seo } from '../components/Seo.jsx';
import { LegalPage } from '../components/LegalPage.jsx';
import { pageMeta } from '../data/seo.js';
import { site } from '../config/site.js';

const sections = [
  { h: '1. Who we are', p: [`This website is operated by ${site.legalName} (“BizWing”, “we”, “us”), Trade Licence No. ${site.tradeLicence}, ${site.address}. This policy explains how we handle personal information collected through this website.`] },
  { h: '2. Information we collect', p: ['We collect information you choose to give us, for example when you submit an enquiry form or contact us by phone, WhatsApp or email:', ['Your name and company name', 'Email address and phone number', 'The service you are interested in and the content of your message'], 'Like most websites, our hosting provider may also record basic technical information such as IP address, browser type and pages visited for security and performance purposes.'] },
  { h: '3. How we use your information', p: [['To respond to your enquiry and provide information about our services', 'To prepare proposals and deliver services you request', 'To meet our legal, regulatory and record-keeping obligations', 'To keep the website secure and working properly'], 'We do not sell your personal information, and we do not use it for unrelated marketing without your consent.'] },
  { h: '4. Legal basis', p: ['We process personal information where it is necessary to respond to your request or perform a contract with you, where we have a legitimate business interest, where we must comply with a legal obligation, or where you have given consent. We aim to handle personal data in line with applicable UAE data protection law, including Federal Decree-Law No. 45 of 2021 and any free zone data protection rules that apply to us.'] },
  { h: '5. Sharing your information', p: ['We share information only where needed, for example with:', ['Service providers who help us operate the website and deliver enquiry emails (such as our form-handling and hosting providers)', 'Government authorities, free zones and other parties where required to deliver a service you have requested', 'Regulators, law enforcement or other parties where required by law'], 'Some service providers may process data outside the UAE. Where this happens we take reasonable steps to make sure your information is protected.'] },
  { h: '6. Data retention', p: ['We keep enquiry information only for as long as necessary for the purposes described above, or as required by law, and then delete or anonymise it.'] },
  { h: '7. Security', p: ['We use reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.'] },
  { h: '8. Your rights', p: ['Subject to applicable law, you may ask to access, correct or delete your personal information, object to or restrict certain processing, or withdraw consent. To make a request, contact us using the details below.'] },
  { h: '9. Cookies', p: ['This website does not use advertising or tracking cookies. If we add analytics or similar tools in future, we will update this policy and, where required, ask for your consent.'] },
  { h: '10. Changes to this policy', p: ['We may update this policy from time to time. The latest version will always be available on this page.'] },
  { h: '11. Contact us', p: [`For any privacy questions please email ${site.email} or call ${site.phone}.`] },
];

export default function Privacy() {
  return (
    <>
      <Seo page={pageMeta.privacy} />
      <LegalPage title="Privacy Policy" updated="[DATE]" sections={sections} />
    </>
  );
}
