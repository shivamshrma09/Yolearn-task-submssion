'use client';

import React from 'react';
import { Phone, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { MdCalendarMonth, MdOutlineBook } from 'react-icons/md';
import { GrTest } from 'react-icons/gr';

interface LessonCard {
  id: string;
  title: string;
  subject: string;
  type: 'Theory' | 'Topic Quiz';
  instructor?: string;
  instructorTitle?: 'Sir' | 'Mam';
  instructorImage?: string;
  hasQuiz?: boolean;
  isCompleted?: boolean;
}

const lessons: LessonCard[] = [
  {
    id: '1',
    title: '1.1 Introduction',
    subject: 'Math (Relation and Functions)',
    type: 'Theory',
    instructor: 'R. K. Sharma',
    instructorTitle: 'Sir',
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Jiya_Bedi_Grade_9-12.webp',
  },
  {
    id: '2',
    title: 'The Last Lesson (The Narrative)',
    subject: 'English ( The Last Lesson )',
    type: 'Theory',
    instructor: 'A. K. Gupta',
    instructorTitle: 'Sir',
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Shlok_Ranganathan_Grade_9-12.webp',
  },
  {
    id: '3',
    title: 'The Last Lesson (The Narrative)',
    subject: 'English ( The Last Lesson )',
    type: 'Topic Quiz',
    hasQuiz: true,
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Noor_Walia_Grade_9-12.webp',
  },
  {
    id: '4',
    title: '1.1 Types of Solutions',
    subject: 'Chemistry (Solutions)',
    type: 'Theory',
    instructor: 'S. Mehta',
    instructorTitle: 'Sir',
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Ketan%20Mistry_Grade%209-12_GSEB.webp',
  },
  {
    id: '5',
    title: '1.1 Types of Solutions',
    subject: 'Chemistry (Solutions)',
    type: 'Topic Quiz',
    hasQuiz: true,
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Ketan%20Mistry_Grade%209-12_GSEB.webp',
  },
  {
    id: '6',
    title: '1.1 INTRODUCTION',
    subject: 'Physics (Electric charges and fields)',
    type: 'Theory',
    instructor: 'A. K. Gupta',
    instructorTitle: 'Sir',
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Shlok_Ranganathan_Grade_9-12.webp',
  },
  {
    id: '7',
    title: '1.1 INTRODUCTION',
    subject: 'Physics (Electric charges and fields)',
    type: 'Topic Quiz',
    hasQuiz: true,
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Shlok_Ranganathan_Grade_9-12.webp',
  },
  {
    id: '8',
    title: '1.1 Introduction',
    subject: 'Math (Relation and Functions)',
    type: 'Topic Quiz',
    hasQuiz: true,
    isCompleted: true,
    instructorImage: 'https://ik.imagekit.io/65r8trhr8/Tutor_Jiya_Bedi_Grade_9-12.webp',
  },
];

export const TodayPlanCarousel: React.FC<{ onActionTrigger?: (msg: string) => void }> = ({
  onActionTrigger,
}) => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const cardWidth = 303;
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="space-y-4">
      {/* Headings */}
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
          Continue your preparation
        </h1>
        <div className="flex items-center justify-between mt-6">
          <p className="text-base font-semibold text-gray-300">Today's goal</p>
          <button className="flex items-center gap-1.5 text-gray-300 rounded-lg border border-neutral-500/20 px-3 py-1 text-sm font-medium hover:text-white hover:border-neutral-400 transition-colors">
            <MdCalendarMonth className="h-4 w-4 text-gray-300" />
            <span>View Weekly schedule</span>
          </button>
        </div>
      </div>

      {/* Cards List / Carousel Grid */}
      <div className="relative group">
        <div ref={scrollContainerRef} className="flex overflow-x-auto gap-3 no-scrollbar snap-x pb-2 pr-12">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="min-w-[280px] max-w-[300px] flex-shrink-0 snap-start rounded-lg border border-neutral-500/20 flex flex-col hover:border-neutral-400/50 transition-all overflow-hidden bg-black shadow-lg"
            >
              {/* Teacher Image Container */}
              <div className="w-full h-64 pt-2 px-2 relative flex items-center justify-center">
                <div className="w-full h-full rounded-md overflow-hidden bg-gradient-to-b from-[#1a1c23] to-[#0f1015]">
                  <img
                    src={lesson.instructorImage}
                    alt={lesson.instructor || 'Teacher'}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                 {/* Badge Tag (Light Black theme) */}
                 <span className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold tracking-wide backdrop-blur-md bg-[#161616]/85 text-gray-300 border border-neutral-700/50 shadow-md">
                   {lesson.type === 'Theory' ? (
                     <MdOutlineBook className="h-3.5 w-3.5 text-gray-300" />
                   ) : (
                     <GrTest className="h-3.5 w-3.5 text-gray-300" />
                   )}
                   {lesson.type}
                 </span>
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col flex-1">
                {/* Title */}
                <h2 className="font-bold text-gray-100 text-md">
                  {lesson.title}
                </h2>

                {/* Subject Name */}
                <p className="text-[14px] font-bold  text-gray-400  mt-0.5 ">
                  {lesson.subject.toLowerCase()}
                </p>

                {lesson.instructor ? (
                  <p className="text-sm text-gray-400 mt-1">
                    by{' '}
                    <span className="font-medium text-gray-300">
                      {lesson.instructorTitle
                        ? `${lesson.instructor} ${lesson.instructorTitle}`
                        : lesson.instructor}
                    </span>
                  </p>
                ) : (
                  <div className="h-4" />
                )}

                {/* Spacer */}
                <div className="flex-1 min-h-[12px]" />

                {/* Bottom Action Buttons */}
                <div className="mt-3">
                  {lesson.hasQuiz ? (
                    <button
                      disabled={lesson.isCompleted}
                      onClick={() => onActionTrigger?.('Starting Topic Quiz...')}
                      className={`w-full py-2.5 rounded-md font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                        lesson.isCompleted
                          ? 'bg-neutral-800 text-gray-400 cursor-not-allowed border border-neutral-700/40'
                          : 'bg-white text-black hover:bg-gray-200'
                      }`}
                    >
                      <img
                        src="https://ik.imagekit.io/65r8trhr8/Screenshot_2026-08-25_124446-removebg-preview.png"
                        alt="Quiz Icon"
                        className="h-5 w-5 object-contain"
                      />
                      <span>{lesson.isCompleted ? 'Completed' : 'Start Quiz'}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 w-full">
                      {/* Live Class Button (85% Area) */}
                      <button
                        onClick={() => onActionTrigger?.('Joining Live Class...')}
                        className="flex-1 py-2.5 px-3 rounded-md bg-white text-black font-bold text-xs hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <Phone className="h-3.5 w-3.5 fill-black" />
                        <span>Live Class</span>
                      </button>

                      {/* Chat Button (Icon Only) */}
                      <button
                        onClick={() => onActionTrigger?.('Opening Chat Lesson...')}
                        className="p-2.5 rounded-md bg-black text-gray-300 hover:text-white hover:bg-[#151515] border border-neutral-500/20 transition-colors flex items-center justify-center shrink-0"
                        title="Chat Lesson"
                      >
                        <MessageSquare className="h-4 w-4 text-gray-300" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side Navigation Arrows */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          <button
            onClick={() => scrollByCard('left')}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1f1f1f] border border-neutral-500/20 text-gray-300 shadow-lg cursor-pointer hover:bg-[#269485] hover:text-white transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollByCard('right')}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1f1f1f] border border-neutral-500/20 text-gray-300 shadow-lg cursor-pointer hover:bg-[#269485] hover:text-white transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
};