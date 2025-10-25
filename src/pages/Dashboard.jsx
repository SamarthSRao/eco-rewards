import React, { useState } from "react";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "../components/UI/Tabs";
import AqiRewards from "../components/AqiRewards";
import AqiPredictor from "../components/AqiPredictor";
import AqiChart from "../components/AqiChart";
import TemperatureSearch from "../components/TemperatureSearch";
import LogOutIcon from "../components/icons/LogOutIcon";

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("rewards");

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex justify-between items-center p-6">
        <h1 className="text-3xl font-bold">AQI Dashboard</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded hover:bg-gray-700"
          onClick={onLogout}
        >
          <LogOutIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="px-6">
        <TabsList>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="predictor">Predictor</TabsTrigger>
          <TabsTrigger value="chart">Chart</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
        </TabsList>
        <TabsContent value="rewards">
          <AqiRewards />
        </TabsContent>
        <TabsContent value="predictor">
          <AqiPredictor />
        </TabsContent>
        <TabsContent value="chart">
          <AqiChart />
        </TabsContent>
        <TabsContent value="temperature">
          <TemperatureSearch />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Dashboard;