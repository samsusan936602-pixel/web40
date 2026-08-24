import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of our website and services.",
};

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service">
      <p>These Terms of Service (&quot;Terms&quot;) govern your use of the {siteConfig.name} website and services. By accessing or using our website, you agree to be bound by these Terms. If you do not agree, please discontinue use of our website.</p>

      <h2>1. Use of the Website</h2>
      <p>You may use our website only for lawful purposes. You agree not to:</p>
      <ul>
        <li>Use the website in any way that violates applicable laws or regulations</li>
        <li>Attempt to gain unauthorized access to any part of the website</li>
        <li>Interfere with the proper functioning of the website</li>
        <li>Use automated systems to access the website without our permission</li>
        <li>Reproduce, duplicate, or resell any part of the website without authorization</li>
      </ul>

      <h2>2. Products and Pricing</h2>
      <p>We strive to display accurate product information and pricing. However, we do not warrant that product descriptions, images, or other content is accurate, complete, or current. Prices are subject to change without notice. We reserve the right to correct errors and modify or discontinue products at any time.</p>

      <h2>3. Orders</h2>
      <p>All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order at our discretion. If we cancel an order after payment, we will issue a full refund.</p>

      <h2>4. Intellectual Property</h2>
      <p>All content on this website, including text, graphics, logos, and software, is the property of {siteConfig.company} or its licensors and is protected by copyright, trademark, and other intellectual property laws.</p>

      <h2>5. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, {siteConfig.company} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, arising from your use of the website or products purchased from the website.</p>

      <h2>6. Indemnification</h2>
      <p>You agree to indemnify and hold harmless {siteConfig.company} and its affiliates from any claims, damages, liabilities, costs, and expenses arising from your use of the website or violation of these Terms.</p>

      <h2>7. Dispute Resolution and Arbitration</h2>
      <p><strong>Binding Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to these Terms or your use of our website shall be resolved by binding arbitration administered by JAMS in accordance with its Streamlined Arbitration Rules, except as otherwise provided in this section. The arbitration shall be conducted in Wilmington, Delaware.</p>
      <p><strong>Class Action Waiver:</strong> You and {siteConfig.company} agree that each party may bring claims against the other only on an individual basis and not as a plaintiff or class member in any purported class, consolidated, or representative action. The arbitrator may not consolidate more than one person&apos;s claims.</p>

      <h2>8. Governing Law</h2>
      <p>These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law principles. Any disputes not subject to arbitration shall be resolved in the state or federal courts located in Delaware.</p>

      <h2>9. Returns and Refunds</h2>
      <p>Our return and refund policies are described in our <a href="/policies/returns">Returns Policy</a> and <a href="/policies/refund">Refund Policy</a>. By placing an order, you acknowledge and agree to these policies.</p>

      <h2>10. Third-Party Links</h2>
      <p>Our website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of third-party websites.</p>

      <h2>11. Changes to Terms</h2>
      <p>We reserve the right to modify these Terms at any time. Changes are effective immediately upon posting. Your continued use of the website constitutes acceptance of the modified Terms.</p>

      <h2>12. Contact</h2>
      <p>For questions about these Terms, contact us at {siteConfig.email} or {siteConfig.phone}.</p>
    </PolicyLayout>
  );
}
