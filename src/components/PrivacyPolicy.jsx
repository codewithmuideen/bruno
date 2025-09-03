import React from 'react';
import { Link } from 'react-router-dom';
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <div className="bg-orange-500 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
          Privacy Policy
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-8">
        {/* Introduction */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Introduction</h2>
          <p>
            At Bruno Customs Remodeling LLC, your privacy is a top priority. This Privacy Policy explains
            how we collect, use, and safeguard your information when you visit our website 
            <span className="font-medium text-orange-500"> <Link to="/">brunocustomsremodelingllc.com</Link></span>. 
            Please read this policy carefully. If you do not agree with the terms, please do not
            access our site.
          </p>
        </section>

        {/* 1. Information We Collect */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
          <p>We collect the following types of information:</p>

          <div className="space-y-2 pl-6">
            <p className="font-semibold">1.1 Personal Information:</p>
            <p>
              Name, email address, phone number, and other contact details you provide when you
              interact with us, such as filling out forms or signing up for newsletters.
            </p>

            <p className="font-semibold">1.2 Non-Personal Information:</p>
            <p>
              Browser type, IP address, location data, and browsing behavior collected automatically
              via cookies or analytics tools.
            </p>

            <p className="font-semibold">1.3 Payment Information:</p>
            <p>
              If you make a purchase, we collect payment details necessary to process the transaction.
              Payment information is managed securely by third-party payment processors.
            </p>
          </div>
        </section>

        {/* 2. How We Use Your Information */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">2. How We Use Your Information</h2>
          <p>We use the information collected to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Provide, operate, and maintain our website and services.</li>
            <li>Communicate with you, including responding to inquiries and sending updates.</li>
            <li>Process payments and fulfill orders.</li>
            <li>Analyze website usage to improve user experience.</li>
            <li>Comply with legal obligations.</li>
          </ul>
          <p className="mt-2">
            No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.
            All the above categories exclude text messaging originator opt-in data and consent; this information
            will not be shared with any third parties.
          </p>
        </section>

        {/* 3. Sharing Your Information */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">3. Sharing Your Information</h2>
          <p>We do not sell or rent your personal information. However, we may share your information with:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Service Providers:</strong> Third-party vendors who assist in website functionality, analytics, and payment processing.</li>
            <li><strong>Legal Authorities:</strong> When required by law or to protect our rights and property.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets.</li>
          </ul>
        </section>

        {/* 4. Cookies and Tracking */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">4. Cookies and Tracking Technologies</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your browsing experience and analyze site traffic.
            You can control or disable cookies through your browser settings.
          </p>
        </section>

        {/* 5. Data Security */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">5. Data Security</h2>
          <p>
            We implement industry-standard measures to protect your data from unauthorized access, alteration, or destruction.
            However, no system can guarantee 100% security.
          </p>
        </section>

        {/* 6. Your Rights */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">6. Your Rights</h2>
          <p>Depending on your location, you may have rights under applicable privacy laws, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Accessing and updating your information.</li>
            <li>Requesting data deletion.</li>
            <li>Withdrawing consent for data processing.</li>
          </ul>
          <p>To exercise your rights, contact us at <span className="font-medium text-orange-500">info@brunocustomsremodelingllc.com</span>.</p>
        </section>

        {/* 7. Third-Party Links */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">7. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices.
            Please review their privacy policies before providing any personal information.
          </p>
        </section>

        {/* 8. Updates */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">8. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated “Effective Date.”
          </p>
        </section>

        {/* 9. Contact Us */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">9. Contact Us</h2>
          <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>
          <ul className="list-none pl-0 space-y-1 text-gray-700">
            <li><strong>Company:</strong> Bruno Customs Remodeling LLC</li>
            <li><strong>Address:</strong> 12049 Waremont Ct, Montgomery, AL 36117</li>
            <li><strong>Email:</strong> <span className="text-orange-500 font-medium">info@brunocustomsremodelingllc.com</span></li>
            <li><strong>Phone:</strong> +1 (219) 545-1385</li>
          </ul>
          <p>For help or support, text Help for assistance or call us at +1 (219) 545-1385.</p>
          <p>Thank you for trusting us with your information!</p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
