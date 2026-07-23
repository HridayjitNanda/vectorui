'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Question, AnswerValue } from '@/types/interview';

// Answer Component Imports
import ChoiceCards from './answers/ChoiceCards';
import MultiSelect from './answers/MultiSelect';
import TextInput from './answers/TextInput';
import BudgetSlider from './answers/BudgetSlider';
import DatePicker from './answers/DatePicker';
import LocationSearch from './answers/LocationSearch';
import Dropdown from './answers/Dropdown';
import TagSelection from './answers/TagSelection';
import Toggle from './answers/Toggle';
import YesNo from './answers/YesNo';

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  answer: AnswerValue;
  direction: 'forward' | 'backward';
  onAnswerChange: (val: AnswerValue) => void;
  onNext: () => void;
  onPrev: () => void;
  canPrev: boolean;
}

export default function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  answer,
  direction,
  onAnswerChange,
  onNext,
  onPrev,
  canPrev,
}: QuestionCardProps) {
  // Check if answer is provided to enable Next button if required
  const hasAnswer =
    question.type === 'budget' ||
    question.type === 'toggle' ||
    (answer !== null &&
    answer !== undefined &&
    answer !== '' &&
    !(Array.isArray(answer) && answer.length === 0));

  const isNextDisabled = question.required && !hasAnswer;

  const slideVariants = {
    enter: (dir: 'forward' | 'backward') => ({
      x: dir === 'forward' ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: 'forward' | 'backward') => ({
      x: dir === 'forward' ? -40 : 40,
      opacity: 0,
    }),
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={question.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="bg-white rounded-3xl border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] p-6 sm:p-10 relative"
        >
          {/* Top Question Counter Badge */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#1E1E2A] bg-[#FFD84D] px-3 py-1 rounded-xl border border-[#1E1E2A]">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            {question.required && (
              <span className="text-xs font-heading font-extrabold text-[#FF7B6B]">* Required</span>
            )}
          </div>

          {/* Question Title & Subtext */}
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#1E1E2A] leading-snug mb-2">
            {question.text}
          </h2>
          {question.subtext && (
            <p className="font-body text-[#1E1E2A]/75 text-sm sm:text-base mb-4">
              {question.subtext}
            </p>
          )}

          {/* Answer Component Render */}
          <div className="min-h-[160px] py-2">
            {question.type === 'choice' && question.options && (
              <ChoiceCards
                options={question.options}
                value={answer}
                onChange={(val) => {
                  onAnswerChange(val);
                }}
              />
            )}

            {question.type === 'multi' && question.options && (
              <MultiSelect
                options={question.options}
                value={answer}
                onChange={(val) => onAnswerChange(val)}
              />
            )}

            {question.type === 'text' && (
              <TextInput
                value={answer}
                onChange={(val) => onAnswerChange(val)}
                placeholder={question.placeholder}
              />
            )}

            {question.type === 'budget' && question.sliderConfig && (
              <BudgetSlider
                config={question.sliderConfig}
                value={answer}
                onChange={(val) => onAnswerChange(val)}
              />
            )}

            {question.type === 'date' && (
              <DatePicker value={answer} onChange={(val) => onAnswerChange(val)} />
            )}

            {question.type === 'location' && (
              <LocationSearch
                value={answer}
                onChange={(val) => onAnswerChange(val)}
              />
            )}

            {question.type === 'dropdown' && question.options && (
              <Dropdown
                options={question.options}
                value={answer}
                onChange={(val) => onAnswerChange(val)}
                placeholder={question.placeholder}
              />
            )}

            {question.type === 'tags' && question.options && (
              <TagSelection
                options={question.options}
                value={answer}
                onChange={(val) => onAnswerChange(val)}
              />
            )}

            {question.type === 'toggle' && (
              <Toggle
                value={answer}
                onChange={(val) => onAnswerChange(val)}
                label={question.text}
              />
            )}

            {question.type === 'yesno' && (
              <YesNo value={answer} onChange={(val) => onAnswerChange(val)} />
            )}
          </div>

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t-2 border-[#1E1E2A]/10">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="px-5 py-2.5 rounded-xl font-heading font-bold text-xs sm:text-sm text-[#1E1E2A] bg-[#FFF1D6] border border-[#1E1E2A] hover:bg-[#FFD6B8] disabled:opacity-30 disabled:hover:bg-[#FFF1D6] transition-all cursor-pointer"
            >
              ← Previous
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={isNextDisabled}
              className={`px-7 py-3 font-heading font-extrabold text-xs sm:text-sm rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all cursor-pointer flex items-center gap-1.5 ${
                isNextDisabled
                  ? 'bg-gray-200 text-[#1E1E2A]/40 cursor-not-allowed border-gray-400 shadow-none'
                  : 'bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A]'
              }`}
            >
              <span>{questionIndex === totalQuestions - 1 ? 'Finish & Analyze 🚀' : 'Next →'}</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
