import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-[13px] text-gray-400 mb-10">Last updated: March 2026</p>

        <div className="prose prose-gray max-w-none text-[14px] leading-relaxed text-gray-600 space-y-6">
          <p>
            LeadForge (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
            your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
            your information when you use our B2B lead generation and outbound email campaign
            management service. By using LeadForge, you consent to the practices described in this
            policy. If you are located in the European Economic Area (EEA), we process your personal
            data in accordance with the General Data Protection Regulation (GDPR). If you are located
            in the United States, our email practices comply with the CAN-SPAM Act.
          </p>

          {/* 1. Information We Collect */}
          <h2 className="text-lg font-bold text-gray-900">1. Information We Collect</h2>
          <p>We collect the following categories of information:</p>

          <h3 className="text-[15px] font-semibold text-gray-800">a. Business Contact Information</h3>
          <p>
            When you create an account or use our service, we collect business contact details
            including your full name, email address, company name, and job title. This information
            is necessary for the performance of our contract with you (GDPR Art. 6(1)(b)).
          </p>

          <h3 className="text-[15px] font-semibold text-gray-800">b. Payment Information</h3>
          <p>
            We use Stripe as our payment processor. When you subscribe to LeadForge, your payment
            details (credit card number, billing address) are collected and processed directly by
            Stripe. We do not store your full credit card number on our servers. We receive only a
            truncated card number and transaction confirmation from Stripe. Stripe&apos;s privacy
            policy governs their handling of your payment data.
          </p>

          <h3 className="text-[15px] font-semibold text-gray-800">c. Usage Data</h3>
          <p>
            We automatically collect information about how you interact with our platform, including
            pages viewed, features used, campaign performance metrics (open rates, reply rates),
            browser type, IP address, device information, and access timestamps. This data is
            processed based on our legitimate interest in improving our service (GDPR Art. 6(1)(f)).
          </p>

          <h3 className="text-[15px] font-semibold text-gray-800">d. Prospect Data</h3>
          <p>
            We source prospect data (names, business email addresses, job titles, company
            information) from publicly available business directories and databases for the purpose
            of conducting B2B outreach on your behalf. All outreach emails include a clear
            unsubscribe mechanism and a valid physical mailing address as required by the CAN-SPAM
            Act and applicable anti-spam regulations.
          </p>

          {/* 2. How We Use Information */}
          <h2 className="text-lg font-bold text-gray-900">2. How We Use Your Information</h2>
          <p>We use the information we collect for the following purposes:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Service delivery:</strong> To provide our B2B lead generation and email
              campaign management service, including prospect research, email personalization, and
              campaign execution.
            </li>
            <li>
              <strong>Payment processing:</strong> To process your monthly subscription payments
              through Stripe and manage your billing account.
            </li>
            <li>
              <strong>Campaign optimization:</strong> To analyze campaign performance data and
              improve the quality and effectiveness of outreach on your behalf.
            </li>
            <li>
              <strong>Service communication:</strong> To send you account notifications, performance
              reports, onboarding information, and support responses.
            </li>
            <li>
              <strong>Service improvement:</strong> To understand usage patterns and improve our
              platform, features, and AI models.
            </li>
          </ul>
          <p>
            We do not use your information for automated decision-making or profiling that produces
            legal effects concerning you.
          </p>

          {/* 3. Information Sharing */}
          <h2 className="text-lg font-bold text-gray-900">3. Information Sharing</h2>
          <p>
            <strong>We never sell, rent, or trade your personal data to third parties.</strong> We
            share your information only with the following categories of service providers, strictly
            as necessary to deliver our service:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Stripe:</strong> For secure payment processing. Stripe acts as an independent
              data controller for payment data. See{" "}
              <a
                href="https://stripe.com/privacy"
                className="text-emerald-600 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Stripe&apos;s Privacy Policy
              </a>.
            </li>
            <li>
              <strong>Email delivery infrastructure:</strong> To send outreach emails on your
              behalf. These providers process data only on our instructions and are bound by data
              processing agreements.
            </li>
          </ul>
          <p>
            We may also disclose your information if required by law, court order, or governmental
            regulation, or if necessary to protect our rights, safety, or property.
          </p>

          {/* 4. Data Security */}
          <h2 className="text-lg font-bold text-gray-900">4. Data Security</h2>
          <p>
            We implement industry-standard technical and organizational measures to protect your
            data, including:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Encryption of data in transit (TLS/SSL) and at rest (AES-256).</li>
            <li>Secure authentication with hashed and salted passwords.</li>
            <li>Access controls limiting data access to authorized personnel only.</li>
            <li>Regular security reviews and monitoring.</li>
          </ul>
          <p>
            While we strive to protect your personal information, no method of electronic
            transmission or storage is 100% secure. We cannot guarantee absolute security but are
            committed to maintaining appropriate safeguards.
          </p>

          {/* 5. Data Retention */}
          <h2 className="text-lg font-bold text-gray-900">5. Data Retention</h2>
          <p>
            We retain your account data and associated campaign data for the duration of your active
            subscription. Upon cancellation of your subscription, we retain your data for an
            additional <strong>30 days</strong> to allow for reactivation or data export requests.
            After this 30-day period, your data is permanently deleted from our systems unless we
            are required by applicable law (e.g., tax or accounting regulations) to retain certain
            records for a longer period.
          </p>
          <p>
            You may request earlier deletion of your data at any time by contacting us (see Section
            11 below). We will process such requests without undue delay and within 30 days, in
            accordance with GDPR requirements.
          </p>

          {/* 6. Cookies */}
          <h2 className="text-lg font-bold text-gray-900">6. Cookies</h2>
          <p>
            LeadForge uses only <strong>essential cookies</strong> that are strictly necessary for
            the functioning of our service. These include:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Session cookies:</strong> To keep you authenticated while using the platform.
            </li>
            <li>
              <strong>Security cookies:</strong> To prevent cross-site request forgery and protect
              your account.
            </li>
          </ul>
          <p>
            We do not use advertising cookies, tracking cookies, or third-party analytics cookies.
            Because we use only strictly necessary cookies, no cookie consent banner is required
            under GDPR ePrivacy regulations. However, you can configure your browser to reject
            cookies, though this may impair your ability to use our service.
          </p>

          {/* 7. Third-Party Services */}
          <h2 className="text-lg font-bold text-gray-900">7. Third-Party Services</h2>
          <p>Our service integrates with the following third-party providers:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Stripe</strong> — Payment processing. Stripe is PCI DSS Level 1 certified
              and processes your payment data under their own privacy policy and terms of service.
            </li>
            <li>
              <strong>Email infrastructure providers</strong> — Email delivery for outbound
              campaigns. These providers act as data processors under GDPR and are bound by data
              processing agreements that ensure appropriate safeguards for your data.
            </li>
          </ul>
          <p>
            We carefully vet all third-party providers to ensure they maintain adequate data
            protection standards. Where data is transferred outside the EEA, we ensure appropriate
            safeguards are in place (such as Standard Contractual Clauses).
          </p>

          {/* 8. Your Rights */}
          <h2 className="text-lg font-bold text-gray-900">8. Your Rights</h2>
          <p>
            Depending on your location, you may have the following rights regarding your personal
            data:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Right of access:</strong> Request a copy of the personal data we hold about
              you.
            </li>
            <li>
              <strong>Right to rectification:</strong> Request correction of inaccurate or
              incomplete data.
            </li>
            <li>
              <strong>Right to erasure:</strong> Request deletion of your personal data (&quot;right
              to be forgotten&quot;).
            </li>
            <li>
              <strong>Right to data portability:</strong> Request your data in a structured,
              commonly used, machine-readable format.
            </li>
            <li>
              <strong>Right to restrict processing:</strong> Request that we limit how we use your
              data.
            </li>
            <li>
              <strong>Right to object:</strong> Object to processing based on legitimate interests.
            </li>
            <li>
              <strong>Right to opt out of marketing:</strong> You may opt out of marketing
              communications at any time by clicking the unsubscribe link in any marketing email or
              by contacting us directly.
            </li>
          </ul>
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">
              hello@leadforge.ai
            </a>
            . We will respond to your request within 30 days. If you are located in the EEA, you
            also have the right to lodge a complaint with your local data protection supervisory
            authority.
          </p>

          {/* 9. Children's Privacy */}
          <h2 className="text-lg font-bold text-gray-900">9. Children&apos;s Privacy</h2>
          <p>
            LeadForge is a B2B service designed for business professionals. Our service is not
            directed at, and we do not knowingly collect personal information from, anyone under the
            age of 18. If we become aware that we have inadvertently collected personal data from a
            person under 18, we will take steps to delete that information promptly. If you believe
            we have collected data from a minor, please contact us immediately at{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">
              hello@leadforge.ai
            </a>
            .
          </p>

          {/* 10. California Privacy Rights (CCPA) */}
          <h2 className="text-lg font-bold text-gray-900">10. California Privacy Rights (CCPA)</h2>
          <p>
            If you are a California resident, the California Consumer Privacy Act (CCPA) provides
            you with additional rights regarding your personal information:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Right to know:</strong> You may request that we disclose what personal
              information we have collected, used, disclosed, and sold about you in the prior 12
              months.
            </li>
            <li>
              <strong>Right to delete:</strong> You may request that we delete the personal
              information we have collected from you, subject to certain exceptions.
            </li>
            <li>
              <strong>Right to opt-out of sale:</strong> We do <strong>not</strong> sell your
              personal information. If this changes in the future, we will provide a clear
              opt-out mechanism.
            </li>
            <li>
              <strong>Right to non-discrimination:</strong> We will not discriminate against you
              for exercising any of your CCPA rights.
            </li>
          </ul>
          <p>
            To exercise your California privacy rights, contact us at{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">
              hello@leadforge.ai
            </a>{" "}
            with the subject line &quot;CCPA Request.&quot; We will verify your identity and respond
            within 45 days as required by law.
          </p>

          {/* 11. Changes to This Policy */}
          <h2 className="text-lg font-bold text-gray-900">11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices,
            technology, or legal requirements. If we make material changes, we will notify you by
            email at the address associated with your account at least <strong>14 days</strong>{" "}
            before the changes take effect. Your continued use of LeadForge after the effective date
            of any updated policy constitutes your acceptance of the revised terms. We encourage you
            to review this page periodically.
          </p>

          {/* 12. Contact */}
          <h2 className="text-lg font-bold text-gray-900">12. Contact</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our
            data practices, please contact us:
          </p>
          <ul className="list-none pl-0 space-y-1">
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">
                hello@leadforge.ai
              </a>
            </li>
            <li>
              <strong>Address:</strong> 1111 Brickell Ave, Suite 1700, Miami, FL 33131
            </li>
            <li>
              <strong>Phone:</strong> (786) 505-0907
            </li>
          </ul>
          <p>
            For GDPR-related inquiries, you may also contact your local data protection authority.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
