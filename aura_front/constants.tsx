import React from 'react';
import { Smile, CloudRain, Zap, Coffee, Frown, Sun } from 'lucide-react';
import { EmotionType } from './types';

export const EMOTIONS = [
  { type: EmotionType.Happy, label: 'Отлично', icon: <Sun className="w-6 h-6" />, color: 'bg-aura-green' },
  { type: EmotionType.Calm, label: 'Спокойно', icon: <Smile className="w-6 h-6" />, color: 'bg-aura-lightBlue' },
  { type: EmotionType.Anxious, label: 'Тревожно', icon: <Zap className="w-6 h-6" />, color: 'bg-aura-violet' },
  { type: EmotionType.Sad, label: 'Грустно', icon: <CloudRain className="w-6 h-6" />, color: 'bg-aura-blue' },
  { type: EmotionType.Angry, label: 'Бесит', icon: <Frown className="w-6 h-6" />, color: 'bg-red-300' },
  { type: EmotionType.Tired, label: 'Усталость', icon: <Coffee className="w-6 h-6" />, color: 'bg-gray-300' },
];

export const DISTORTIONS = [
  "Черно-белое мышление",
  "Катастрофизация",
  "Чтение мыслей",
  "Ярлыки",
  "Обесценивание",
  "Долженствование"
];

export const CONTEXT_TAGS = [
  "Работа",
  "Учеба",
  "Семья",
  "Отношения",
  "Здоровье",
  "Самооценка",
  "Будущее",
  "Финансы",
  "Другое"
];