import Image from "next/image";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">
        About BluePulse
      </h1>

      {/* Intro */}
      <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
        BluePulse is an IoT-based real-time water quality monitoring system
        designed to continuously track essential water parameters and ensure
        safe water conditions through smart sensing and cloud integration.
      </p>

      {/* Image + Description */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
        {/* Image */}
        <div className="flex justify-center">
          <Image
            src="/image.png"
            alt="Hardware Setup"
            width={450}
            height={350}
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            System Overview
          </h2>

          <p className="text-gray-600 mb-4">
            The system uses multiple sensors connected to Arduino and NodeMCU to
            collect and transmit real-time water data to the cloud platform.
          </p>

          <p className="text-gray-600">
            The collected data is visualized using dashboards, enabling users to
            monitor water quality remotely and take timely actions.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-blue-600 mb-6 text-center">
          Key Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow-md rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">Real-Time Monitoring</h3>
            <p className="text-gray-500">
              Continuous tracking of water quality parameters.
            </p>
          </div>

          <div className="p-6 bg-white shadow-md rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">IoT Integration</h3>
            <p className="text-gray-500">
              Sensors + Arduino + NodeMCU for smart data collection.
            </p>
          </div>

          <div className="p-6 bg-white shadow-md rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">Cloud Dashboard</h3>
            <p className="text-gray-500">
              Data visualized using ThingSpeak graphs.
            </p>
          </div>
        </div>
      </div>

      {/* Working */}
      <div>
        <h2 className="text-2xl font-semibold text-blue-600 mb-6 text-center">
          How It Works
        </h2>

        <div className="bg-white shadow-md rounded-xl p-6">
          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Sensors collect data (pH, turbidity, temperature, etc.)</li>
            <li>Arduino processes the sensor signals</li>
            <li>NodeMCU sends data to cloud via Wi-Fi</li>
            <li>ThingSpeak displays real-time graphs</li>
            <li>Users monitor data through the BluePulse dashboard</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
