"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";

export default function KnowledgeGraphPage() {
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGraphData = async () => {
      try {
        const [nodesRes, edgesRes] = await Promise.all([
          axios.get("/api/v1/graph/nodes"),
          axios.get("/api/v1/graph/relationships"),
        ]);
        
        if (nodesRes.data.success && edgesRes.data.success) {
          // Transform mock data for React Flow
          const rfNodes = nodesRes.data.data.nodes.map((n: any, i: number) => ({
            id: n.id,
            position: { x: i * 200 + 100, y: (i % 2) * 150 + 100 },
            data: { label: `${n.label}: ${n.properties.name}` },
            style: { background: '#161c22', color: '#dde3eb', border: '1px solid #334155', borderRadius: '8px' }
          }));

          const rfEdges = edgesRes.data.data.edges.map((e: any) => ({
            id: e.id,
            source: e.source,
            target: e.target,
            label: e.type,
            style: { stroke: '#88929b' },
            labelStyle: { fill: '#88929b', fontSize: 10 }
          }));

          // Ensure there's a target node for the edge to connect to for demonstration
          if (rfNodes.length > 0 && !rfNodes.find((n: any) => n.id === "n2")) {
            rfNodes.push({
              id: "n2",
              position: { x: 300, y: 250 },
              data: { label: "Equipment: Valve V-101" },
              style: { background: '#161c22', color: '#dde3eb', border: '1px solid #334155', borderRadius: '8px' }
            });
          }

          setNodes(rfNodes);
          setEdges(rfEdges);
        }
      } catch (error) {
        console.error("Error fetching graph data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGraphData();
  }, []);

  return (
    <div className="flex h-full flex-col space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#dde3eb]">Knowledge Graph Explorer</h2>
        <p className="text-[#88929b]">Interactive visualization of equipment relationships, dependencies, and lineage.</p>
      </div>

      <div className="flex-1 overflow-hidden rounded-xl border border-[#334155] bg-[#0e141a]">
        {loading ? (
          <div className="flex h-full items-center justify-center text-[#88929b]">Loading graph data...</div>
        ) : (
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <Background color="#334155" gap={16} />
            <Controls style={{ background: '#161c22', border: '1px solid #334155', fill: '#dde3eb' }} />
            <MiniMap nodeColor="#0ea5e9" maskColor="rgba(14, 20, 26, 0.8)" style={{ background: '#161c22', border: '1px solid #334155' }} />
          </ReactFlow>
        )}
      </div>
    </div>
  );
}
