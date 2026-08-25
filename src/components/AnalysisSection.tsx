'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, LineChart, TrendingUp, Clock, Award, Target, RotateCcw } from 'lucide-react';

interface SubjectItem {
  name: string;
  progress: number;
  completed: number;
  total: number;
}

const subjects: SubjectItem[] = [
  { name: 'Physics', progress: 12, completed: 15, total: 129 },
  { name: 'Mathematics', progress: 8, completed: 7, total: 88 },
  { name: 'Chemistry', progress: 5, completed: 4, total: 88 },
  { name: 'English', progress: 20, completed: 9, total: 45 },
];

const accuracyData = [
  { day: 'Wed', accuracy: 45 },
  { day: 'Thu', accuracy: 52 },
  { day: 'Fri', accuracy: 48 },
  { day: 'Sat', accuracy: 60 },
  { day: 'Sun', accuracy: 68 },
  { day: 'Mon', accuracy: 74 },
  { day: 'Tue', accuracy: 78 },
];

const studyTimeData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 60 },
  { day: 'Wed', minutes: 30 },
  { day: 'Thu', minutes: 75 },
  { day: 'Fri', minutes: 50 },
  { day: 'Sat', minutes: 90 },
  { day: 'Sun', minutes: 65 },
];

const weakTopicSubjects = ['Physics', 'Chemistry', 'English', 'Mathematics'];

interface WeakTopic {
  topic: string;
  accuracy: number;
  attempts: number;
}

const weakTopicsData: Record<string, WeakTopic[]> = {
  Physics: [
    { topic: 'Electrostatic Potential', accuracy: 32, attempts: 14 },
    { topic: 'Capacitance', accuracy: 41, attempts: 9 },
    { topic: 'Current Electricity', accuracy: 48, attempts: 11 },
  ],
  Mathematics: [
    { topic: 'Definite Integrals', accuracy: 28, attempts: 12 },
    { topic: 'Probability', accuracy: 38, attempts: 8 },
    { topic: 'Matrices & Determinants', accuracy: 45, attempts: 10 },
  ],
  Chemistry: [
    { topic: 'Chemical Kinetics', accuracy: 35, attempts: 7 },
    { topic: 'Solutions', accuracy: 44, attempts: 12 },
    { topic: 'Coordination Compounds', accuracy: 49, attempts: 6 },
  ],
  English: [
    { topic: 'Reading Comprehension', accuracy: 42, attempts: 9 },
    { topic: 'Writing Skills', accuracy: 46, attempts: 5 },
  ],
};

interface TestAttempt {
  id: string;
  name: string;
  date: string;
  correct: string;
  incorrect: string;
  skipped: string;
  accuracy: string;
  // detail analysis
  score: string;
  timeTaken: string;
  rank: string;
  percentile: string;
  topicBreakdown: { topic: string; correct: number; total: number }[];
}

const recentAttempts: TestAttempt[] = [
  {
    id: '1',
    name: 'Mock Test Evaluation',
    date: 'Aug 25, 2026',
    correct: '0/5',
    incorrect: '4/5',
    skipped: '1',
    accuracy: '0%',
    score: '0/70',
    timeTaken: '18 mins',
    rank: '—',
    percentile: '—',
    topicBreakdown: [
      { topic: 'Electrostatics', correct: 0, total: 2 },
      { topic: 'Current Electricity', correct: 0, total: 2 },
      { topic: 'Optics', correct: 0, total: 1 },
    ],
  },
  {
    id: '2',
    name: 'Physics Chapter Test — Electrostatics',
    date: 'Aug 23, 2026',
    correct: '12/15',
    incorrect: '2/15',
    skipped: '1',
    accuracy: '80%',
    score: '44/60',
    timeTaken: '42 mins',
    rank: '#214',
    percentile: '92nd',
    topicBreakdown: [
      { topic: 'Electric Charges & Fields', correct: 5, total: 5 },
      { topic: 'Electrostatic Potential', correct: 4, total: 6 },
      { topic: 'Capacitance', correct: 3, total: 4 },
    ],
  },
  {
    id: '3',
    name: 'Mathematics Quiz — Relations & Functions',
    date: 'Aug 21, 2026',
    correct: '6/10',
    incorrect: '3/10',
    skipped: '1',
    accuracy: '60%',
    score: '24/40',
    timeTaken: '27 mins',
    rank: '#689',
    percentile: '74th',
    topicBreakdown: [
      { topic: 'Relations', correct: 3, total: 4 },
      { topic: 'Functions', correct: 2, total: 4 },
      { topic: 'Inverse Trigonometry', correct: 1, total: 2 },
    ],
  },
];

