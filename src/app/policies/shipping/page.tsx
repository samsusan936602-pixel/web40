import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Learn about our shipping rates, processing times, and delivery estimates.",
};

export default function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping Policy">
      <h2>Order Processing</h2>
      <p>Orders are processed within 1-2 business days (Monday through Friday, excluding holidays). You will receive a confirmation email with tracking information once your order has been shipped.</p>

      <h2>Shipping Rates</h2>
      <ul>
        <li><strong>Free Standard Shipping:</strong> On all orders over ${siteConfig.freeShippingThreshold} within the United States.</li>
        <li><strong>Standard Shipping:</strong> ${siteConfig.defaultShippingCost} for orders under ${siteConfig.freeShippingThreshold}.</li>
        <li><strong>Expedited Shipping:</strong> Calculated at checkout based on destination and weight.</li>
      </ul>

      <h2>Delivery Times</h2>
      <ul>
        <li><strong>Standard Shipping:</strong> 3-7 business days after processing.</li>
        <li><strong>Expedited Shipping:</strong> 2-3 business days after processing.</li>
        <li><strong>Overnight Shipping:</strong> 1 business day after processing (orders must be placed before 12 PM EST).</li>
      </ul>

      <h2>Shipping Destinations</h2>
      <p>We currently ship to all 50 United States, including Alaska and Hawaii. We do not ship to P.O. Boxes or APO/FPO addresses for expedited shipping.</p>

      <h2>Order Tracking</h2>
      <p>Once your order ships, you will receive an email containing your tracking number. You can track your package through the carrier&apos;s website.</p>

      <h2>Shipping Delays</h2>
      <p>While we strive to meet delivery estimates, shipping delays may occur due to weather, carrier issues, or peak holiday seasons. We are not responsible for delays caused by the shipping carrier.</p>

      <h2>Damaged or Lost Packages</h2>
      <p>If your package arrives damaged or is lost in transit, please contact us at {siteConfig.email} within 48 hours of the expected delivery date. We will work with the carrier to resolve the issue.</p>
    </PolicyLayout>
  );
}
