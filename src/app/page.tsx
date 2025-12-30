"use client";

import React, { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import Table from "@/components/Table";
import { StudyPlanObject } from "@/types";

export default function Home() {
  const [fields, setFields] = useState<string[]>([""]);
  const [days, setDays] = useState("1");
  const [plan, setPlan] = useState<StudyPlanObject[]>([]);
  const [loading, setLoading] = useState(false);

  const addField = () => setFields([...fields, ""]);
  const removeField = (i: number) =>
    setFields(fields.filter((_, index) => index !== i));

  const updateField = (value: string, index: number) => {
    const copy = [...fields];
    copy[index] = value;
    setFields(copy);
  };

  const generatePlan = async () => {
    setLoading(true);
    const res = await fetch("/api/palm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topics: fields.join(", "), days }),
    });

    const data = await res.json();
    setPlan(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-indigo-700 text-center">
          Smart Study Planner
        </h1>
        <p className="text-center text-gray-600 mt-2">
          Generate a personalized study schedule using AI
        </p>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8 space-y-6">
          {/* Topics */}
          <div>
            <label className="font-semibold text-gray-700">
              Subjects / Topics
            </label>

            <div className="space-y-3 mt-3">
              {fields.map((field, i) => (
                <div key={i} className="flex gap-3">
                  <input
                    className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder="e.g. Data Structures"
                    value={field}
                    onChange={(e) => updateField(e.target.value, i)}
                  />
                  {fields.length > 1 && (
                    <button
                      onClick={() => removeField(i)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={addField}
              className="mt-3 text-indigo-600 flex items-center gap-2 text-sm"
            >
              <FaPlus /> Add another topic
            </button>
          </div>

          {/* Days */}
          <div className="flex items-center justify-between">
            <label className="font-semibold text-gray-700">
              Number of study days
            </label>
            <select
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="border rounded-lg p-2"
            >
              {[...Array(14)].map((_, i) => (
                <option key={i + 1}>{i + 1}</option>
              ))}
            </select>
          </div>

          {/* Action */}
          <button
            onClick={generatePlan}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
          >
            {loading ? "Generating Plan..." : "Generate Study Plan"}
          </button>
        </div>

        {/* Output */}
        {plan.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Your Study Plan
            </h2>
            <Table plan={plan} />
          </div>
        )}
      </div>
    </main>
  );
}
