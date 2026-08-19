import React, { useState } from 'react';
import {
  Repeat,
  Sparkles,
  TrendingDown,
  CheckCircle2,
  Send,
  BarChart3,
  Award,
  Layers,
  ArrowDown,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { INITIAL_FEEDBACK_METRICS } from '../../data/mockData';
import { useHospital } from '../../context/HospitalContext';

export const FeedbackLoopView: React.FC = () => {
  const { currentUser, addToast } = useHospital();
  const [feedbackCategory, setFeedbackCategory] = useState('ICU Bed Allocation');
  const [feedbackRating, setFeedbackRating] = useState<'Accurate & Helpful' | 'Slightly Overallocated' | 'Underallocated'>('Accurate & Helpful');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addToast('Feedback Submitted', 'Clinical validation note incorporated into nightly model retraining weight updates.', 'success');
    setTimeout(() => {
      setFeedbackNote('');
      setSubmitted(false);
    }, 3000);
  };

  const FEEDBACK_PIPELINE_STEPS = [
    { title: 'Predicted Demand', desc: 'DeepAR Ingress Time-Series', color: 'text-[#C39A7A]' },
    { title: 'Actual Outcome', desc: 'Real Hospital Census Telemetry', color: 'text-[#DBD0C5]' },
    { title: 'Compare & Triage', desc: 'Hourly Residual Calculus', color: 'text-[#B9AEA4]' },
    { title: 'Measure Error', desc: 'MAPE & Divergence Index (3.1%)', color: 'text-[#C59A62]' },
    { title: 'Model Feedback', desc: 'Loss Penalty Gradient', color: 'text-[#7C987D]' },
    { title: 'Improved Prediction', desc: 'Continuous Neural Calibration', color: 'text-[#C39A7A]' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Top Header Summary */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C39A7A]/15 border border-[#C39A7A]/30 text-[#C39A7A] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              CLOSED-LOOP MACHINE LEARNING
            </span>
            <span className="text-xs text-[#81776F]">Continuous Model Retraining</span>
          </div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Prediction & Performance Feedback Loop
          </h2>
          <p className="text-xs text-[#81776F]">
            How CareSetu continuously benchmarks prediction residuals against real clinical outcomes to refine future recommendations.
          </p>
        </div>

        {/* 3 Core Performance Scorecards */}
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <div className="px-3 py-2 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 text-center">
            <span className="text-[10px] text-[#81776F] block">Model MAPE</span>
            <span className="text-sm font-bold text-[#7C987D]">3.1%</span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 text-center">
            <span className="text-[10px] text-[#81776F] block">Clinician Acceptance</span>
            <span className="text-sm font-bold text-[#C39A7A]">94.7%</span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 text-center">
            <span className="text-[10px] text-[#81776F] block">Wait Time Delta</span>
            <span className="text-sm font-bold text-[#7C987D]">↓ 22.8%</span>
          </div>
        </div>
      </div>

      {/* Section 20 Visual Pipeline: Continuous Learning Workflow */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4">
        <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading flex items-center gap-2">
          <Repeat className="w-4 h-4 text-[#C39A7A]" />
          Continuous Learning Architecture
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {FEEDBACK_PIPELINE_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#191715] border border-[#DBD0C5]/10 space-y-1 relative group hover:border-[#C39A7A]/30 transition-colors"
            >
              <div className="text-[10px] font-mono text-[#81776F] flex items-center justify-between">
                <span>STAGE 0{idx + 1}</span>
                {idx < 5 && <ArrowRight className="w-3 h-3 text-[#DBD0C5]/20 hidden lg:block" />}
              </div>
              <div className={`text-xs font-bold ${step.color} mt-1`}>{step.title}</div>
              <p className="text-[11px] text-[#81776F] leading-snug">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Accuracy Chart & Clinician Feedback Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 cols: Historical MAPE & Accuracy Chart */}
        <div className="lg:col-span-7 bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/5">
            <div>
              <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
                7-Day Ingress Residuals & Accuracy
              </h3>
              <p className="text-xs text-[#81776F]">Daily predicted volume vs recorded HIS admissions</p>
            </div>
            <span className="text-xs font-mono text-[#7C987D] bg-[#7C987D]/10 px-2 py-0.5 rounded border border-[#7C987D]/20">
              Low Divergence
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={INITIAL_FEEDBACK_METRICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(219, 208, 197, 0.05)" vertical={false} />
                <XAxis dataKey="date" stroke="#81776F" fontSize={11} tickLine={false} />
                <YAxis stroke="#81776F" fontSize={11} tickLine={false} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#272421] border border-[#DBD0C5]/20 rounded-lg p-2.5 shadow-elevated text-xs font-mono">
                          <div className="text-[#F2ECE6] font-bold mb-1">{label}</div>
                          {payload.map((entry, idx) => (
                            <div key={idx} className="flex justify-between gap-4 text-[11px]">
                              <span style={{ color: entry.color }}>{entry.name}:</span>
                              <span className="font-semibold text-[#F2ECE6]">{entry.value}</span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line type="monotone" dataKey="predictedDemand" name="Predicted Demand" stroke="#C39A7A" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="actualDemand" name="Actual Ingress" stroke="#DBD0C5" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 cols: Human-in-the-Loop Clinician Feedback Input */}
        <div className="lg:col-span-5 bg-[#272421] rounded-xl p-5 border border-[#DBD0C5]/15 shadow-elevated flex flex-col justify-between">
          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            <div>
              <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
                Clinician Feedback Gate
              </h3>
              <p className="text-xs text-[#81776F]">
                Provide clinical evaluations on AI recommendations to tune model loss weights.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#B9AEA4] font-medium">Recommendation Domain</label>
              <select
                value={feedbackCategory}
                onChange={(e) => setFeedbackCategory(e.target.value)}
                className="w-full bg-[#191715] border border-[#DBD0C5]/10 rounded-lg px-3 py-2 text-xs text-[#F2ECE6] focus:outline-none"
              >
                <option value="ICU Bed Allocation">ICU Bed Allocation</option>
                <option value="Emergency Physician Roster">Emergency Physician Roster</option>
                <option value="CT Scanner Throughput">CT Scanner Throughput</option>
                <option value="Outpatient Triage Pacing">Outpatient Triage Pacing</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#B9AEA4] font-medium">Clinical Accuracy Assessment</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Accurate & Helpful', 'Slightly Overallocated', 'Underallocated'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFeedbackRating(r)}
                    className={`p-2 rounded-lg text-center border text-[10px] transition-colors ${
                      feedbackRating === r
                        ? 'bg-[#C39A7A]/20 border-[#C39A7A]/40 text-[#C39A7A] font-semibold'
                        : 'bg-[#191715] border-[#DBD0C5]/10 text-[#81776F] hover:text-[#DBD0C5]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#B9AEA4] font-medium">Physician Clinical Notes</label>
              <textarea
                rows={3}
                value={feedbackNote}
                onChange={(e) => setFeedbackNote(e.target.value)}
                placeholder="E.g., Friday evening monsoon rain required 2 extra trauma beds rather than 1..."
                className="w-full bg-[#191715] border border-[#DBD0C5]/10 rounded-lg p-2.5 text-xs text-[#F2ECE6] focus:outline-none focus:border-[#C39A7A]/50 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] font-semibold text-xs rounded-lg transition-subtle flex items-center justify-center gap-2 shadow-surface hover:-translate-y-0.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Model Feedback</span>
            </button>
          </form>

          {submitted && (
            <div className="mt-3 p-2.5 rounded-lg bg-[#7C987D]/10 border border-[#7C987D]/30 text-xs text-[#7C987D] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Feedback logged in hospital reinforcement tuning pool.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
