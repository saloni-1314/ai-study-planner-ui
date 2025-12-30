import { StudyPlanObject } from "@/types";

export default function Table({ plan }: { plan: StudyPlanObject[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {plan.map((p, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow-md p-5 border-l-4 border-indigo-500"
        >
          <h3 className="font-bold text-indigo-700 mb-2">{p.day}</h3>

          <p className="text-gray-700 text-sm">
            <span className="font-semibold">Topics:</span>{" "}
            {Array.isArray(p.topics) ? p.topics.join(", ") : p.topics}
          </p>

          {p.subtopics && (
            <ul className="list-disc pl-5 text-sm text-gray-600 mt-2">
              {p.subtopics.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          )}

          {p.hours && (
            <p className="text-sm text-gray-500 mt-2">
              ⏱ {p.hours} hours
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
