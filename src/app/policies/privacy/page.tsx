import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Our privacy policy and data protection practices in compliance with CCPA.",
};

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy">
      <p>{siteConfig.company} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and disclose your information in accordance with the California Consumer Privacy Act (CCPA) and other applicable laws.</p>

      <h2>Information We Collect</h2>
      <h3>Personal Information</h3>
      <p>We collect personal information that you voluntarily provide, including:</p>
      <ul>
        <li>Name, email address, phone number, and shipping address</li>
        <li>Payment information (processed securely through our payment providers)</li>
        <li>Order history and product preferences</li>
        <li>Account credentials (if you create an account)</li>
      </ul>

      <h3>Automatically Collected Information</h3>
      <p>We automatically collect:</p>
      <ul>
        <li>IP address, browser type, and device information</li>
        <li>Pages visited, time spent, and referring URLs</li>
        <li>Cookie and tracking technology data</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To process and fulfill orders, including shipping and returns</li>
        <li>To communicate with you about your orders and account</li>
        <li>To provide customer support</li>
        <li>To send marketing emails (with your consent)</li>
        <li>To improve our website, products, and services</li>
        <li>To detect and prevent fraud</li>
        <li>To comply with legal obligations</li>
      </ul>

      <h2>Information Sharing</h2>
      <p>We do not sell your personal information. We may share your data with:</p>
      <ul>
        <li><strong>Service Providers:</strong> Payment processors, shipping carriers, and email service providers</li>
        <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
        <li><strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
      </ul>

      <h2>Cookies and Tracking</h2>
      <p>We use cookies to enhance your browsing experience, analyze traffic, and serve relevant content. See our <a href="/policies/cookie">Cookie Policy</a> for details.</p>

      <h2>Your CCPA Rights</h2>
      <p>California residents have the following rights under the CCPA:</p>
      <ul>
        <li><strong>Right to Know:</strong> Request the categories of personal information collected</li>
        <li><strong>Right to Delete:</strong> Request deletion of your personal information</li>
        <li><strong>Right to Opt-Out:</strong> Opt-out of the sale of personal information</li>
        <li><strong>Right to Non-Discrimination:</strong> Equal service regardless of exercising these rights</li>
      </ul>

      <h2 id="do-not-sell">Do Not Sell My Personal Information</h2>
      <p>We do not sell your personal information to third parties. However, under the CCPA, certain sharing of information for advertising purposes may be considered a &quot;sale.&quot; To exercise your right to opt-out, please contact us at {siteConfig.email}.</p>

      <h2>Data Security</h2>
      <p>We implement reasonable security measures to protect your personal information, including SSL encryption for data transmission and secure storage for payment information. However, no method of transmission over the internet is 100% secure.</p>

      <h2>Data Retention</h2>
      <p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.</p>

      <h2>Children&apos;s Privacy</h2>
      <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.</p>

      <h2>Contact Us</h2>
      <p>If you have questions about this Privacy Policy or wish to exercise your rights, contact us at {siteConfig.email} or {siteConfig.phone}.</p>
    </PolicyLayout>
  );
}
