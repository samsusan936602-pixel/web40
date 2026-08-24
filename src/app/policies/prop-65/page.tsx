import { PolicyLayout } from "../PolicyLayout";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposition 65 Warning",
  description: "California Proposition 65 warning regarding chemicals in our products.",
};

export default function Prop65Page() {
  return (
    <PolicyLayout title="California Proposition 65 Warning">
      <h2>Proposition 65 Warning</h2>
      <p><strong>WARNING:</strong> Some products sold by {siteConfig.company} may contain chemicals known to the State of California to cause cancer, birth defects, or other reproductive harm.</p>

      <p>This warning is provided in compliance with California Proposition 65, officially known as the Safe Drinking Water and Toxic Enforcement Act of 1986.</p>

      <h2>What Is Proposition 65?</h2>
      <p>Proposition 65 is a California law that requires businesses to provide warnings about exposures to chemicals that the State of California has identified as causing cancer, birth defects, or other reproductive harm. The law maintains a list of over 900 chemicals that may trigger this requirement.</p>

      <h2>Products That May Carry This Warning</h2>
      <p>Some of our products, particularly those containing cleaning agents or made with certain materials, may contain trace amounts of listed chemicals. These may include:</p>
      <ul>
        <li>Cleaning solutions containing trace chemicals</li>
        <li>Products with PVC or phthalates</li>
        <li>Products with lead or other heavy metals in components</li>
      </ul>

      <h2>Our Commitment</h2>
      <p>We are committed to product safety and compliance. We work with our suppliers to minimize the presence of listed chemicals in our products. However, to comply with California law, we provide this warning for products that may contain trace amounts.</p>

      <h2>For More Information</h2>
      <p>For more information about Proposition 65, visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://oehha.ca.gov/proposition-65" target="_blank" rel="noopener noreferrer">oehha.ca.gov/proposition-65</a>.</p>

      <p>If you have specific questions about Proposition 65 and our products, contact us at {siteConfig.email}.</p>
    </PolicyLayout>
  );
}
