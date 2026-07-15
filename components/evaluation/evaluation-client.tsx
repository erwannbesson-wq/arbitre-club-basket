"use client";

import { useState } from "react";
import { EvaluationForm } from "./evaluation-form";
import { EvaluationHistory } from "./evaluation-history";

interface RefereeOption {
  id: string;
  name: string;
  club: string;
}

export function EvaluationClient({ referees }: { referees: RefereeOption[] }) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-16">
      <EvaluationForm referees={referees} onSaved={() => setRefreshKey((k) => k + 1)} />
      <div>
        <h2 className="text-2xl font-black text-secondary mb-6">Historique et progression</h2>
        <EvaluationHistory refreshKey={refreshKey} />
      </div>
    </div>
  );
}
