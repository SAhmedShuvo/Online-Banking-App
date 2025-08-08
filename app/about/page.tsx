import React from "react";

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-800 min-h-screen px-6 py-12 md:px-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">About NeoTrust</h1>
        
        {/* Who We Are */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Who We Are</h2>
          <p className="text-lg leading-relaxed">
            NeoTrust is a secure and user-friendly online banking platform, crafted for the modern age. Whether you want to transfer money, make donations, or recharge your phone, NeoTrust offers a fast and hassle-free experience. Our mission is to empower individuals with complete control over their finances anytime, anywhere.
          </p>
        </section>

        {/* Mission */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
          <ul className="list-disc list-inside space-y-1 text-lg">
            <li>Deliver reliable, fast, and secure financial services</li>
            <li>Promote transparency in all transactions</li>
            <li>Make online banking accessible for all users</li>
          </ul>
        </section>

        {/* Features */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
            <div className="p-4 border rounded shadow">Instant Money Transfers</div>
            <div className="p-4 border rounded shadow">Mobile Recharge</div>
            <div className="p-4 border rounded shadow">Heartcare Donations</div>
            <div className="p-4 border rounded shadow">Withdrawal Requests & Approval</div>
            <div className="p-4 border rounded shadow">Admin & User Dashboards</div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Our Values</h2>
          <div className="flex flex-wrap gap-4 text-lg">
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">Security</span>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">Simplicity</span>
            <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full">Trust</span>
            <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">Accessibility</span>
          </div>
        </section>

        {/* Creator */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">About the Developer</h2>
          <p className="text-lg">
            This project is developed as part of an academic journey using modern web technologies like React, Express.js, MySQL, and Tailwind CSS. It's designed to reflect real-world banking use-cases and build industry-ready skills.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
          <p className="text-lg">support@neotrust.com</p>
        </section>
      </div>
    </div>
  );
}
