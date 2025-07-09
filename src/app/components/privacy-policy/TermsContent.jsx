import React from "react";

const TermsContent = () => {
  return (
    <div className="px-4 md:px-2 text-[#12151d] text-xs md:text-sm leading-relaxed max-w-screen-xl mx-auto">
      {/* Section 1: Introduction */}
      <h2 className="text-base md:text-lg font-semibold mb-4">1. Introduction</h2>
      <p className="mb-6 text-justify">
        AncoraThemes (website url address:{" "}
        <a
          href="https://ancorathemes.com"
          className="text-green-700 underline hover:text-green-900"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://ancorathemes.com
        </a>
        ) appreciates your business and trust. We are Cyprus based company,
        creating products to enhance your website building experience. Please
        read this Privacy Policy, providing consent to both documents in order
        to have permission to use our services.
      </p>

      {/* Section 2: Data Collected */}
      <h2 className="text-base md:text-lg font-semibold mb-4">2. Data Collected</h2>

      <p className="font-semibold text-justify">Data Storage Location</p>
      <p className="mb-4 text-justify">
        We are a Cyprus based company and operate web servers hosted in Germany. Our hosting provider Hetzner Online GmbH adheres to the EU/US
        “Privacy Shield”, ensuring that your data is securely stored and GDPR
        compliant. For more info, see:{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Hetzner Data Privacy Policy
        </a>
        .
      </p>

      <p className="font-semibold text-justify">Registration Data</p>
      <p className="mb-4 text-justify">
        We store your username, email address, and other data you enter. You may edit or delete your personal information at any time (except username). Admins can also access it.
      </p>

      <p className="font-semibold text-justify">Purchase Data</p>
      <p className="mb-4 text-justify">
        Product support requires valid Envato/Ancora purchase codes. These are stored with expiration dates and user data for providing service.
      </p>

      <p className="font-semibold text-justify">Support Data</p>
      <p className="mb-4 text-justify">
        Support tickets submitted via Ticksy are stored with your consent. Ticksy is EU/US Privacy Shield compliant. See their policy:{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Ticksy Privacy Policy
        </a>
        .
      </p>

      <p className="font-semibold text-justify">Comments</p>
      <p className="mb-4 text-justify">
        Comment data includes form input, IP address, and browser user agent for spam detection.
      </p>

      <p className="font-semibold text-justify">Contact Form</p>
      <p className="mb-4 text-justify">
        Form submissions go to Zoho (EU/US Privacy Shield compliant). Used only for customer service.{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Zoho Privacy Policy
        </a>
        .
      </p>

      <p className="font-semibold text-justify">Google Analytics</p>
      <p className="mb-4 text-justify">
        We use GA for anonymous tracking. No personal data is stored. Opt-out here:{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Google Analytics Opt-out
        </a>
        .
      </p>

      <h3 className="font-semibold mt-6 mb-2">Cases for Using the Personal Data</h3>
      <ul className="list-disc list-inside space-y-1 mb-10 text-justify">
        <li>Verification/identification during usage</li>
        <li>Technical support</li>
        <li>Important update emails</li>
        <li>Fraud prevention and account activity checks</li>
        <li>Customized experience</li>
        <li>Website performance and admin functions</li>
      </ul>

      {/* Section 3: Embedded Content */}
      <h2 className="text-base md:text-lg font-semibold mb-4">3. Embedded Content</h2>
      <p className="mb-4 text-justify">
        Pages may contain embedded content (e.g., YouTube). Such content behaves as if you visited the source website and may use cookies, track interactions, or collect data if you're logged in to that site.
      </p>

      <p className="font-semibold text-justify">Facebook</p>
      <p className="mb-4 text-justify">
        Facebook page plugin loads timeline. Cookies and tracking occur only after consent.{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Facebook Privacy Policy
        </a>
        .
      </p>

      <p className="font-semibold text-justify">Twitter</p>
      <p className="mb-4 text-justify">
        Tweets are shown via Twitter API. No tracking until you consent.{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          Twitter Privacy Policy
        </a>
        .
      </p>

      <p className="font-semibold text-justify">YouTube</p>
      <p className="mb-4 text-justify">
        Embedded YouTube videos don't track you until you press play or consent.{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">
          YouTube Privacy Policy
        </a>
        .
      </p>

      {/* Section 4: Cookies */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">4. Cookies</h2>
      <p className="mb-4 text-justify">
        This site uses cookies (small text files) to improve your experience. They may store preferences, enable shopping carts, or support analytics. You may disable cookies in your browser settings.
      </p>

      <h3 className="font-semibold mb-2">Necessary Cookies (all site visitors)</h3>
      <ul className="list-disc list-inside space-y-1 mb-6 text-justify">
        <li>
          <strong>cfduid</strong>: Used by CloudFlare to identify and secure individual users.{" "}
          <a href="#" className="text-green-700 underline hover:text-green-900">
            CloudFlare Privacy Policy
          </a>
          .
        </li>
        <li>
          <strong>PHPSESSID</strong>: Identifies your session on the website.
        </li>
      </ul>

      <h3 className="font-semibold mb-2">Necessary Cookies (Additional for Logged in Customers)</h3>
      <ul className="list-disc list-inside space-y-1 text-justify">
        <li><strong>wp-auth</strong>: Used by WordPress for login verification.</li>
        <li><strong>wordpress_logged_in</strong>: Verifies and authenticates logged-in users.</li>
        <li><strong>wordpress_test_cookie</strong>: Confirms cookies are working correctly.</li>
        <li><strong>wp-settings-[UID]</strong>: Customizes admin interface for each user.</li>
        <li><strong>wp-settings-time-[UID]</strong>: Stores user-specific UI preferences with timestamp.</li>
      </ul>

      {/* Section 5: Who Has Access To Your Data */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">5. Who Has Access To Your Data</h2>
      <p className="mb-4 text-justify">
        If you are not a registered client for our site, there is no personal information we can retain or view regarding yourself. If you are a client with a registered account, your personal information can be accessed by:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-6 text-justify">
        <li>Our system administrators.</li>
        <li>Our supporters when they (in order to provide support) need to get the information about the client accounts and access.</li>
      </ul>

      {/* Section 6: Third Party Access */}
      <h2 className="text-base md:text-lg font-semibold mb-4">6. Third Party Access to Your Data</h2>
      <p className="mb-4 text-justify">
        We don’t share your data with third-parties in a way as to reveal any of your personal information like email, name, etc. The only exceptions to that rule are for partners we have to share limited data with in order to provide the services you expect from us. Please see below:
      </p>

      <p className="font-semibold text-justify">Envato Pty Ltd</p>
      <p className="mb-4 text-justify">
        For the purpose of validating and getting your purchase information regarding licenses for this theme, we send your provided tokens and purchase keys to Envato Pty Ltd and use the response from their API to register your validated support data. See the Envato privacy policy here:{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">Envato Privacy Policy</a>.
      </p>

      <p className="font-semibold text-justify">Ticksy</p>
      <p className="mb-4 text-justify">
        Ticksy provides the support ticketing platform we use to handle support requests. The data they receive is limited to the data you explicitly provide and consent to being set when you create a support ticket. Ticksy adheres to the EU/US “Privacy Shield” and you can see their privacy policy here:{" "}
        <a href="#" className="text-green-700 underline hover:text-green-900">Ticksy Privacy Policy</a>.
      </p>

      {/* Section 7: How Long We Retain Your Data */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">7. How Long We Retain Your Data For</h2>
      <p className="mb-4 text-justify">
        When you submit a support ticket or a comment, its metadata is retained until (if) you tell us to remove it. We use this data so that we can recognize you and approve your comments automatically instead of holding them for moderation.
      </p>
      <p className="mb-4 text-justify">
        If you register on our website, we also store the personal information you provide in your user profile. You can see, edit, or delete your personal information at any time (except changing your username). Website administrators can also see and edit that information.
      </p>

      {/* Section 8: Security Measures */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">8. Security Measures</h2>
      <p className="mb-4 text-justify">
        We use the SSL/HTTPS protocol throughout our site. This encrypts our user communications with the servers so that personally identifiable information is not captured/hijacked by third parties without authorization.
      </p>
      <p className="mb-4 text-justify">
        In case of a data breach, system administrators will immediately take all needed steps to ensure system integrity, will contact affected users and will attempt to reset passwords if needed.
      </p>

      {/* Section 9: Your Data Rights */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">9. Your Data Rights</h2>

      <p className="font-semibold mb-1 text-justify">General Rights</p>
      <p className="mb-4 text-justify">
        If you have a registered account on this website or have left comments, you can request an exported file of the personal data we retain, including any additional data you have provided to us. You can also request that we erase any of the personal data we have stored. This does not include any data we are obliged to keep for administrative, legal, or security purposes. In short, we cannot erase data that is vital to you being an active customer (i.e. basic account information like an email address). If you wish that all of your data is erased, we will no longer be able to offer any support or other product-related services to you.
      </p>

      <p className="font-semibold mb-1 text-justify">GDPR Rights</p>
      <p className="mb-4 text-justify">
        Your privacy is critically important to us. Going forward with the GDPR we aim to support the GDPR standard. AncoraThemes permits residents of the European Union to use its Service. Therefore, it is the intent of AncoraThemes to comply with the European General Data Protection Regulation. For more details please see here:{" "}
        <a
          href="#"
          className="text-green-700 underline hover:text-green-900"
        >
          EU GDPR Information Portal
        </a>
        .
      </p>

      {/* Section 10: Third Party Websites */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">10. Third Party Websites</h2>
      <p className="mb-4 text-justify">
        AncoraThemes may post links to third party websites on this website. These third party websites are not screened for privacy or security compliance by AncoraThemes, and you release us from any liability for the conduct of these third party websites.
      </p>
      <p className="mb-4 text-justify">
        All social media sharing links, either displayed as text links or social media icons do not connect you to any of the associated third parties unless you explicitly click on them.
      </p>
      <p className="mb-4 text-justify">
        Please be aware that this Privacy Policy, and any other policies in place, in addition to any amendments, does not create rights enforceable by third parties or require disclosure of any personal information relating to members of the Service or Site. AncoraThemes bears no responsibility for the information collected or used by any advertiser or third party website. Please review the privacy policy and terms of service for each site you visit through third party links.
      </p>

      {/* Section 11: Legal Release */}
      <h2 className="text-base md:text-lg font-semibold mt-10 mb-4">11. Release of Your Data for Legal Purposes</h2>
      <p className="mb-4 text-justify">
        At times it may become necessary or desirable to AncoraThemes, for legal purposes, to release your information in response to a request from a government agency or a private litigant. You agree that we may disclose your information to a third party where we believe, in good faith, that it is desirable to do so for the purposes of a civil action, criminal investigation, or other legal matter.
      </p>
      <p className="mb-4 text-justify">
        In the event that we receive a subpoena affecting your privacy, we may elect to notify you to give you an opportunity to file a motion to quash the subpoena, or we may attempt to quash it ourselves, but we are not obligated to do either. We may also proactively report you, and release your information to third parties where we believe that it is prudent to do so for legal reasons, such as our belief that you have engaged in fraudulent activities.
      </p>
      <p className="mb-4 text-justify">
        You release us from any damages that may arise from or relate to the release of your information to a request from law enforcement agencies or private litigants. Any passing on of personal data for legal purposes will only be done in compliance with laws of the country you reside in.
      </p>
    </div>
  );
};

export default TermsContent;
