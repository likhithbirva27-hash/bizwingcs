import { Seo } from '../components/Seo.jsx';
import { LegalPage } from '../components/LegalPage.jsx';
import { pageMeta } from '../data/seo.js';
import { site } from '../config/site.js';

const sections = [
  { h: '1. About these terms', p: [`These Terms of Use apply to your use of this website, operated by ${site.legalName} (Trade Licence No. ${site.tradeLicence}). By using the website you agree to these terms. If you do not agree, please do not use the website.`] },
  { h: '2. Information only – not professional advice', p: ['Content on this website is provided for general information only. It is not legal, tax, compliance or other professional advice and should not be relied on as such. Regulations change and every situation is different, so please contact us for advice specific to your circumstances.'] },
  { h: '3. No client relationship', p: ['Using this website or sending us an enquiry does not create a client relationship. A client relationship begins only when we have agreed the scope of work and terms of engagement with you in writing.'] },
  { h: '4. Acceptable use', p: ['You agree not to:', ['Use the website for any unlawful purpose', 'Attempt to gain unauthorised access to the website or its systems', 'Submit false, misleading or malicious information through our forms', 'Copy or reproduce website content for commercial purposes without our permission']] },
  { h: '5. Intellectual property', p: ['The BizWing name, logo, website design and content are owned by or licensed to us and are protected by intellectual property laws. You may view and print pages for personal reference only.'] },
  { h: '6. Third-party links', p: ['The website may link to third-party websites or services such as WhatsApp or Google Maps. We are not responsible for their content or privacy practices.'] },
  { h: '7. Limitation of liability', p: ['We make reasonable efforts to keep website information accurate and up to date but do not guarantee that it is complete, current or error-free. To the extent permitted by law, we are not liable for any loss arising from use of, or reliance on, this website.'] },
  { h: '8. Changes', p: ['We may update these terms at any time. The version published on this page applies from the date it is posted.'] },
  { h: '9. Governing law', p: ['These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai. [Confirm governing law and jurisdiction with your legal adviser, particularly if your licence is issued by a free zone.]'] },
  { h: '10. Contact', p: [`Questions about these terms can be sent to ${site.email}.`] },
];

export default function Terms() {
  return (
    <>
      <Seo page={pageMeta.terms} />
      <LegalPage title="Terms of Use" updated="[DATE]" sections={sections} />
    </>
  );
}