const accuracyAvg = Math.round(accuracyData.reduce((s, d) => s + d.accuracy, 0) / accuracyData.length);
const maxStudyMinutes = Math.max(...studyTimeData.map((d) => d.minutes));

// Build SVG polyline points from accuracy data (chart box: 10..310 x, 5..125 y)
const accuracyPoints = accuracyData
  .map((d, i) => {
    const x = 10 + i * ((300 - 10) / (accuracyData.length - 1));
    const y = 125 - (d.accuracy / 100) * 120;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  })
  .join(' ');

export const AnalysisSection: React.FC<{ onActionTrigger?: (msg: string) => void }> = ({
  onActionTrigger,
}) => {
  const [selectedSubject, setSelectedSubject] = useState('Physics');
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);

  const weakTopics = weakTopicsData[selectedSubject] ?? [];

  return (
    <section className="space-y-5">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Analysis</h2>
          <p className="text-[11px] font-medium text-gray-400 mt-0.5">
            Track your subject progress, accuracy and test performance
          </p>
        </div>
        <button
          onClick={() => onActionTrigger?.('Opening Full Analysis Report...')}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 rounded-lg border border-neutral-500/10 px-3 py-1.5 hover:text-white hover:border-neutral-400 transition-colors"
        >
          <LineChart className="h-4 w-4 text-gray-300" />
          <span>Full Report</span>
        </button>
      </div>

      {/* Row 1: Subject-wise Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {subjects.map((sub) => {
          const radius = 34;
          const circumference = 2 * Math.PI * radius;
          const dashOffset = circumference - (sub.progress / 100) * circumference;
          return (
            <div
              key={sub.name}
              onClick={() => onActionTrigger?.(`Selected subject: ${sub.name}`)}
              className="group rounded-md bg-black border border-neutral-500/10 p-4 cursor-pointer hover:border-neutral-400/50 transition-all shadow-sm flex flex-col items-center"
            >
              {/* Subject Name */}
              <span className="text-sm font-semibold text-white group-hover:text-[#269485] transition-colors mb-3">
                {sub.name}
              </span>

              {/* Circular Progress */}
              <div className="relative">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="#262626"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="url(#subjectProgressGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-500"
                  />
                  <defs>
                    <linearGradient id="subjectProgressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#269485" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">{sub.progress}%</span>
                </div>
              </div>

              {/* Topics Completed */}
              <span className="text-[10px] text-gray-400 mt-3">
                {sub.completed}/{sub.total} topics completed
              </span>
            </div>
          );
        })}
      </div>

      {/* Row 2: Two Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Graph 1: Accuracy Trend */}
        <div className="rounded-md bg-black border border-neutral-500/10 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">Accuracy trend</span>
            <button className="flex items-center gap-1 text-xs font-medium text-gray-400 bg-black px-2.5 py-1 rounded-md border border-neutral-500/10 hover:text-white transition-colors">
              <span>This Week</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-2xl font-bold text-white">{accuracyAvg}%</span>
            <span className="text-[11px] font-medium text-gray-400">avg this week</span>
          </div>

          <div className="mt-4 pt-2">
            <div className="flex items-end justify-between h-32 px-2 relative border-b border-neutral-500/10">
              {/* Horizontal Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30 text-[9px] text-gray-500">
                <div className="border-b border-neutral-700 pb-1">100</div>
                <div className="border-b border-neutral-700 pb-1">75</div>
                <div className="border-b border-neutral-700 pb-1">50</div>
                <div className="border-b border-neutral-700 pb-1">25</div>
                <div>0</div>
              </div>

              {/* Trend SVG Line */}
              <svg className="absolute inset-0 h-full w-full overflow-visible pointer-events-none" viewBox="0 0 310 130" preserveAspectRatio="none">
                <polyline
                  points={accuracyPoints}
                  fill="none"
                  stroke="#269485"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>

              {accuracyData.map((d) => (
                <div key={d.day} className="flex flex-col items-center z-10">
                  <div className="text-[10px] text-gray-400 mt-2 font-medium">{d.day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Graph 2: Study Time */}
        <div className="rounded-md bg-black border border-neutral-500/10 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">Study time</span>
            <button className="flex items-center gap-1 text-xs font-medium text-gray-400 bg-black px-2.5 py-1 rounded-md border border-neutral-500/10 hover:text-white transition-colors">
              <span>This Week</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-2xl font-bold text-white">7h 15m</span>
            <span className="text-[11px] font-medium text-gray-400">this week</span>
          </div>

          <div className="mt-4">
            <div className="flex items-end justify-between h-32 px-2 gap-2 border-b border-neutral-500/10">
              {studyTimeData.map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-1.5 flex-1 h-full justify-end">
                  <span className="text-[9px] font-medium text-gray-400">{d.minutes}m</span>
                  <div
                    className="w-full max-w-[28px] rounded-t-sm bg-gradient-to-t from-[#269485]/60 to-[#269485] transition-all duration-500"
                    style={{ height: `${(d.minutes / maxStudyMinutes) * 100}%` }}
                  ></div>
                  <span className="text-[10px] text-gray-400 font-medium">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Weak Topics */}
      <div className="rounded-md bg-black border border-neutral-500/10 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-white">Weak Topics</span>
          <span className="text-xs font-medium text-gray-400">Improvement areas</span>
        </div>

        {/* Subject Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {weakTopicSubjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${
                selectedSubject === sub
                  ? 'bg-[#269485]/10 text-[#269485] border border-[#269485]'
                  : 'bg-black text-gray-400 border border-neutral-500/10 hover:text-white hover:border-neutral-400/50'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Weak Topics List */}
        <div className="divide-y divide-neutral-500/10 border border-neutral-500/10 rounded-md overflow-hidden">
          {weakTopics.map((wt) => (
            <div
              key={wt.topic}
              className="flex items-center justify-between gap-3 px-4 py-3 bg-black hover:bg-neutral-950/60 transition-colors"
            >
              {/* Topic Info */}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">{wt.topic}</div>
                <div className="text-[10px] text-gray-400 mt-0.5">{wt.attempts} attempts this month</div>
              </div>

              {/* Accuracy + Action */}
              <div className="flex items-center gap-5 shrink-0">
                <span
                  className={`text-xs font-bold ${
                    wt.accuracy < 35 ? 'text-red-400' : wt.accuracy < 50 ? 'text-amber-400' : 'text-[#269485]'
                  }`}
                >
                  {wt.accuracy}%
                </span>
                <button
                  onClick={() => onActionTrigger?.(`Starting practice: ${wt.topic}`)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-[#269485] hover:underline transition-all"
                >
                  <span>Practice</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Recent Test Attempts (with expandable analysis) */}
      <div className="rounded-md bg-black border border-neutral-500/10 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-white">Recent test attempts</span>
          <button
            onClick={() => onActionTrigger?.('Navigating to Mock Tests list...')}
            className="flex items-center gap-1 text-xs font-medium text-[#269485] hover:text-[#32b2a0] transition-colors"
          >
          
          </button>
        </div>

        <div className="space-y-3">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-3 px-4 pb-2 border-b border-neutral-500/10 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
            <span className="col-span-4">Test Name</span>
            <span className="col-span-2">Date</span>
            <span className="col-span-1 text-center text-emerald-400">Correct</span>
            <span className="col-span-1 text-center text-red-400">Incorrect</span>
            <span className="col-span-1 text-center">Skipped</span>
            <span className="col-span-1 text-center">Accuracy</span>
            <span className="col-span-2 text-right">Analysis</span>
          </div>

          {recentAttempts.map((attempt) => {
            const isExpanded = expandedAttemptId === attempt.id;
            return (
              <div key={attempt.id} className="rounded-md border border-neutral-500/10 overflow-hidden">
                {/* Table Row (Desktop) */}
                <div className="hidden md:grid grid-cols-12 gap-3 items-center px-4 py-3 bg-black hover:bg-neutral-950/60 transition-colors cursor-pointer" onClick={() => setExpandedAttemptId(isExpanded ? null : attempt.id)}>
                  <div className="col-span-4">
                    <div className="text-xs font-semibold text-white truncate">{attempt.name}</div>
                  </div>
                  <div className="col-span-2 text-[11px] text-gray-400">{attempt.date}</div>
                  <div className="col-span-1 text-center text-xs font-bold text-emerald-400">{attempt.correct}</div>
                  <div className="col-span-1 text-center text-xs font-bold text-red-400">{attempt.incorrect}</div>
                  <div className="col-span-1 text-center text-xs font-bold text-gray-300">{attempt.skipped}</div>
                  <div className="col-span-1 text-center text-xs font-bold text-white">{attempt.accuracy}</div>
                  <div className="col-span-2 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedAttemptId(isExpanded ? null : attempt.id);
                      }}
                      className="flex items-center gap-1 text-[11px] font-semibold text-[#269485] hover:underline transition-all"
                    >
                      <span>{isExpanded ? 'Hide' : 'See Analysis'}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Stacked Card (Mobile) */}
                <div className="md:hidden p-4 bg-black space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-semibold text-white">{attempt.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{attempt.date}</p>
                    </div>
                    <button
                      onClick={() => setExpandedAttemptId(isExpanded ? null : attempt.id)}
                      className="flex items-center gap-1 text-[11px] font-semibold text-[#269485]"
                    >
                      <span>{isExpanded ? 'Hide' : 'Detail'}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="rounded-md border border-neutral-500/10 py-2">
                      <div className="text-xs font-bold text-emerald-400">{attempt.correct}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">correct</div>
                    </div>
                    <div className="rounded-md border border-neutral-500/10 py-2">
                      <div className="text-xs font-bold text-red-400">{attempt.incorrect}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">incorrect</div>
                    </div>
                    <div className="rounded-md border border-neutral-500/10 py-2">
                      <div className="text-xs font-bold text-gray-300">{attempt.skipped}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">skipped</div>
                    </div>
                    <div className="rounded-md border border-neutral-500/10 py-2">
                      <div className="text-xs font-bold text-white">{attempt.accuracy}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Accuracy</div>
                    </div>
                  </div>
                </div>

                {/* Expandable Test Analysis Panel */}
                {isExpanded && (
                  <div className="border-t border-neutral-500/10 bg-neutral-950/50 p-4 space-y-4">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="rounded-md bg-black border border-neutral-500/10 p-3 text-center">
                        <Award className="h-4 w-4 text-[#269485] mx-auto mb-1" />
                        <div className="text-sm font-bold text-white">{attempt.score}</div>
                        <div className="text-[10px] font-medium text-gray-400 mt-0.5">Score</div>
                      </div>
                      <div className="rounded-md bg-black border border-neutral-500/10 p-3 text-center">
                        <Target className="h-4 w-4 text-[#269485] mx-auto mb-1" />
                        <div className="text-sm font-bold text-white">{attempt.accuracy}</div>
                        <div className="text-[10px] font-medium text-gray-400 mt-0.5">Accuracy</div>
                      </div>
                      <div className="rounded-md bg-black border border-neutral-500/10 p-3 text-center">
                        <Clock className="h-4 w-4 text-[#269485] mx-auto mb-1" />
                        <div className="text-sm font-bold text-white">{attempt.timeTaken}</div>
                        <div className="text-[10px] font-medium text-gray-400 mt-0.5">Time Taken</div>
                      </div>
                      <div className="rounded-md bg-black border border-neutral-500/10 p-3 text-center">
                        <TrendingUp className="h-4 w-4 text-[#269485] mx-auto mb-1" />
                        <div className="text-sm font-bold text-white">{attempt.rank}</div>
                        <div className="text-[10px] font-medium text-gray-400 mt-0.5">Rank · {attempt.percentile} %ile</div>
                      </div>
                    </div>

                    {/* Topic-wise Breakdown */}
                    <div>
                      <div className="text-xs font-semibold text-white mb-2.5">Topic-wise performance</div>
                      <div className="space-y-2.5">
                        {attempt.topicBreakdown.map((tb) => {
                          const pct = Math.round((tb.correct / tb.total) * 100);
                          return (
                            <div key={tb.topic} className="flex items-center gap-3">
                              <span className="w-40 truncate text-[11px] font-medium text-gray-300">{tb.topic}</span>
                              <div className="flex-1 h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${pct}%` }}
                                ></div>
                              </div>
                              <span className="w-12 text-right text-[11px] font-semibold text-gray-400">
                                {tb.correct}/{tb.total}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Re-attempt Action */}
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => onActionTrigger?.(`Re-attempting: ${attempt.name}`)}
                        className="flex items-center gap-1.5 rounded-md border border-neutral-500/10 bg-black px-3 py-1.5 text-[11px] font-semibold text-white hover:border-neutral-400/50 hover:bg-neutral-900 transition-all"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Re-attempt Test</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
