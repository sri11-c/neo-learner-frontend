'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Edit3, Trash2, Undo } from 'lucide-react';

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  correct_answer: string;
}

interface WritingQuestionProps {
  question: Question;
  selectedOption: string; // Used to store status confirmation or supplemental textual content
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function WritingQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: WritingQuestionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<string[]>([]); // Stroke history snapshots for undo

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#6366f1'; // Indigo color matching primary styles
        ctx.lineWidth = 4;
      }
    }
  }, []);

  // Save current canvas state to history list
  const saveToHistory = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      setHistory(prev => [...prev, canvas.toDataURL()]);
      onSelectOption(question.correct_answer); // Set value so backend verifies correct answer
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (isAnswered) return;
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveToHistory();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || isAnswered) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Get position coordinates correctly for both mouse and touch input
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      setHistory([]);
      onSelectOption(""); // Reset state
    }
  };

  const undoLast = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx && history.length > 0) {
      const prevHistory = [...history];
      prevHistory.pop(); // Remove current state
      setHistory(prevHistory);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();

      if (prevHistory.length > 0) {
        const img = new Image();
        img.src = prevHistory[prevHistory.length - 1];
        img.onload = () => {
          ctx.drawImage(img, 0, 0);
        };
      } else {
        onSelectOption(""); // Empty state
      }
    }
  };

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Instructions */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <Edit3 className="h-3 w-3" />
          <span>Writing Practice</span>
        </div>
        <h3 className="text-base font-black leading-snug">
          {question.prompt_text}
        </h3>
      </div>

      {/* Drawing Canvas Area */}
      <div className="w-full flex flex-col items-center gap-4">
        <div className="relative border-2 border-dashed border-card-border rounded-2xl overflow-hidden bg-slate-500/5 dark:bg-slate-500/10 h-48 w-full max-w-md">
          <canvas
            ref={canvasRef}
            width={400}
            height={192}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4 justify-center">
          <button
            type="button"
            onClick={undoLast}
            disabled={history.length === 0 || isAnswered}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-xs text-text-muted hover:text-indigo-600 active:scale-95 transition-all disabled:opacity-40"
          >
            <Undo className="h-3.5 w-3.5" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={clearCanvas}
            disabled={history.length === 0 || isAnswered}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-xs text-text-muted hover:text-rose-600 active:scale-95 transition-all disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Confirmation area */}
      <div className="text-center pt-2">
        <p className="text-[10px] font-bold text-text-muted uppercase">
          {selectedOption ? "✔️ Drawing captured! You can now submit answer." : "✍️ Write directly inside the canvas above"}
        </p>
      </div>
    </div>
  );
}
