import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Terms of Service</h1>
        <p className="text-[13px] text-gray-400 mb-10">Last updated: March 2026</p>

        <div className="prose prose-gray max-w-none text-[14px] leading-relaxed text-gray-600 space-y-6">
          <p>
            Welcome to LeadForge. These Terms of Service (&quot;Terms&quot;) govern your access to and use of
            the services provided by LeadForge (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By subscribing
            to or using our services, you (&quot;Client,&quot; &quot;you,&quot; or &quot;your&quot;) agree to be
            bound by these Terms. If you do not agree, do not use our services.
          </p>

          {/* 1. Service Description */}
          <h2 className="text-lg font-bold text-gray-900">1. Service Description</h2>
          <p>
            LeadForge is a professional B2B marketing agency that provides managed lead generation and outbound
            campaign management services. Our services include:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Prospect research and identification of potential business contacts matching your ideal customer profile.</li>
            <li>Campaign creation, including personalized messaging crafted for each prospect.</li>
            <li>Campaign delivery and management through our proprietary infrastructure.</li>
            <li>Performance reporting and campaign analytics.</li>
            <li>Ongoing campaign optimization based on engagement data.</li>
          </ul>
          <p>
            Our services are designed to help generate opportunities for your business. All outreach is conducted
            in a professional, compliant manner consistent with applicable regulations.
          </p>

          {/* 2. Subscription & Payment */}
          <h2 className="text-lg font-bold text-gray-900">2. Subscription &amp; Payment</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>LeadForge operates on a monthly retainer subscription model.</li>
            <li>All billing is processed securely through Stripe. We do not store your payment information on our servers.</li>
            <li>Your subscription automatically renews each month on the anniversary of your start date unless cancelled.</li>
            <li>Pricing is as listed at the time of your subscription. We will provide advance notice of any pricing changes.</li>
            <li>You are responsible for maintaining valid payment information. If payment fails, we may suspend services until payment is resolved.</li>
            <li>All fees are non-refundable except as expressly stated in these Terms.</li>
          </ul>

          {/* 3. Service Delivery */}
          <h2 className="text-lg font-bold text-gray-900">3. Service Delivery</h2>
          <p>
            LeadForge provides managed marketing campaign services on your behalf. Our service delivery includes:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Campaign Setup:</strong> We configure campaigns based on the targeting criteria and business information you provide during onboarding.</li>
            <li><strong>Prospect Research:</strong> We identify and curate lists of potential business contacts that match your ideal customer profile using publicly available business information.</li>
            <li><strong>Campaign Management:</strong> We manage the day-to-day execution of your outbound campaigns, including scheduling, delivery, and optimization.</li>
            <li><strong>Reporting:</strong> We provide regular performance reports and campaign analytics through your client dashboard.</li>
          </ul>
          <p>
            Service levels, including campaign volume and scope, are determined by your subscription plan.
          </p>

          {/* 4. Client Obligations */}
          <h2 className="text-lg font-bold text-gray-900">4. Client Obligations</h2>
          <p>As a client of LeadForge, you agree to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide accurate and truthful information about your business, products, services, and target audience during onboarding and throughout the engagement.</li>
            <li>Respond to communications from our team in a timely manner, including campaign approvals and information requests.</li>
            <li>Not use our services to promote illegal, fraudulent, deceptive, or misleading products, services, or offers.</li>
            <li>Not use our services for any purpose that violates applicable laws or regulations.</li>
            <li>Not attempt to circumvent, reverse-engineer, or interfere with our platform or infrastructure.</li>
            <li>Maintain the confidentiality of your account credentials.</li>
          </ul>

          {/* 5. Intellectual Property */}
          <h2 className="text-lg font-bold text-gray-900">5. Intellectual Property</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Campaign Content:</strong> Campaign materials, messaging, and copy created specifically for your campaigns are owned by you. You may use this content freely.</li>
            <li><strong>Platform &amp; Tools:</strong> The LeadForge platform, software, AI models, proprietary processes, methodologies, and underlying technology remain the exclusive property of LeadForge.</li>
            <li><strong>Prospect Data:</strong> Prospect lists and contact data compiled during the course of your campaigns may be retained by you for your business use. However, our proprietary methods of sourcing and compiling this data remain our intellectual property.</li>
            <li><strong>Feedback:</strong> Any feedback, suggestions, or ideas you provide regarding our services may be used by us to improve our platform without obligation to you.</li>
          </ul>

          {/* 6. Limitation of Liability */}
          <h2 className="text-lg font-bold text-gray-900">6. Limitation of Liability</h2>
          <p>
            LeadForge provides its services on a best-effort basis to help generate opportunities for your business.
            You acknowledge and agree that:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>We do not guarantee any specific number of leads, meetings, appointments, or sales.</li>
            <li>We do not guarantee any specific response rates, conversion rates, or revenue outcomes.</li>
            <li>Results vary based on numerous factors including your industry, offer quality, target market conditions, competitive landscape, and other factors outside our control.</li>
            <li>Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, whether express or implied.</li>
          </ul>
          <p>
            To the maximum extent permitted by law, LeadForge shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages, including but not limited to loss of profits, revenue,
            data, or business opportunities, arising out of or related to your use of our services. Our total
            aggregate liability for any claims arising under these Terms shall not exceed the total amount you
            paid to LeadForge in the three (3) months immediately preceding the event giving rise to the claim.
          </p>

          {/* 7. Cancellation */}
          <h2 className="text-lg font-bold text-gray-900">7. Cancellation</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You may cancel your subscription at any time by providing written notice via email to{" "}
              <a href="mailto:hello@leadforge.ai" className="text-indigo-600 underline">hello@leadforge.ai</a>{" "}
              or through your account dashboard.</li>
            <li>Upon cancellation, your service will remain active until the end of your current billing period. You will continue to have access to your dashboard and campaign data during this time.</li>
            <li>No refunds will be issued for the current billing period upon cancellation. You have already received (or will continue to receive) services through the end of the paid period.</li>
            <li>After the end of your billing period, active campaigns will be paused and no further outreach will be conducted on your behalf.</li>
            <li>We reserve the right to suspend or terminate your account immediately if you violate these Terms, engage in abusive behavior, or if your campaigns generate excessive complaints.</li>
          </ul>

          {/* 8. Acceptable Use */}
          <h2 className="text-lg font-bold text-gray-900">8. Acceptable Use</h2>
          <p>By using LeadForge, you agree to the following acceptable use requirements:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>B2B Only:</strong> Our services are intended exclusively for business-to-business prospect outreach. You may not use our services for consumer marketing or business-to-consumer communications.</li>
            <li><strong>No Spam:</strong> You may not use our services to send unsolicited bulk messages, spam, or any communications that violate applicable anti-spam laws.</li>
            <li><strong>CAN-SPAM Compliance:</strong> All campaigns conducted through our platform comply with the CAN-SPAM Act, including accurate sender identification, valid physical mailing address, and functional opt-out mechanisms. You agree to cooperate with these compliance requirements.</li>
            <li><strong>No Illegal or Deceptive Use:</strong> You may not use our services to promote illegal products or services, engage in fraud, or make deceptive or misleading claims.</li>
            <li><strong>No Harmful Content:</strong> You may not use our services to distribute malware, phishing attempts, or any content designed to harm recipients.</li>
            <li><strong>Compliance:</strong> You are responsible for ensuring that your use of our services complies with all applicable local, state, national, and international laws and regulations.</li>
          </ul>
          <p>
            Violation of this acceptable use policy may result in immediate suspension or termination of your
            account without refund.
          </p>

          {/* 9. Modifications */}
          <h2 className="text-lg font-bold text-gray-900">9. Modifications to Terms</h2>
          <p>
            We reserve the right to update or modify these Terms at any time. When we make material changes, we
            will notify you via the email address associated with your account at least fourteen (14) days before
            the changes take effect. Your continued use of our services after the effective date of any
            modifications constitutes your acceptance of the updated Terms. If you do not agree to the modified
            Terms, you must cancel your subscription before the changes take effect.
          </p>

          {/* 10. Governing Law */}
          <h2 className="text-lg font-bold text-gray-900">10. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the State of Florida,
            United States of America, without regard to its conflict of law provisions. Any disputes arising out
            of or relating to these Terms or our services shall be resolved exclusively in the state or federal
            courts located in the State of Florida, and you consent to the personal jurisdiction of such courts.
          </p>

          {/* 11. General Provisions */}
          <h2 className="text-lg font-bold text-gray-900">11. General Provisions</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Entire Agreement:</strong> These Terms, together with our Privacy Policy, constitute the entire agreement between you and LeadForge regarding the use of our services.</li>
            <li><strong>Severability:</strong> If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.</li>
            <li><strong>Waiver:</strong> Our failure to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision.</li>
            <li><strong>Assignment:</strong> You may not assign or transfer your rights under these Terms without our prior written consent. We may assign our rights and obligations without restriction.</li>
          </ul>

          {/* 12. Contact */}
          <h2 className="text-lg font-bold text-gray-900">12. Contact</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Email:</strong>{" "}
              <a href="mailto:hello@leadforge.ai" className="text-indigo-600 underline">hello@leadforge.ai</a>
            </li>
            <li><strong>Address:</strong> 1111 Brickell Ave, Suite 1700, Miami, FL 33131</li>
            <li><strong>Phone:</strong> (786) 505-0907</li>
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
}
