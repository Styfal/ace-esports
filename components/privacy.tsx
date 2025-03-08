"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, Lock, Eye, FileText, Bell, ArrowLeft } from "lucide-react"

export function PrivacyPolicy() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black text-white py-16"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Link>

        <div className="mb-12 text-center">
          <div className="inline-block p-4 rounded-full bg-blue-900/30 mb-4">
            <Shield className="w-12 h-12 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-400">Last Updated: March 6, 2025</p>
        </div>

        <div className="prose prose-lg prose-invert max-w-none">
          <motion.section variants={fadeIn} transition={{ delay: 0.1 }} className="mb-10">
            <h2 className="text-2xl font-bold flex items-center mb-4 text-blue-400">
              <Eye className="w-6 h-6 mr-2" />
              Introduction
            </h2>
            <p>
              ACE ESPORTS ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains
              how we collect, use, disclose, and safeguard your information when you visit our website, participate in
              tournaments, or use our services.
            </p>
            <p>
              Please read this Privacy Policy carefully. By accessing or using our services, you acknowledge that you
              have read, understood, and agree to be bound by all the terms outlined in this Privacy Policy. If you do
              not agree with our policies and practices, please do not use our services.
            </p>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.2 }} className="mb-10">
            <h2 className="text-2xl font-bold flex items-center mb-4 text-blue-400">
              <FileText className="w-6 h-6 mr-2" />
              Information We Collect
            </h2>
            <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
            <p>We may collect personal information that you voluntarily provide to us when you:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Register for an account</li>
              <li>Sign up for tournaments</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact our support team</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p>This information may include:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Name</li>
              <li>Email address</li>
              <li>Gaming username/handle</li>
              <li>Date of birth</li>
              <li>Country of residence</li>
              <li>Profile picture</li>
              <li>Social media handles</li>
            </ul>

            <h3 className="text-xl font-semibold mb-2">Automatically Collected Information</h3>
            <p>When you access our website or services, we may automatically collect certain information, including:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Device information</li>
              <li>Pages visited and time spent</li>
              <li>Referral sources</li>
              <li>Clickstream data</li>
            </ul>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.3 }} className="mb-10">
            <h2 className="text-2xl font-bold flex items-center mb-4 text-blue-400">
              <Lock className="w-6 h-6 mr-2" />
              How We Use Your Information
            </h2>
            <p>We may use the information we collect for various purposes, including:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Providing, maintaining, and improving our services</li>
              <li>Processing tournament registrations and managing competitions</li>
              <li>Communicating with you about updates, promotions, and events</li>
              <li>Responding to your inquiries and support requests</li>
              <li>Analyzing usage patterns to enhance user experience</li>
              <li>Preventing fraudulent activities and ensuring security</li>
              <li>Complying with legal obligations</li>
            </ul>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.4 }} className="mb-10">
            <h2 className="text-2xl font-bold flex items-center mb-4 text-blue-400">
              <Bell className="w-6 h-6 mr-2" />
              Disclosure of Your Information
            </h2>
            <p>We may share your information in the following situations:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>With Service Providers:</strong> We may share your information with third-party vendors, service
                providers, and contractors who perform services on our behalf.
              </li>
              <li>
                <strong>For Business Transfers:</strong> We may share or transfer your information in connection with,
                or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a
                portion of our business.
              </li>
              <li>
                <strong>With Tournament Partners:</strong> When you participate in tournaments, we may share relevant
                information with tournament sponsors, partners, and other participants as necessary for the operation of
                the event.
              </li>
              <li>
                <strong>With Your Consent:</strong> We may disclose your information for any other purpose with your
                consent.
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose your information where required to comply with
                applicable law, governmental requests, judicial proceedings, court orders, or legal processes.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.5 }} className="mb-10">
            <h2 className="text-2xl font-bold flex items-center mb-4 text-blue-400">
              <Shield className="w-6 h-6 mr-2" />
              Security of Your Information
            </h2>
            <p>
              We implement appropriate technical and organizational security measures designed to protect the security
              of any personal information we process. However, despite our safeguards, no security system is
              impenetrable. We cannot guarantee the security of our databases, nor can we guarantee that information you
              supply will not be intercepted while being transmitted to us over the Internet.
            </p>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.6 }} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website and store certain
              information. Cookies are files with a small amount of data that may include an anonymous unique
              identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being
              sent. However, if you do not accept cookies, you may not be able to use some portions of our services.
            </p>
            <p>We use the following types of cookies:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Essential Cookies:</strong> Required for the operation of our website.
              </li>
              <li>
                <strong>Analytical/Performance Cookies:</strong> Allow us to recognize and count the number of visitors
                and see how visitors move around our website.
              </li>
              <li>
                <strong>Functionality Cookies:</strong> Enable us to personalize content and remember your preferences.
              </li>
              <li>
                <strong>Targeting Cookies:</strong> Record your visit to our website, the pages you have visited, and
                the links you have followed.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.7 }} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Your Privacy Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>The right to access personal information we hold about you</li>
              <li>The right to request correction of inaccurate personal information</li>
              <li>The right to request deletion of your personal information</li>
              <li>The right to object to processing of your personal information</li>
              <li>The right to data portability</li>
              <li>The right to withdraw consent</li>
            </ul>
            <p>
              To exercise these rights, please contact us using the information provided in the "Contact Us" section
              below.
            </p>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.8 }} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Children's Privacy</h2>
            <p>
              Our services are not intended for individuals under the age of 13. We do not knowingly collect personal
              information from children under 13. If you are a parent or guardian and believe your child has provided us
              with personal information, please contact us, and we will take steps to delete such information.
            </p>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 0.9 }} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy
              Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on
              this page.
            </p>
          </motion.section>

          <motion.section variants={fadeIn} transition={{ delay: 1.0 }} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us
              at:
            </p>
            <div className="bg-gray-900 p-6 rounded-lg mt-4">
              <p className="mb-2">
                <strong>ACE ESPORTS</strong>
              </p>
              <p className="mb-2">123 Gaming Street</p>
              <p className="mb-2">Esports City, ES 12345</p>
              <p className="mb-2">Email: privacy@acesports.com</p>
              <p>Phone: +1 (234) 567-890</p>
            </div>
          </motion.section>
        </div>
      </div>
    </motion.div>
  )
}

