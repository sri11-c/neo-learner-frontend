'use client';

import React, { useRef, useState, useEffect } from 'react';
import { RotateCcw, Play, Volume2, Award, CheckCircle2, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/lib/api';


export interface Point {
  x: number;
  y: number;
}

export interface TracingItem {
  symbol: string;
  lowercaseSymbol?: string;
  target_points: Point[][];
  pronunciation?: string;
  audio?: string;
}

interface TracingCanvasProps {
  items?: TracingItem[];
  // Fallbacks for single item mode
  symbol?: string;
  lowercaseSymbol?: string;
  strokePaths?: Point[][];
  strokeOrder?: boolean;
  pronunciation?: string;
  audio?: string;
  successThreshold?: number;
  lessonId: string;
  onSuccess?: () => void;
  hideGuide?: boolean; // Prop to hide template lines during tests
  tracing?: {
    symbol: string;
    target_points: Point[][];
  };
}

export default function TracingCanvas({
  items,
  symbol,
  lowercaseSymbol,
  strokePaths,
  strokeOrder = true,
  pronunciation,
  audio,
  successThreshold = 75,
  lessonId,
  onSuccess,
  hideGuide = false,
  tracing
}: TracingCanvasProps) {
  // 1. Resolve list of items dynamically
  const resolvedItems: TracingItem[] = items || (symbol ? [{
    symbol,
    lowercaseSymbol,
    target_points: strokePaths || [],
    pronunciation,
    audio
  }] : (tracing ? [{
    symbol: tracing.symbol,
    lowercaseSymbol: undefined,
    target_points: tracing.target_points || [],
    pronunciation: undefined,
    audio: undefined
  }] : []));

  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [completedIndices, setCompletedIndices] = useState<number[]>([]);
  
  // Tracing drawing state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [userStrokes, setUserStrokes] = useState<Point[][]>([]);
  const [currentStroke, setCurrentStroke] = useState<Point[]>([]);
  
  const [activeStrokeIndex, setActiveStrokeIndex] = useState(0);
  const [visitedPoints, setVisitedPoints] = useState<Set<string>>(new Set());
  const [isAnimating, setIsAnimating] = useState(!hideGuide); // Omit initial playback when guide is hidden
  const [animCursor, setAnimCursor] = useState<Point | null>(null);
  const [guidanceMsg, setGuidanceMsg] = useState<string>(hideGuide ? 'Draw the letter from memory!' : 'Watch the helper guide to learn!');
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false); // marks completion of current symbol
  const [attempts, setAttempts] = useState(1);

  const canvasWidth = 320;
  const canvasHeight = 320;

  // 2. Load progress from localStorage on mount
  useEffect(() => {
    if (!lessonId || resolvedItems.length === 0 || hideGuide) return;
    const storageKey = `neolearner_lesson_${lessonId}_tracing_completed`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as number[];
        const validIndices = parsed.filter(idx => idx >= 0 && idx < resolvedItems.length);
        setCompletedIndices(validIndices);
        
        // Find first incomplete index
        const firstIncomplete = resolvedItems.findIndex((_, idx) => !validIndices.includes(idx));
        if (firstIncomplete !== -1) {
          setCurrentItemIndex(firstIncomplete);
        } else {
          // All complete!
          setCurrentItemIndex(resolvedItems.length - 1);
          setCompleted(true);
          if (onSuccess) onSuccess();
        }
      } catch (err) {
        console.error('Error loading tracing progress:', err);
      }
    }
  }, [lessonId, resolvedItems.length, hideGuide]);

  // Get active item metadata safely
  const activeItem = resolvedItems[currentItemIndex] || {
    symbol: 'A',
    target_points: []
  };

  const currentPaths = activeItem.target_points || [];

  // Reset drawing slate and play animation when active item changes
  useEffect(() => {
    handleResetSlateForCurrentItem();
  }, [currentItemIndex, activeItem.symbol]);

  // Redraw whenever strokes, current stroke, guides, or animations update
  useEffect(() => {
    drawCanvas();
  }, [userStrokes, currentStroke, isAnimating, animCursor, activeStrokeIndex, currentPaths]);

  const handleResetSlateForCurrentItem = () => {
    setUserStrokes([]);
    setCurrentStroke([]);
    setActiveStrokeIndex(0);
    setVisitedPoints(new Set());
    setAccuracy(null);
    setCompleted(completedIndices.includes(currentItemIndex));
    setAttempts(1);
    
    if (hideGuide) {
      setIsAnimating(false);
      setGuidanceMsg('Draw the letter from memory!');
    } else {
      handleReplayAnimation();
    }
  };

  // Reset only the drawing (clear canvas but don't change item)
  const handleResetDrawing = () => {
    console.log('Reset button clicked - clearing canvas and removing completion status');
    
    // Clear drawing state
    setUserStrokes([]);
    setCurrentStroke([]);
    setActiveStrokeIndex(0);
    setVisitedPoints(new Set());
    setAccuracy(null);
    setIsDrawing(false);
    setCompleted(false);
    
    // Remove current letter from completed list
    const updatedCompleted = completedIndices.filter(idx => idx !== currentItemIndex);
    setCompletedIndices(updatedCompleted);
    
    // Update localStorage to remove the checkmark
    if (lessonId && !hideGuide) {
      localStorage.setItem(`neolearner_lesson_${lessonId}_tracing_completed`, JSON.stringify(updatedCompleted));
    }
    
    setGuidanceMsg(hideGuide ? 'Draw the letter from memory!' : `Your turn! Trace Stroke 1: Start at the number "1"`);
  };

  // Replay stroke sequence guidelines
  const handleReplayAnimation = () => {
    if (currentPaths.length === 0 || hideGuide) return;
    setIsAnimating(true);
    setGuidanceMsg('Watch the guide closely!');
    let strokeIdx = 0;
    let pointIdx = 0;
    let timer: NodeJS.Timeout;

    const animateStep = () => {
      if (strokeIdx >= currentPaths.length) {
        setIsAnimating(false);
        setAnimCursor(null);
        setGuidanceMsg(`Your turn! Trace Stroke 1: Start at the number "1"`);
        return;
      }

      const currentPath = currentPaths[strokeIdx];
      if (pointIdx >= currentPath.length) {
        strokeIdx += 1;
        pointIdx = 0;
        timer = setTimeout(animateStep, 400);
        return;
      }

      setAnimCursor(currentPath[pointIdx]);
      pointIdx += 1;
      timer = setTimeout(animateStep, 35);
    };

    animateStep();
    return () => clearTimeout(timer);
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Clear
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // 2. Montessori chalk boundary tracks
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);

    ctx.beginPath();
    ctx.moveTo(0, canvasHeight / 2);
    ctx.lineTo(canvasWidth, canvasHeight / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, canvasHeight * 0.2);
    ctx.lineTo(canvasWidth, canvasHeight * 0.2);
    ctx.moveTo(0, canvasHeight * 0.8);
    ctx.lineTo(canvasWidth, canvasHeight * 0.8);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Draw Background Target Stroke reference lines (skip if hideGuide is active)
    if (!hideGuide) {
      currentPaths.forEach((path, pathIdx) => {
        if (path.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(path[i].x, path[i].y);
        }
        ctx.strokeStyle = pathIdx === activeStrokeIndex ? '#c7d2fe' : '#f1f5f9';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        if (path.length >= 2) {
          const start = path[0];
          const next = path[Math.floor(path.length / 2)];
          drawArrowhead(ctx, start.x, start.y, next.x, next.y);
        }

        ctx.beginPath();
        ctx.arc(path[0].x, path[0].y - 20, 10, 0, 2 * Math.PI);
        ctx.fillStyle = pathIdx === activeStrokeIndex ? '#4f46e5' : '#94a3b8';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((pathIdx + 1).toString(), path[0].x, path[0].y - 20);
      });
    }

    // 4. Guide Cursor Animation
    if (isAnimating && animCursor && !hideGuide) {
      ctx.beginPath();
      ctx.arc(animCursor.x, animCursor.y, 10, 0, 2 * Math.PI);
      ctx.fillStyle = '#a855f7';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(animCursor.x, animCursor.y, 15, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 5. Drawing history
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    userStrokes.forEach((stroke) => {
      if (stroke.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.strokeStyle = '#10b981'; // Green path (distinct tracer)
      ctx.stroke();
    });

    // 6. Current active stroke
    if (currentStroke.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(currentStroke[0].x, currentStroke[0].y);
      for (let i = 1; i < currentStroke.length; i++) {
        ctx.lineTo(currentStroke[i].x, currentStroke[i].y);
      }
      ctx.strokeStyle = '#10b981';
      ctx.stroke();
    }
  };

  const drawArrowhead = (ctx: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number) => {
    const headlen = 8;
    const dx = toX - fromX;
    const dy = toY - fromY;
    const angle = Math.atan2(dy, dx);
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
  };

  const getCoordinates = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvasWidth,
      y: ((e.clientY - rect.top) / rect.height) * canvasHeight
    };
  };

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isAnimating || completed) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const targetStroke = currentPaths[activeStrokeIndex];
    if (!targetStroke || targetStroke.length === 0) return;

    if (!hideGuide) {
      const startPoint = targetStroke[0];
      const distanceToStart = getDistance(coords, startPoint);

      if (distanceToStart > 45) {
        setGuidanceMsg(`Oops! Start near label "${activeStrokeIndex + 1}"`);
        return;
      }
    }

    setIsDrawing(true);
    setCurrentStroke([coords]);
    setGuidanceMsg(hideGuide ? 'Keep writing...' : 'Keep going, follow the guides!');
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const targetStroke = currentPaths[activeStrokeIndex];
    if (!targetStroke) return;

    let minDistance = Infinity;
    let closestPoint: Point = coords;
    let closestIdx = 0;

    targetStroke.forEach((pt, idx) => {
      const dist = getDistance(coords, pt);
      if (dist < minDistance) {
        minDistance = dist;
        closestPoint = pt;
        closestIdx = idx;
      }
    });

    if (!hideGuide && minDistance > 45) {
      setGuidanceMsg('Stay inside the lines!');
      return;
    }

    // In guide mode, snap slightly. In freehand test mode, do not snap!
    const drawPoint = (!hideGuide && minDistance < 25) ? closestPoint : coords;

    const pointKey = `${activeStrokeIndex}-${closestIdx}`;
    const newVisited = new Set(visitedPoints);
    newVisited.add(pointKey);
    setVisitedPoints(newVisited);

    setCurrentStroke(prev => [...prev, drawPoint]);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    const targetStroke = currentPaths[activeStrokeIndex];
    if (!targetStroke) return;

    const targetKeysCount = targetStroke.length;
    const visitedKeysCount = Array.from(visitedPoints).filter(key => key.startsWith(`${activeStrokeIndex}-`)).length;
    const strokeCompletion = (visitedKeysCount / targetKeysCount) * 100;

    // In freehand mode, let them complete any stroke. In guide mode, check completion ratio
    if (hideGuide || strokeCompletion >= 60) {
      const updatedStrokes = [...userStrokes, currentStroke];
      setUserStrokes(updatedStrokes);
      setCurrentStroke([]);

      if (activeStrokeIndex + 1 < currentPaths.length) {
        const nextIdx = activeStrokeIndex + 1;
        setActiveStrokeIndex(nextIdx);
        setGuidanceMsg(hideGuide ? `Draw Stroke ${nextIdx + 1}` : `Stroke ${activeStrokeIndex + 1} Done! Now draw Stroke ${nextIdx + 1}`);
      } else {
        evaluateAccuracy(updatedStrokes);
      }
    } else {
      setGuidanceMsg(`Stroke incomplete. Trace it again starting from the number "${activeStrokeIndex + 1}"`);
      setCurrentStroke([]);
    }
  };

  const evaluateAccuracy = (allStrokes: Point[][]) => {
    const flatTargets = currentPaths.flat();
    const flatUser = allStrokes.flat();
    if (flatTargets.length === 0 || flatUser.length === 0) return;

    let matchCount = 0;
    flatUser.forEach(userPt => {
      let minDistance = Infinity;
      flatTargets.forEach(tgtPt => {
        const dist = getDistance(userPt, tgtPt);
        if (dist < minDistance) {
          minDistance = dist;
        }
      });
      // In freehand test mode, allow slightly higher distance tolerance
      const tolerance = hideGuide ? 45 : 30;
      if (minDistance < tolerance) {
        matchCount++;
      }
    });

    const finalAccuracy = Math.round((matchCount / flatUser.length) * 100);
    setAccuracy(finalAccuracy);

    const threshold = Math.max(hideGuide ? 75 : (successThreshold || 75), 75);

    if (finalAccuracy >= threshold) {
      setCompleted(true);
      setGuidanceMsg('Excellent! Symbol drawn successfully.');
      if (activeItem.audio) {
        playAudioClip(activeItem.audio);
      }

      // Save progress to local storage and trigger cycling
      const updatedCompleted = Array.from(new Set([...completedIndices, currentItemIndex]));
      setCompletedIndices(updatedCompleted);
      
      if (lessonId) {
        api.post(`/curriculum/lessons/${lessonId}/tracing`, {
          symbol: activeItem.symbol,
          accuracy: finalAccuracy
        }).catch(err => console.error("Error saving tracing attempt:", err));
      }

      if (lessonId && !hideGuide) {
        localStorage.setItem(`neolearner_lesson_${lessonId}_tracing_completed`, JSON.stringify(updatedCompleted));
      }

      const allCompleted = resolvedItems.every((_, idx) => updatedCompleted.includes(idx));
      if (allCompleted) {
        if (onSuccess) onSuccess();
      } else {
        // Automatically find next incomplete item and load it after a delay
        const nextIncomplete = resolvedItems.findIndex((_, idx) => !updatedCompleted.includes(idx));
        if (nextIncomplete !== -1) {
          setTimeout(() => {
            setCurrentItemIndex(nextIncomplete);
          }, 1200);
        }
      }
    } else {
      setGuidanceMsg(`Accuracy was ${finalAccuracy}%. Let's try again!`);
    }
  };

  const getDistance = (p1: Point, p2: Point) => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const playAudioClip = (url: string) => {
    if (!url) return;
    let resolvedUrl = url;
    if (url.includes('neolearner-assets.s3.amazonaws.com')) {
      const alphabetMatch = url.match(/alphabet_([a-z0-9])\.mp3/i);
      const vowelMatch = url.match(/vowel_([a-z0-9])\.mp3/i);
      const consonantMatch = url.match(/consonant_([a-z0-9])\.mp3/i);
      
      let textToSpeak = "";
      if (alphabetMatch) {
        textToSpeak = alphabetMatch[1].toUpperCase();
      } else if (vowelMatch) {
        textToSpeak = vowelMatch[1].toUpperCase();
      } else if (consonantMatch) {
        textToSpeak = consonantMatch[1].toUpperCase();
      }

      if (textToSpeak) {
        resolvedUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodeURIComponent(textToSpeak)}`;
      }
    }

    try {
      const audioObj = new Audio(resolvedUrl);
      audioObj.play().catch((err) => {
        console.warn("Standard playAudioClip failed, falling back to Web Speech Synthesis:", err);
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const cleanText = url.substring(url.lastIndexOf('/') + 1).replace('.mp3', '').replace('_', ' ');
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.lang = 'en-US';
          window.speechSynthesis.speak(utter);
        }
      });
    } catch (e) {
      console.error("Failed to play audio clip:", e);
    }
  };

  // Tracing statistics
  const currentItemNumber = currentItemIndex + 1;
  const totalItems = resolvedItems.length;
  const itemsRemaining = Math.max(0, totalItems - completedIndices.length);
  const completionPercentage = totalItems > 0 ? Math.round((completedIndices.length / totalItems) * 100) : 0;
  const allCompleted = totalItems > 0 && resolvedItems.every((_, idx) => completedIndices.includes(idx));

  // If all completed, show the beautiful congratulatory card directly!
  if (allCompleted && !hideGuide) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 max-w-md mx-auto text-center p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-[32px] shadow-2xl relative overflow-hidden w-full">
        <div className="absolute top-[-10%] left-[-10%] w-32 h-32 rounded-full bg-emerald-500/5 blur-[50px] pointer-events-none" />
        
        <motion.div
          initial={{ scale: 0.5, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 10 }}
          className="text-6xl"
        >
          🎉
        </motion.div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-foreground">All letters traced successfully!</h2>
          <p className="text-xs text-text-muted leading-relaxed font-medium">
            Excellent handwriting skills! You have mastered the strokes for all target symbols.
          </p>
        </div>

        <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 w-full flex items-center justify-center gap-2">
          <Check className="w-5 h-5 text-emerald-500 animate-bounce" />
          <span className="text-xs font-bold text-emerald-500">Now continue to Listening Practice.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-6 max-w-md mx-auto w-full">
      {/* 1. Tracing progress header */}
      <div className="w-full bg-slate-500/5 border border-indigo-500/10 rounded-2xl p-4 space-y-3">
        <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>Tracing Progress</span>
          <span>{completedIndices.length} / {totalItems} completed</span>
        </div>
        
        {/* Progress track */}
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>Letters Remaining: {itemsRemaining}</span>
          <span className="text-emerald-500 font-black">{completionPercentage}% Completed</span>
        </div>
      </div>

      {/* 2. Headline */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-foreground flex items-center justify-center gap-2">
          {hideGuide ? "Draw" : "Trace"}: '{activeItem.symbol}'
          {activeItem.lowercaseSymbol && <span className="text-slate-400 font-medium">({activeItem.lowercaseSymbol})</span>}
        </h2>
        {activeItem.pronunciation && (
          <p className="text-xs text-text-muted flex items-center justify-center gap-1.5 font-medium">
            <span>Sound: <strong>{activeItem.pronunciation}</strong></span>
            {activeItem.audio && (
              <button 
                onClick={() => playAudioClip(activeItem.audio)}
                className="p-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-500 cursor-pointer transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            )}
          </p>
        )}
      </div>

      {/* 3. Canvas Panel - Centered */}
      <div className="relative border border-indigo-500/10 rounded-[32px] bg-slate-500/[0.01] overflow-hidden shadow-inner p-4 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerLeave={stopDrawing}
          className="cursor-crosshair bg-white/70 dark:bg-slate-900/50 rounded-2xl touch-none block mx-auto"
        />

        <AnimatePresence>
          {completed && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center space-y-4 z-20 backdrop-blur-sm p-6"
            >
              <motion.div
                initial={{ scale: 0.5, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 10 }}
              >
                <CheckCircle2 className="w-20 h-20 text-emerald-500" />
              </motion.div>
              <div className="text-center space-y-1">
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">Symbol Traced</span>
                <h3 className="text-xl font-black text-white">Perfect Tracer!</h3>
                <p className="text-xs text-slate-300">Accuracy: {accuracy || 100}%</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Guidance logs */}
      <div className="w-full text-center px-4">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 min-h-[32px] flex items-center justify-center">
          {guidanceMsg}
        </p>
      </div>

      {/* Letter selection grid - MOVED TO MIDDLE */}
      <div className="w-full bg-slate-500/5 border border-indigo-500/10 rounded-2xl p-4">
        <div className="flex flex-wrap gap-1.5 justify-center">
          {resolvedItems.map((item, idx) => {
            const isDone = completedIndices.includes(idx);
            const isActive = idx === currentItemIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentItemIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-black flex items-center justify-center transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-indigo-500 text-white scale-110 shadow-lg shadow-indigo-500/30' 
                    : isDone
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border border-slate-500/10 hover:bg-slate-500/20'
                }`}
              >
                {isDone ? <Check className="w-4 h-4 animate-pulse" /> : item.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action buttons panel matching exact user buttons specification */}
      <div className="flex flex-col items-center gap-4 w-full px-4 font-bold text-xs uppercase">
        {accuracy !== null && !completed && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 text-red-500">
            <span>Accuracy: {accuracy}% (Target: {hideGuide ? 50 : successThreshold}%)</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
          <button
            onClick={() => {
              if (currentItemIndex > 0) setCurrentItemIndex(currentItemIndex - 1);
            }}
            disabled={currentItemIndex === 0}
            className="px-3 py-2.5 rounded-xl border border-slate-500/10 bg-slate-500/5 hover:bg-slate-500/10 disabled:opacity-40 text-foreground font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            Previous Letter
          </button>
          
          <button
            onClick={handleReplayAnimation}
            disabled={isAnimating || hideGuide}
            className="px-3 py-2.5 rounded-xl border border-indigo-500/10 bg-indigo-500/5 hover:bg-indigo-500/10 disabled:opacity-40 text-indigo-500 font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            Replay Demo
          </button>

          <button
            onClick={handleResetDrawing}
            className="px-3 py-2.5 rounded-xl border border-slate-500/10 bg-slate-500/5 hover:bg-slate-500/10 text-foreground font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            onClick={() => {
              if (currentItemIndex < resolvedItems.length - 1) setCurrentItemIndex(currentItemIndex + 1);
            }}
            disabled={currentItemIndex === resolvedItems.length - 1}
            className="px-3 py-2.5 rounded-xl border border-slate-500/10 bg-slate-500/5 hover:bg-slate-500/10 disabled:opacity-40 text-foreground font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            Next Letter
          </button>
        </div>
      </div>
    </div>
  );
}
