import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Learn about our refund process, timelines, and conditions.",
};

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy">
      <h2>Refund Eligibility</h2>
      <p>Refunds are available for items returned within our {siteConfig.returnWindowDays}-day return window, provided they meet the criteria outlined in our Returns Policy. Items must be unused, in original packaging, and accompanied by proof of purchase.</p>

      <h2>Refund Process</h2>
      <ol>
        <li>We receive your returned item and inspect it for compliance with our return policy.</li>
        <li>You will receive an email notification confirming approval or rejection of your refund.</li>
        <li>If approved, the refund will be processed to your original payment method within 5-7 business days.</li>
      </ol>

      <h2>Refund Timeline</h2>
      <ul>
        <li><strong>Credit/Debit Cards:</strong> 5-7 business days after approval</li>
        <li><strong>PayPal:</strong> 3-5 business days after approval</li>
        <li><strong>Apple Pay / Google Pay:</strong> 5-7 business days after approval</li>
      </ul>
      <p>The exact timing depends on your bank or payment processor. We cannot guarantee when funds will appear in your account.</p>

      <h2>Partial Refunds</h2>
      <p>In certain cases, we may issue a partial refund:</p>
      <ul>
        <li>Items returned with missing parts or accessories</li>
        <li>Items showing signs of use beyond inspection</li>
        <li>Items returned in non-original packaging</li>
      </ul>

      <h2>Late or Missing Refunds</h2>
      <p>If you have not received your refund after 7 business days:</p>
      <ol>
        <li>Contact your bank or credit card company — processing times vary.</li>
        <li>Contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and we will investigate.</li>
      </ol>

      <h2>Order Cancellations</h2>
      <p>Orders can be cancelled before they are shipped. Once an order has been processed and shipped, it cannot be cancelled. To cancel an order, contact us immediately at {siteConfig.email}.</p>
    </PolicyLayout>
  );
}
