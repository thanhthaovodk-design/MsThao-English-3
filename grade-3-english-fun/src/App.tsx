/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Shirt, 
  Gamepad2, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Star,
  BookOpen,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { units, UnitData } from './data';

type ExerciseType = 'vocabulary' | 'missingLetters' | 'multipleChoice' | 'reorder';

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<UnitData | null>(null);
  const [selectedType, setSelectedType] = useState<ExerciseType | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const reset = () => {
    setSelectedUnit(null);
    setSelectedType(null);
    setScore(0);
    setShowResult(false);
  };

  const goBack = () => {
    if (selectedType) {
      setSelectedType(null);
    } else {
      setSelectedUnit(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2D3436] font-sans selection:bg-[#FFEAA7]">
      {/* Header */}
      <header className="bg-white border-b-4 border-[#FAB1A0] p-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={reset}
          >
            <div className="bg-[#55EFC4] p-2 rounded-2xl shadow-[4px_4px_0px_0px_#00B894]">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[#2D3436]">
              English <span className="text-[#FF7675]">Fun!</span>
            </h1>
          </div>
          
          {selectedUnit && (
            <div className="flex items-center gap-2 bg-[#FFEAA7] px-4 py-1.5 rounded-full border-2 border-[#FDCB6E] font-bold text-sm">
              <Star className="w-4 h-4 text-[#E17055] fill-[#E17055]" />
              Score: {score}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {!selectedUnit ? (
            <UnitSelector key="unit-selector" onSelect={setSelectedUnit} />
          ) : !selectedType ? (
            <ExerciseSelector 
              key="exercise-selector" 
              unit={selectedUnit} 
              onSelect={setSelectedType} 
              onBack={goBack} 
            />
          ) : (
            <ExerciseContainer 
              key="exercise-container"
              unit={selectedUnit}
              type={selectedType}
              onBack={goBack}
              onScoreUpdate={(points) => setScore(s => s + points)}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer Decoration */}
      <footer className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#55EFC4] via-[#81ECEC] to-[#FAB1A0] pointer-events-none" />
    </div>
  );
}

function UnitSelector({ onSelect }: { onSelect: (unit: UnitData) => void, key?: string }) {
  const icons = {
    5: <Trophy className="w-12 h-12" />,
    6: <Shirt className="w-12 h-12" />,
    7: <Gamepad2 className="w-12 h-12" />,
  };

  const colors = {
    5: "bg-[#81ECEC] border-[#00CEC9] shadow-[#00CEC9]",
    6: "bg-[#FAB1A0] border-[#FF7675] shadow-[#FF7675]",
    7: "bg-[#A29BFE] border-[#6C5CE7] shadow-[#6C5CE7]",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid gap-6 sm:grid-cols-3"
    >
      <div className="col-span-full mb-4">
        <h2 className="text-3xl font-black text-[#2D3436] mb-2">Choose a Unit!</h2>
        <p className="text-[#636E72] font-medium">What do you want to learn today?</p>
      </div>

      {units.map((unit) => (
        <motion.button
          key={unit.id}
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(unit)}
          className={`
            ${colors[unit.id as keyof typeof colors]}
            p-8 rounded-[32px] border-4 border-b-8 text-white flex flex-col items-center gap-4
            transition-all duration-200
          `}
        >
          <div className="bg-white/20 p-4 rounded-full">
            {icons[unit.id as keyof typeof icons]}
          </div>
          <div className="text-center">
            <span className="text-xs font-black uppercase tracking-widest opacity-80">Unit {unit.id}</span>
            <h3 className="text-2xl font-black">{unit.title}</h3>
          </div>
        </motion.button>
      ))}
    </motion.div>
  );
}

function ExerciseSelector({ unit, onSelect, onBack }: { unit: UnitData, onSelect: (type: ExerciseType) => void, onBack: () => void, key?: string }) {
  const exercises = [
    { id: 'vocabulary', title: 'Vocabulary', desc: 'Learn new words', color: 'bg-[#55EFC4] border-[#00B894]' },
    { id: 'missingLetters', title: 'Missing Letters', desc: 'Fill in the blanks', color: 'bg-[#81ECEC] border-[#00CEC9]' },
    { id: 'multipleChoice', title: 'Quiz Time', desc: 'Choose the best answer', color: 'bg-[#FFEAA7] border-[#FDCB6E]' },
    { id: 'reorder', title: 'Sentence Fun', desc: 'Put words in order', color: 'bg-[#FAB1A0] border-[#FF7675]' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-[#636E72] font-bold hover:text-[#2D3436] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Units
      </button>

      <div className="bg-white p-8 rounded-[40px] border-4 border-[#DFE6E9] shadow-[8px_8px_0px_0px_#DFE6E9]">
        <h2 className="text-4xl font-black text-[#2D3436] mb-2">Unit {unit.id}: {unit.title}</h2>
        <p className="text-[#636E72] font-medium mb-8">Choose an exercise to start!</p>

        <div className="grid gap-4 sm:grid-cols-2">
          {exercises.map((ex) => (
            <motion.button
              key={ex.id}
              whileHover={{ x: 8 }}
              onClick={() => onSelect(ex.id as ExerciseType)}
              className={`
                ${ex.color} p-6 rounded-3xl border-4 border-b-8 flex items-center justify-between group
              `}
            >
              <div className="text-left">
                <h4 className="text-xl font-black text-[#2D3436]">{ex.title}</h4>
                <p className="text-[#2D3436]/70 font-bold text-sm">{ex.desc}</p>
              </div>
              <ChevronRight className="w-6 h-6 text-[#2D3436] group-hover:translate-x-1 transition-transform" />
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ExerciseContainer({ unit, type, onBack, onScoreUpdate }: { 
  unit: UnitData, 
  type: ExerciseType, 
  onBack: () => void,
  onScoreUpdate: (p: number) => void,
  key?: string
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleNext = () => {
    setFeedback(null);
    const items = getItems();
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const getItems = () => {
    switch(type) {
      case 'vocabulary': return unit.vocabulary;
      case 'missingLetters': return unit.missingLetters;
      case 'multipleChoice': return unit.multipleChoice;
      case 'reorder': return unit.reorder;
    }
  };

  const items = getItems();
  const currentItem = items[currentIndex];

  if (completed) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-12 rounded-[40px] border-4 border-[#55EFC4] text-center space-y-6"
      >
        <div className="inline-block bg-[#FFEAA7] p-6 rounded-full animate-bounce">
          <Trophy className="w-16 h-16 text-[#E17055]" />
        </div>
        <h2 className="text-4xl font-black text-[#2D3436]">Great Job!</h2>
        <p className="text-xl font-bold text-[#636E72]">You finished the {type} exercise!</p>
        <button 
          onClick={onBack}
          className="bg-[#55EFC4] text-[#2D3436] px-8 py-4 rounded-2xl border-4 border-b-8 border-[#00B894] font-black text-xl hover:translate-y-1 hover:border-b-4 transition-all"
        >
          Back to Exercises
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#636E72] font-bold hover:text-[#2D3436]"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <div className="text-[#636E72] font-black">
          {currentIndex + 1} / {items.length}
        </div>
      </div>

      <div className="bg-white p-8 rounded-[40px] border-4 border-[#DFE6E9] shadow-[8px_8px_0px_0px_#DFE6E9] relative overflow-hidden">
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute inset-0 z-20 flex items-center justify-center bg-white/90 backdrop-blur-sm`}
          >
            <div className="text-center p-4">
              {feedback === 'correct' ? (
                <>
                  <div className="relative inline-block mb-6">
                    <CheckCircle2 className="w-24 h-24 text-[#00B894] mx-auto" />
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-[#FFEAA7] p-2 rounded-full border-2 border-[#FDCB6E]"
                    >
                      <Star className="w-6 h-6 text-[#E17055] fill-[#E17055]" />
                    </motion.div>
                  </div>
                  <div className="bg-[#55EFC4] text-white px-4 py-1 rounded-full text-sm font-black uppercase mb-2 inline-block shadow-sm">Correct!</div>
                  <h3 className="text-4xl font-black text-[#00B894] mb-2">Great job!</h3>
                  <p className="text-[#636E72] font-bold">You are doing amazing!</p>
                </>
              ) : (
                <>
                  <div className="relative inline-block mb-6">
                    <XCircle className="w-24 h-24 text-[#FF7675] mx-auto" />
                  </div>
                  <div className="bg-[#FF7675] text-white px-4 py-1 rounded-full text-sm font-black uppercase mb-2 inline-block shadow-sm">Incorrect</div>
                  <h3 className="text-4xl font-black text-[#FF7675] mb-2">Try again!</h3>
                  <p className="text-[#636E72] font-bold">Don't give up, you can do it!</p>
                </>
              )}
              <button 
                onClick={feedback === 'correct' ? handleNext : () => setFeedback(null)}
                className={`
                  mt-8 px-10 py-4 rounded-2xl font-black text-xl shadow-lg hover:scale-105 transition-all active:scale-95
                  ${feedback === 'correct' ? 'bg-[#55EFC4] text-[#2D3436]' : 'bg-[#2D3436] text-white'}
                `}
              >
                {feedback === 'correct' ? 'Next Question' : 'Try Again'}
              </button>
            </div>
          </motion.div>
        )}

        <div className="min-h-[300px] flex flex-col justify-center">
          {type === 'vocabulary' && (
            <div className="text-center space-y-8">
              <motion.h3 
                key={(currentItem as any).word}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-6xl font-black text-[#FF7675]"
              >
                {(currentItem as any).word}
              </motion.h3>
              <p className="text-3xl font-bold text-[#636E72] italic">
                {(currentItem as any).meaning}
              </p>
              <button 
                onClick={handleNext}
                className="bg-[#55EFC4] text-[#2D3436] px-8 py-4 rounded-2xl border-4 border-b-8 border-[#00B894] font-black text-xl"
              >
                I learned it!
              </button>
            </div>
          )}

          {type === 'missingLetters' && (
            <MissingLettersExercise 
              item={currentItem as any} 
              onAnswer={(correct) => {
                if (correct) {
                  onScoreUpdate(10);
                  setFeedback('correct');
                } else {
                  setFeedback('wrong');
                }
              }} 
            />
          )}

          {type === 'multipleChoice' && (
            <MultipleChoiceExercise 
              item={currentItem as any} 
              onAnswer={(correct) => {
                if (correct) {
                  onScoreUpdate(10);
                  setFeedback('correct');
                } else {
                  setFeedback('wrong');
                }
              }} 
            />
          )}

          {type === 'reorder' && (
            <ReorderExercise 
              item={currentItem as any} 
              onAnswer={(correct) => {
                if (correct) {
                  onScoreUpdate(20);
                  setFeedback('correct');
                } else {
                  setFeedback('wrong');
                }
              }} 
            />
          )}
        </div>
      </div>
    </div>
  );
}

function MissingLettersExercise({ item, onAnswer }: { item: any, onAnswer: (c: boolean) => void }) {
  const [input, setInput] = useState('');

  const check = () => {
    if (input.toLowerCase() === item.answer.toLowerCase()) {
      onAnswer(true);
    } else {
      onAnswer(false);
    }
  };

  return (
    <div className="text-center space-y-8">
      <h3 className="text-2xl font-black text-[#636E72]">Fill in the missing letters:</h3>
      <div className="text-6xl font-black tracking-widest text-[#2D3436] font-mono">
        {item.display.split('_').map((part: string, i: number, arr: any[]) => (
          <span key={i}>
            {part}
            {i < arr.length - 1 && (
              <span className="inline-block w-12 border-b-8 border-[#FAB1A0] mx-1 text-[#FF7675]">
                {input[i] || ''}
              </span>
            )}
          </span>
        ))}
      </div>
      <div className="flex justify-center gap-4">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value.toLowerCase())}
          className="bg-[#F0F2F5] border-4 border-[#DFE6E9] rounded-2xl px-6 py-4 text-2xl font-black text-center focus:outline-none focus:border-[#FAB1A0] w-48"
          placeholder="Type here..."
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && check()}
        />
        <button 
          onClick={check}
          className="bg-[#FAB1A0] text-white px-8 py-4 rounded-2xl border-4 border-b-8 border-[#FF7675] font-black text-xl"
        >
          Check
        </button>
      </div>
    </div>
  );
}

function MultipleChoiceExercise({ item, onAnswer }: { item: any, onAnswer: (c: boolean) => void }) {
  return (
    <div className="text-center space-y-8">
      <h3 className="text-4xl font-black text-[#2D3436]">{item.question}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        {item.options.map((opt: string) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt === item.answer)}
            className="bg-white border-4 border-[#DFE6E9] p-6 rounded-3xl text-2xl font-black text-[#636E72] hover:border-[#81ECEC] hover:text-[#00CEC9] transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ReorderExercise({ item, onAnswer }: { item: any, onAnswer: (c: boolean) => void }) {
  const [currentWords, setCurrentWords] = useState<{text: string, id: number}[]>([]);
  const [availableWords, setAvailableWords] = useState<{text: string, id: number}[]>(
    [...item.words].map((w, i) => ({ text: w, id: i })).sort(() => Math.random() - 0.5)
  );

  const addWord = (wordObj: {text: string, id: number}, index: number) => {
    setCurrentWords([...currentWords, wordObj]);
    setAvailableWords(availableWords.filter((_, i) => i !== index));
  };

  const removeWord = (wordObj: {text: string, id: number}, index: number) => {
    setAvailableWords([...availableWords, wordObj]);
    setCurrentWords(currentWords.filter((_, i) => i !== index));
  };

  const check = () => {
    const normalizedInput = currentWords.map(w => w.text).join(' ').toLowerCase().replace(/[?.!,]/g, '').trim();
    const normalizedAnswer = item.answer.toLowerCase().replace(/[?.!,]/g, '').trim();
    
    if (normalizedInput === normalizedAnswer) {
      onAnswer(true);
    } else {
      onAnswer(false);
      // Reset
      setAvailableWords([...item.words].map((w, i) => ({ text: w, id: i })).sort(() => Math.random() - 0.5));
      setCurrentWords([]);
    }
  };

  return (
    <div className="text-center space-y-8">
      <h3 className="text-2xl font-black text-[#636E72]">Put the words in order:</h3>
      
      {/* Answer Area */}
      <div className="min-h-[100px] p-6 bg-[#F0F2F5] rounded-3xl border-4 border-dashed border-[#DFE6E9] flex flex-wrap justify-center items-center gap-3">
        {currentWords.length === 0 && (
          <span className="text-[#B2BEC3] font-bold italic">Tap words below to build your sentence!</span>
        )}
        {currentWords.map((wordObj, i) => (
          <motion.button
            layoutId={`word-${wordObj.id}`}
            key={`current-${wordObj.id}`}
            onClick={() => removeWord(wordObj, i)}
            className="bg-[#55EFC4] text-[#2D3436] px-5 py-2.5 rounded-xl font-black border-2 border-[#00B894] shadow-[2px_2px_0px_0px_#00B894] hover:translate-y-[-2px] transition-transform"
          >
            {wordObj.text}
          </motion.button>
        ))}
      </div>

      {/* Available Words */}
      <div className="flex flex-wrap justify-center gap-3">
        {availableWords.map((wordObj, i) => (
          <motion.button
            layoutId={`word-${wordObj.id}`}
            key={`avail-${wordObj.id}`}
            onClick={() => addWord(wordObj, i)}
            className="bg-white border-4 border-[#DFE6E9] px-6 py-3 rounded-2xl text-xl font-black text-[#636E72] hover:border-[#FAB1A0] hover:scale-105 transition-all shadow-[4px_4px_0px_0px_#DFE6E9]"
          >
            {wordObj.text}
          </motion.button>
        ))}
      </div>

      <div className="flex justify-center gap-4">
        <button 
          onClick={() => {
            setAvailableWords([...item.words].map((w, i) => ({ text: w, id: i })).sort(() => Math.random() - 0.5));
            setCurrentWords([]);
          }}
          className="bg-[#DFE6E9] text-[#636E72] p-4 rounded-2xl border-4 border-b-8 border-[#B2BEC3] hover:bg-[#B2BEC3] hover:text-white transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
        <button 
          onClick={check}
          disabled={availableWords.length > 0}
          className={`
            px-12 py-4 rounded-2xl border-4 border-b-8 font-black text-xl transition-all
            ${availableWords.length === 0 
              ? 'bg-[#FAB1A0] text-white border-[#FF7675] hover:translate-y-1 hover:border-b-4' 
              : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'}
          `}
        >
          Check Answer
        </button>
      </div>
    </div>
  );
}
