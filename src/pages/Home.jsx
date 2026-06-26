import { Link } from "react-router-dom";
import {
  FaRobot,
  FaMapMarkerAlt,
  FaCamera,
  FaChartBar,
  FaUserShield,
  FaClipboardList,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold mb-4">
            🚀 SmartSeva AI
          </h1>

          <p className="text-xl mb-8">
            AI-Powered Civic Issue Reporting System
          </p>

          <p className="max-w-3xl mx-auto text-lg">
            Report civic issues using Artificial Intelligence, image uploads,
            GPS location, and real-time tracking. Help build a smarter and
            cleaner city.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link to="/login">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
                Login
              </button>
            </Link>

            <Link to="/report">
              <button className="bg-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-green-600">
                Report Issue
              </button>
            </Link>

            <Link to="/dashboard">
              <button className="bg-yellow-500 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600">
                Dashboard
              </button>
            </Link>

          </div>
        </div>
      </section>

      {/* Features */}

      <section className="max-w-6xl mx-auto py-16 px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Feature
            icon={<FaRobot size={40} className="text-blue-600" />}
            title="AI Issue Detection"
            text="Automatically categorizes complaints and assigns priority."
          />

          <Feature
            icon={<FaCamera size={40} className="text-green-600" />}
            title="Image Upload"
            text="Upload photos as proof of civic issues."
          />

          <Feature
            icon={<FaMapMarkerAlt size={40} className="text-red-500" />}
            title="GPS Tracking"
            text="Capture exact location of the reported issue."
          />

          <Feature
            icon={<FaClipboardList size={40} className="text-orange-500" />}
            title="Dashboard"
            text="Track every complaint with live status updates."
          />

          <Feature
            icon={<FaUserShield size={40} className="text-purple-600" />}
            title="Admin Panel"
            text="Authorities can manage and resolve complaints."
          />

          <Feature
            icon={<FaChartBar size={40} className="text-pink-600" />}
            title="Analytics"
            text="Visualize complaint statistics and trends."
          />

        </div>
      </section>

      {/* How It Works */}

      <section className="bg-white py-16">

        <h2 className="text-4xl font-bold text-center mb-10">
          How It Works
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-6 text-center">

          <Step number="1" title="Report Issue" />

          <Step number="2" title="AI Analysis" />

          <Step number="3" title="Assign Department" />

          <Step number="4" title="Admin Updates" />

          <Step number="5" title="Citizen Tracks" />

        </div>

      </section>

      {/* Quick Navigation */}

      <section className="py-16">

        <h2 className="text-4xl font-bold text-center mb-10">
          Quick Navigation
        </h2>

        <div className="flex flex-wrap justify-center gap-5">

          <Link to="/report">
            <Button text="📢 Report Issue" />
          </Link>

          <Link to="/dashboard">
            <Button text="📋 Dashboard" />
          </Link>

          <Link to="/myissues">
            <Button text="👤 My Issues" />
          </Link>

          <Link to="/map">
            <Button text="🗺 Map" />
          </Link>

          <Link to="/analytics">
            <Button text="📊 Analytics" />
          </Link>

          <Link to="/admin">
            <Button text="🏛 Admin" />
          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-gray-900 text-white text-center py-8">

        <h2 className="text-2xl font-bold">
          SmartSeva AI
        </h2>

        <p className="mt-2">
          AI-Powered Civic Issue Reporting System
        </p>

        <p className="mt-4 text-gray-400">
          © 2026 SmartSeva AI. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">

      <div className="flex justify-center mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {text}
      </p>

    </div>
  );
}

function Step({ number, title }) {
  return (
    <div className="bg-blue-50 rounded-xl p-6 shadow">

      <div className="text-3xl font-bold text-blue-600">
        {number}
      </div>

      <h3 className="mt-3 font-semibold">
        {title}
      </h3>

    </div>
  );
}

function Button({ text }) {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
      {text}
    </button>
  );
}