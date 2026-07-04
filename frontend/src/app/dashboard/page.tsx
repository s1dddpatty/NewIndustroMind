"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Activity, ShieldAlert, BookOpen, AlertTriangle } from "lucide-react";

export default function DashboardPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [mortality, setMortality] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [alertsRes, mortalityRes] = await Promise.all([
          axios.get("/api/v1/dashboard/alerts"),
          axios.get("/api/v1/mortality/score"),
        ]);
        
        if (alertsRes.data.success) {
          setAlerts(alertsRes.data.data.alerts);
        }
        if (mortalityRes.data.success) {
          setMortality(mortalityRes.data.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-[#88929b]">Loading operational intelligence...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#dde3eb]">Dashboard</h2>
        <p className="text-[#88929b]">Operational intelligence and knowledge integrity overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#334155] bg-[#161c22] p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-[#88929b]">Knowledge Mortality</h3>
            <Activity className="h-4 w-4 text-[#89ceff]" />
          </div>
          <div className="text-2xl font-bold text-[#dde3eb]">{mortality?.score || 0}/100</div>
          <p className="text-xs text-[#88929b] mt-1">
            High risk experts: <span className="text-[#ffb4ab]">{mortality?.highRiskExperts?.join(", ")}</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#334155] bg-[#161c22] p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-[#88929b]">Critical Alerts</h3>
            <ShieldAlert className="h-4 w-4 text-[#ffb4ab]" />
          </div>
          <div className="text-2xl font-bold text-[#dde3eb]">{alerts.length}</div>
          <p className="text-xs text-[#88929b] mt-1">Requires immediate attention</p>
        </div>
        
        <div className="rounded-xl border border-[#334155] bg-[#161c22] p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-[#88929b]">Knowledge Gaps</h3>
            <BookOpen className="h-4 w-4 text-[#c2c6d8]" />
          </div>
          <div className="text-2xl font-bold text-[#dde3eb]">12</div>
          <p className="text-xs text-[#88929b] mt-1">Missing procedures</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border border-[#334155] bg-[#161c22] p-6">
          <h3 className="text-lg font-semibold mb-4">Recent AI Discoveries</h3>
          <div className="space-y-4">
            {alerts.map((alert: any) => (
              <div key={alert.id} className="flex items-center space-x-4 border border-[#334155] bg-[#1a2026] p-4 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-[#ffb4ab]" />
                <div>
                  <p className="text-sm font-medium text-[#dde3eb]">{alert.message}</p>
                  <p className="text-xs text-[#88929b] capitalize">{alert.type} Alert</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-3 rounded-xl border border-[#334155] bg-[#161c22] p-6">
           <h3 className="text-lg font-semibold mb-4">Compliance Status</h3>
           <div className="flex items-center justify-center h-48 border border-[#334155] border-dashed rounded-lg">
              <p className="text-sm text-[#88929b]">Chart rendering...</p>
           </div>
        </div>
      </div>
    </div>
  );
}
