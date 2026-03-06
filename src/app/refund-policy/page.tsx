import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Refund Policy</h1>
        <p className="text-[13px] text-gray-400 mb-10">Last updated: March 2026</p>

        <div className="prose prose-gray max-w-none text-[14px] leading-relaxed text-gray-600 space-y-6">
          <p>
            At LeadForge, we are committed to transparency and fairness. This Refund Policy explains how
            billing, cancellations, and refunds work for our B2B lead generation and outbound email campaign
            management services.
          </p>

          <h2 className="text-lg font-bold text-gray-900">1. Service Nature</h2>
          <p>
            LeadForge provides digital marketing services, including AI-powered prospect research, personalized
            email copywriting, and outbound email campaign management. These services are delivered on a monthly
            subscription basis and involve significant upfront work including audience targeting, prospect list
            building, email sequence creation, and campaign deployment.
          </p>

          <h2 className="text-lg font-bold text-gray-900">2. Non-Refundable Work</h2>
          <p>
            Due to the nature of our services, payments for completed or in-progress campaign work are
            non-refundable. Once any of the following activities have been initiated on your behalf, the
            associated fees cannot be refunded:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Campaign setup and configuration</li>
            <li>Prospect research and list building</li>
            <li>Email copywriting and personalization</li>
            <li>Email sending and campaign deployment</li>
          </ul>
          <p>
            This work involves dedicated resources, third-party data costs, and infrastructure usage that
            cannot be reversed once performed.
          </p>

          <h2 className="text-lg font-bold text-gray-900">3. Cancellation</h2>
          <p>
            You may cancel your subscription at any time. There are no long-term contracts or cancellation
            penalties. To cancel, simply send a written notice to{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Cancellation takes effect at the end of your current billing period.</li>
            <li>You will continue to have access to your dashboard and campaign data until the end of the paid period.</li>
            <li>No further charges will be made after cancellation is processed.</li>
            <li>We will send you a confirmation email once your cancellation has been processed.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900">4. Introductory Campaign Refund ($99 First Month)</h2>
          <p>
            For clients who purchase our introductory campaign at $99 for the first month: if no campaign
            activity has been initiated on your account, you may request a full refund within 7 days of
            purchase. To qualify for this refund:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>The refund request must be made within 7 calendar days of your purchase date.</li>
            <li>No prospect research, email copywriting, or campaign sending may have been started.</li>
            <li>Contact us at{" "}
              <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>{" "}
              to request the refund.
            </li>
          </ul>
          <p>
            If campaign work has already begun within those 7 days, the payment is considered earned and is
            non-refundable, as outlined in Section 2.
          </p>

          <h2 className="text-lg font-bold text-gray-900">5. Disputes & Resolution</h2>
          <p>
            We believe in resolving issues directly and promptly. If you believe you were charged in error,
            or if you are dissatisfied with any aspect of our billing, please contact us at{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>{" "}
            <strong>before</strong> initiating a chargeback or dispute with your bank or credit card company.
          </p>
          <p>
            Our dispute resolution process:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Email us at{" "}
              <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>{" "}
              with your account details and a description of the issue.
            </li>
            <li>We will acknowledge your request within 1 business day.</li>
            <li>Our team will investigate and respond with a resolution within 3 business days.</li>
            <li>If a refund is warranted, it will be issued to your original payment method within 5-10 business days.</li>
          </ul>
          <p>
            Filing a chargeback without first contacting us may result in account suspension and delay the
            resolution process. We are committed to working with you to resolve any concerns fairly and quickly.
          </p>

          <h2 className="text-lg font-bold text-gray-900">6. Billing Errors</h2>
          <p>
            If a billing error occurs (such as a duplicate charge, incorrect amount, or charge after
            cancellation), we will promptly correct the error and issue a full refund for any overcharge.
            Please notify us at{" "}
            <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>{" "}
            as soon as you notice a billing discrepancy. We review billing records regularly, but your prompt
            notification helps us resolve issues faster.
          </p>

          <h2 className="text-lg font-bold text-gray-900">7. Refund Processing</h2>
          <p>
            When a refund is approved, it will be processed as follows:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Refunds are issued to the original payment method used at the time of purchase.</li>
            <li>Processing time is typically 5-10 business days, depending on your financial institution.</li>
            <li>You will receive an email confirmation when the refund has been processed.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900">8. Contact Us</h2>
          <p>
            If you have any questions about this Refund Policy, need to request a cancellation, or want to
            report a billing issue, please reach out to us:
          </p>
          <ul className="list-none pl-0 space-y-1">
            <li><strong>Email:</strong>{" "}
              <a href="mailto:hello@leadforge.ai" className="text-emerald-600 underline">hello@leadforge.ai</a>
            </li>
            <li><strong>Address:</strong> 1111 Brickell Ave, Suite 1700, Miami, FL 33131</li>
            <li><strong>Phone:</strong> (786) 505-0907</li>
          </ul>
          <p>
            We are here to help and will do our best to resolve any concerns promptly and fairly.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
