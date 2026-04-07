"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import GraphCard from "../../components/GraphCard";

export default function Monitor() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="mt-6 ml-4">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">
        Water Quality Monitoring
      </h1>

      <p className="text-gray-600 mb-6">
        Real-time IoT sensor data from BluePulse system
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {" "}
        <GraphCard
          title="Water Temperature (Underwater)"
          src="https://thingspeak.com/channels/3281153/charts/1?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=40&yaxismin=15"
        />
        <GraphCard
          title="Salinity"
          src="https://thingspeak.com/channels/3281153/charts/2?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=1000&yaxismin=0"
        />
        <GraphCard
          title="Humidity"
          src="https://thingspeak.com/channels/3281153/charts/3?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=90&yaxismin=20"
        />
        <GraphCard
          title="pH"
          src="https://thingspeak.com/channels/3281153/charts/4?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=10&yaxismin=4"
        />
        <GraphCard
          title="Turbidity"
          src="https://thingspeak.com/channels/3281153/charts/5?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=100&yaxismin=0"
        />
        <GraphCard
          title="Environment Temperature (DHT11)"
          src="https://thingspeak.com/channels/3281153/charts/6?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=18&type=line&xaxis=Time&yaxismax=40&yaxismin=20"
        />
      </div>
    </div>
  );
}
