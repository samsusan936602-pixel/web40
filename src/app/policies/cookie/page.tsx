import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How we use cookies and similar technologies on our website.",
};

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy">
      <p>This Cookie Policy explains how {siteConfig.company} uses cookies and similar tracking technologies on our website. By using our website, you consent to the use of cookies as described in this policy.</p>

      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work more efficiently and to provide information to site owners.</p>

      <h2>Types of Cookies We Use</h2>
      <ul>
        <li><strong>Essential Cookies:</strong> Required for the website to function properly. These enable core functionality like shopping cart and checkout.</li>
        <li><strong>Performance Cookies:</strong> Collect anonymous information about how visitors use our website, helping us improve performance.</li>
        <li><strong>Functionality Cookies:</strong> Remember your preferences and settings, such as language and region.</li>
        <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements and track the effectiveness of campaigns.</li>
      </ul>

      <h2>Third-Party Cookies</h2>
      <p>We may use third-party services that set their own cookies, including:</p>
      <ul>
        <li>Payment processors (for secure transactions)</li>
        <li>Analytics providers (for website analytics)</li>
        <li>Advertising networks (for targeted advertising)</li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>You can control and delete cookies through your browser settings. Note that disabling cookies may affect the functionality of our website, particularly the shopping cart and checkout process.</p>
      <ul>
        <li><strong>Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies</li>
        <li><strong>Safari:</strong> Preferences &gt; Privacy</li>
        <li><strong>Firefox:</strong> Preferences &gt; Privacy &amp; Security &gt; Cookies</li>
        <li><strong>Edge:</strong> Settings &gt; Cookies and site permissions</li>
      </ul>

      <h2>Cookie Consent</h2>
      <p>When you first visit our website, we display a cookie banner asking for your consent. By clicking &quot;Got it,&quot; you agree to our use of cookies as described in this policy.</p>

      <h2>Updates to This Policy</h2>
      <p>We may update this Cookie Policy from time to time. Changes are effective upon posting the updated policy on our website.</p>

      <h2>Contact</h2>
      <p>For questions about our Cookie Policy, contact us at {siteConfig.email}.</p>
    </PolicyLayout>
  );
}
