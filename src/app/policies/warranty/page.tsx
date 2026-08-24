import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "Our warranty coverage for electronic and non-electronic products.",
};

export default function WarrantyPolicy() {
  return (
    <PolicyLayout title="Warranty Policy">
      <p>{siteConfig.company} stands behind the quality of our products. This Warranty Policy outlines the coverage provided for items purchased through our website.</p>

      <h2>Warranty Coverage</h2>

      <h3>Electronic Products</h3>
      <p>Electronic products, including but not limited to electric shoe dryers, UV sanitizers, and motorized cleaning devices, are covered by a <strong>{siteConfig.warrantyElectronicMonths}-month (1 year) warranty</strong> from the date of purchase. This warranty covers manufacturing defects in materials and workmanship under normal use.</p>

      <h3>Non-Electronic Products</h3>
      <p>Non-electronic products, including brushes, shoe trees, storage solutions, bags, mats, and care kits, are covered by a <strong>{siteConfig.warrantyNonElectronicDays}-day (90 day) warranty</strong> from the date of purchase.</p>

      <h2>What Is Covered</h2>
      <ul>
        <li>Manufacturing defects in materials and workmanship</li>
        <li>Structural failures under normal use conditions</li>
        <li>Defective hardware components (zippers, buckles, etc.)</li>
      </ul>

      <h2>What Is Not Covered</h2>
      <ul>
        <li>Damage caused by misuse, abuse, or improper care</li>
        <li>Normal wear and tear</li>
        <li>Damage from unauthorized repairs or modifications</li>
        <li>Cosmetic damage that does not affect functionality</li>
        <li>Products purchased from unauthorized sellers</li>
        <li>Consumable items (cleaning solutions, wipes, etc.)</li>
      </ul>

      <h2>How to File a Warranty Claim</h2>
      <ol>
        <li>Contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your order number and a description of the defect.</li>
        <li>Provide photos of the defective product and the defect.</li>
        <li>If approved, we will provide instructions for returning the product.</li>
        <li>Upon inspection and approval, we will repair, replace, or refund the product at our discretion.</li>
      </ol>

      <h2>Warranty Limitations</h2>
      <p>This warranty is non-transferable and applies only to the original purchaser. Shipping costs for warranty returns are the responsibility of the customer unless the product arrived defective.</p>
    </PolicyLayout>
  );
}
