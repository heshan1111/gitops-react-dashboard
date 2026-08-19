const API = "http://localhost:8001";


import React, { useState, useEffect } from 'react';
import { Activity, Server, RefreshCw, Layers, Database } from 'lucide-react';
import DeveloperCard from "./components/DeveloperCard";

function App() {
  const [health, setHealth] = useState(null);
  const [systemInfo, setSystemInfo] = useState(null);
  const [currentTime, setCurrentTime] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  

  // Load data from the backend API
  const fetchData = async () => {
    setLoading(true);
    try {
      
      const timestamp = new Date().getTime();
      
      const healthRes = await fetch(`${API}/health?t=${timestamp}`);
      const healthData = await healthRes.json();
      setHealth(healthData);

      const infoRes = await fetch(`${API}/info?t=${timestamp}`);
      const infoData = await infoRes.json();
      setSystemInfo(infoData);

      const dataRes = await fetch(`${API}/api/v1/data?t=${timestamp}`);
      const dataJson = await dataRes.json();
      if (dataJson && dataJson.data) {
        setData(dataJson.data);
    } else {
        setData([]);
    }

    } catch (error) {
      console.error("Error fetching live data:", error);
      setHealth(null); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const timer = setInterval(() => {
    const now = new Date().toLocaleTimeString();
    setCurrentTime(now);
  }, 1000);

  return () => clearInterval(timer);
}, []);

  useEffect(() => {
    fetchData();
    // (Real-time tracking)
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-darkBg text-gray-100 p-6">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            PRODUCTION GITOPS PLATFORM
          </h1>
          <p className="text-xs text-green-400 mt-2">
            Backend Connected • PostgreSQL Online • Kubernetes Active
          </p>
          <p className="text-xs text-gray-500 tracking-widest mt-1">MICROSERVICES LIVE ORCHESTRATION</p>
        </div>
        <div className="flex flex-col items-end">

          <button
            onClick={fetchData}
            className="flex items-center gap-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 px-4 py-2 rounded-lg text-sm transition-all"
          >
            <RefreshCw
              className={`w-4 h-4 ${
                loading ? "animate-spin text-accentCyan" : ""
              }`}
            />
            Force Refresh
          </button>

          <p className="text-xs text-gray-500 mt-2">
            Auto Refresh • Every 5 Seconds
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto">
      {/* ROW 01 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CARD 1: KUBERNETES CLUSTER STATUS */}
        <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accentCyan/5 rounded-full blur-3xl"></div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-accentCyan" /> Cluster Status
            </h2>
            <span className="px-2 py-1 text-xs bg-cyan-950/50 text-cyan-400 rounded-md border border-cyan-900">Active</span>
          </div>
          <p className="text-4xl font-bold tracking-tight mt-2 text-white">Docker Desktop</p>
          <p className="text-sm text-cyan-400 mt-1">Production Cluster </p>
          <p className="text-xs text-gray-500 mt-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> 
            Kubernetes v1.34.3 Node Online
          </p>
        </div>

        {/* CARD 2: BACKEND SERVICE & POD HEALTH */}
        <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" /> Service Health
            </h2>
            <span className={`px-2 py-1 text-xs rounded-md border ${health ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900' : 'bg-red-950/50 text-accentRed border-red-900'}`}>
              {health ? 'Healthy' : 'Offline'}
            </span>
          </div>
          <p className="text-4xl font-bold tracking-tight text-white">
            {health ? health.status.toUpperCase() : 'FETCHING...'}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            ReplicaSets : <span className="text-white">3/3</span>
            </p>

            <p className="text-xs text-gray-400">
            Pods : <span className="text-green-400">Running</span>
            </p>

            <p className="text-xs text-gray-400">
            Namespace : <span className="text-cyan-400">Production</span>
            </p>
        </div>

        <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl">
          <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-4">
              Backend Information
              </h2>
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-900/40 text-green-400 text-xs font-semibold">
              ● Running
            </span>
          </div>

          {systemInfo ? (
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">Framework:</span> {systemInfo.framework}</p>
              <p><span className="text-gray-500">Database:</span> {systemInfo.database}</p>
              <p><span className="text-gray-500">Environment:</span> {systemInfo.environment}</p>
              <p><span className="text-gray-500">Version:</span> {systemInfo.version}</p>
              <p><span className="text-gray-500">Status:</span> {systemInfo.status}</p>
            </div>
          ) : (
            <p className="text-red-400">Unable to load backend information.</p>
          )}
        </div>
        </div>

      {/* ROW 02 */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

        {/* CARD 3: LIVE REVISION / GITOPS VERSION */}
        <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl"></div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-accentRed" /> ArgoCD Live Sync
            </h2>
            <span className="px-2 py-1 text-xs bg-gray-900 text-gray-400 rounded-md border border-gray-800 font-mono">
              {health ? health.version : 'unknown'}
            </span>
          </div>
          <p className="text-xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-white">
            {health ? health.message : 'Waiting for ArgoCD deployment trigger...'}
          </p>
          <div className="mt-4 space-y-2">

            <p className="text-green-400 text-sm">
              ✓ Sync Status : Success
            </p>

            <p className="text-cyan-400 text-sm">
              Application : Synced
            </p>

          </div>
          <p className="text-xs text-gray-500 mt-3">Target: gitops-infra-config.git</p>
        </div>

        <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl relative overflow-hidden">

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase">
              GitHub Actions CI/CD
            </h2>

            <span className="px-2 py-1 text-xs bg-green-950 text-green-400 rounded-md border border-green-900">
              Success
            </span>
          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-500">Workflow</span>
              <span className="text-green-400">Completed</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Branch</span>
              <span className="text-white">main</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Latest Build</span>
              <span className="text-cyan-400">Passed</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Duration</span>
              <span className="text-white">18 sec</span>
            </div>

          </div>

        </div>


  </div>

        {/* ================= SECOND LAYER ================= */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

              {/* SYSTEM METRICS */}
              <div className="bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl">

                <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-6">
                  System Metrics
                </h2>

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500">API Version</span>
                    <span className="text-emerald-400 font-semibold">
                      {systemInfo?.version || "1.0.0"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Environment</span>
                    <span className="text-cyan-400 font-semibold">
                      {systemInfo?.environment || "Production"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Database</span>
                    <span className="text-purple-400 font-semibold">
                      {systemInfo?.database || "PostgreSQL"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Backend</span>
                    <span className="text-green-400 font-semibold">
                      Online
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500">API Response</span>
                    <span className="text-green-400 font-semibold">
                      200 OK
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Last Refresh</span>
                    <span className="text-white font-semibold">
                      {currentTime}
                    </span>
                  </div>

                </div>

              </div>

              {/* INFRASTRUCTURE COMPONENTS */}
              <div className="lg:col-span-2 bg-cardBg border border-gray-900 rounded-xl p-6 shadow-2xl">

                <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-4 flex items-center gap-2">
                  <Database className="w-4 h-4 text-purple-400" />
                  Infrastructure Components
                </h2>

                <div className="overflow-x-auto">

                  <table className="w-full text-left text-sm text-gray-400">

                    <thead className="text-xs uppercase bg-gray-950/50 border-b border-gray-800">

                      <tr>
                        <th className="py-3 px-4 w-24">ID</th>
                        <th className="py-3 px-4">Core Implementation Item</th>
                      </tr>

                    </thead>

                    <tbody className="divide-y divide-gray-900">

                      {data.map((item) => (

                        <tr
                          key={item.id}
                          className="hover:bg-gray-900/30 transition-all"
                        >

                          <td className="py-4 px-4 font-mono text-cyan-400">
                            {String(item.id).padStart(3, "0")}
                          </td>

                          <td className="py-4 px-4 text-gray-200 font-medium">
                            {item.item}
                          </td>

                        </tr>

                      ))}

                      {data.length === 0 && (

                        <tr>

                          <td
                            colSpan="2"
                            className="text-center py-6 text-gray-600"
                          >
                            No active data streams found.
                          </td>

                        </tr>

                      )}

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

            {/* ================= DEVELOPER CARD ================= */}

            <div className="flex justify-center mt-12 mb-8">

              <DeveloperCard />

            </div>
    </div>
  </div>
  );
}

export default App;