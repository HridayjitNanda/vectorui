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
    answer !== null &&
    answer !== undefined &&
    answer !== '' &&
    !(Array.isArray(answer) && answer.length === 0);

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
          className="bg-white rounded-3xl shadow-card border border-white/80 p-6 sm:p-10 relative"
        >
          {/* Top Question Counter Badge */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-coral bg-brand-coral/10 px-3 py-1 rounded-full">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            {question.required && (
              <span className="text-xs font-body text-text-muted">* Required</span>
            )}
          </div>

          {/* Question Title & Subtext */}
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue leading-snug mb-2">
            {question.text}
          </h2>
          {question.subtext && (
            <p className="font-body text-text-secondary text-sm sm:text-base mb-4">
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
                maxSelections={question.maxSelections}
              />
            )}

            {question.type === 'text' && (
              <TextInput
                value={answer}
                onChange={(val) => onAnswerChange(val)}
                placeholder={question.placeholder}
                multiline={question.text.length > 50}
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
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="px-5 py-2.5 rounded-xl font-body font-semibold text-sm text-text-secondary hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
            >
              ← Previous
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={isNextDisabled}
              className="px-7 py-3 bg-gradient-coral text-white font-heading font-semibold text-sm rounded-xl shadow-coral hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>{questionIndex === totalQuestions - 1 ? 'Finish & Analyze' : 'Next'}</span>
              <span>→</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
