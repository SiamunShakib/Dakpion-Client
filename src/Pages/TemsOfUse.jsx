import React from "react";

export default function TermsOfUse() {
  return (
    <section className="min-h-screen bg-white text-gray-800 py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Terms of Use
          </h1>
          <p className="text-gray-600">
            Please read these terms carefully before using Dakpion.
          </p>
        </div>

        {/* Section 1: Acceptance */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
          <p className="text-gray-700 leading-relaxed">
            By accessing or using Dakpion, you agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree with any part, you must not use the platform.
          </p>
        </div>

        {/* Section 2: User Roles */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">2. User Accounts & Roles</h2>
          <p className="text-gray-700 leading-relaxed">
            Dakpion supports role-based access: Users and Service Providers. You are responsible for maintaining the confidentiality of your login credentials and ensuring all information you provide is accurate.
          </p>
        </div>

        {/* Section 3: Services & Bookings */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">3. Services and Bookings</h2>
          <p className="text-gray-700 leading-relaxed">
            Service Providers may post listings and receive bookings from users. All bookings are subject to acceptance and may be marked as pending, approved, or completed. Dakpion is not liable for agreements made between users.
          </p>
        </div>

        {/* Section 4: Prohibited Activities */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">4. Prohibited Use</h2>
          <p className="text-gray-700 leading-relaxed">
            You agree not to use Dakpion for unlawful, fraudulent, or harmful activities. Violations may result in suspension or termination of your account.
          </p>
        </div>

        {/* Section 5: Content Ownership */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">5. Content and Ownership</h2>
          <p className="text-gray-700 leading-relaxed">
            Users retain rights to their posted content but grant Dakpion a license to display and use that content for service functionality. We do not sell your data.
          </p>
        </div>

        {/* Section 6: Modification */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">6. Changes to Terms</h2>
          <p className="text-gray-700 leading-relaxed">
            Dakpion may update these terms at any time. Continued use of the platform indicates your acceptance of the revised terms.
          </p>
        </div>

        {/* Section 7: Contact */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have questions about these Terms, please contact us at <span className="text-blue-600">support@dakpion.com</span>.
          </p>
        </div>

        {/* Last Updated */}
        <p className="text-sm text-gray-500 mt-12 text-center">
          Last updated: June 25, 2025
        </p>
      </div>
    </section>
  );
}
