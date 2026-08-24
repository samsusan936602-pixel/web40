import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Our commitment to website accessibility and WCAG 2.1 AA compliance.",
};

export default function AccessibilityPage() {
  return (
    <PolicyLayout title="Accessibility Statement">
      <p>{siteConfig.company} is committed to making our website accessible to everyone, including people with disabilities. We strive to ensure our website conforms to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>

      <h2>Our Commitment</h2>
      <p>We are continuously working to improve the accessibility of our website. Our goals include:</p>
      <ul>
        <li>Ensuring all functionality is accessible via keyboard navigation</li>
        <li>Providing descriptive alt text for all product images</li>
        <li>Maintaining sufficient color contrast ratios</li>
        <li>Using clear and readable typography</li>
        <li>Structuring content with proper headings and landmarks</li>
        <li>Ensuring forms are accessible with proper labels</li>
      </ul>

      <h2>Conformance Status</h2>
      <p>We aim to conform to WCAG 2.1 Level AA. While we work to ensure all pages meet these standards, we recognize that some content may not yet be fully accessible. We are actively working to address these areas.</p>

      <h2>Accessible Features</h2>
      <ul>
        <li><strong>Keyboard Navigation:</strong> All interactive elements are accessible via keyboard</li>
        <li><strong>Screen Reader Support:</strong> ARIA labels and semantic HTML used throughout</li>
        <li><strong>Resizable Text:</strong> Text can be resized up to 200% without loss of functionality</li>
        <li><strong>Reduced Motion:</strong> Respects prefers-reduced-motion settings</li>
      </ul>

      <h2>Third-Party Content</h2>
      <p>Our website may include third-party content and widgets. While we strive to ensure all content is accessible, we cannot guarantee the accessibility of third-party elements.</p>

      <h2>Feedback and Assistance</h2>
      <p>If you encounter any accessibility barriers on our website or need assistance with an order, please contact us:</p>
      <ul>
        <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
        <li>Phone: {siteConfig.phone}</li>
      </ul>
      <p>We take your feedback seriously and will work to resolve accessibility issues promptly.</p>

      <h2>Ongoing Efforts</h2>
      <p>Accessibility is an ongoing process. We regularly audit our website and implement improvements. We welcome your input to help us serve all customers better.</p>
    </PolicyLayout>
  );
}
