import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns Policy",
  description: `Our ${siteConfig.returnWindowDays}-day return policy and guidelines.`,
};

export default function ReturnsPolicy() {
  return (
    <PolicyLayout title="Returns Policy">
      <h2>Return Window</h2>
      <p>We offer a <strong>{siteConfig.returnWindowDays}-day return window</strong> from the date of delivery. If {siteConfig.returnWindowDays} days have gone by since your purchase, unfortunately we cannot offer you a refund or exchange.</p>

      <h2>Eligibility for Returns</h2>
      <p>To be eligible for a return, your item must be:</p>
      <ul>
        <li>Unused and in the same condition that you received it</li>
        <li>In the original packaging</li>
        <li>Accompanied by the original receipt or proof of purchase</li>
      </ul>

      <h2>Non-Returnable Items</h2>
      <p>The following items cannot be returned:</p>
      <ul>
        <li>Opened or used cleaning solutions and chemicals</li>
        <li>Final sale or clearance items</li>
        <li>Gift cards</li>
        <li>Items marked as non-returnable on the product page</li>
      </ul>

      <h2>How to Initiate a Return</h2>
      <ol>
        <li>Contact our support team at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your order number and reason for return.</li>
        <li>We will review your request and send a Return Authorization (RA) number if approved.</li>
        <li>Pack the item securely in its original packaging, including the RA number on the outside of the package.</li>
        <li>Ship the item to: {siteConfig.company}, {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}, {siteConfig.address.country}.</li>
      </ol>

      <h2>Return Shipping Costs</h2>
      <p>Customers are responsible for return shipping costs unless the item was damaged, defective, or incorrectly shipped. We recommend using a trackable shipping service for returns.</p>

      <h2>Refund Processing</h2>
      <p>Once we receive and inspect your returned item, we will notify you of the approval status. If approved, your refund will be processed within 5-7 business days to your original payment method.</p>

      <h2>Exchanges</h2>
      <p>We only replace items if they are defective or damaged. If you need to exchange a defective item for the same product, contact us at {siteConfig.email} within {siteConfig.returnWindowDays} days of delivery.</p>
    </PolicyLayout>
  );
}
