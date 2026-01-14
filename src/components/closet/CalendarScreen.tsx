"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ChevronLeft, ChevronRight, Clock, Shirt } from "lucide-react";

const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const mockSchedule = [
  {
    date: "2024-01-15",
    day: "Segunda",
    looks: [
      { time: "09:00", occasion: "Trabalho", items: 3 },
      { time: "19:00", occasion: "Jantar", items: 4 },
    ],
  },
  {
    date: "2024-01-16",
    day: "Terça",
    looks: [{ time: "09:00", occasion: "Trabalho", items: 3 }],
  },
  {
    date: "2024-01-17",
    day: "Quarta",
    looks: [{ time: "14:00", occasion: "Reunião", items: 4 }],
  },
];

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState("2024-01-15");

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 border-0">
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-6 h-6" />
          <h2 className="text-2xl font-bold">Agenda de Looks</h2>
        </div>
        <p className="text-purple-100">
          Planeje seus looks para a semana toda
        </p>
      </Card>

      {/* Calendar Navigation */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Janeiro 2024
          </h3>
          <Button variant="ghost" size="icon">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-600 dark:text-gray-400"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 0; // Simplified for demo
            const hasLook = day >= 15 && day <= 20;
            const isSelected = day === 15;

            return (
              <button
                key={i}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all ${
                  day < 1 || day > 31
                    ? "text-gray-300 dark:text-gray-700"
                    : isSelected
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold"
                    : hasLook
                    ? "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-medium"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
                onClick={() => day > 0 && day <= 31 && setSelectedDate(`2024-01-${day}`)}
              >
                {day > 0 && day <= 31 ? day : ""}
                {hasLook && (
                  <div className="w-1 h-1 bg-current rounded-full mt-1" />
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Selected Day Schedule */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Segunda, 15 de Janeiro
          </h3>
          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            Adicionar Look
          </Button>
        </div>

        <div className="space-y-4">
          {mockSchedule[0].looks.map((look, index) => (
            <Card key={index} className="p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-xl">
                  <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                      {look.time}
                    </h4>
                    <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                      {look.occasion}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Shirt className="w-4 h-4" />
                    <span>{look.items} peças</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {Array.from({ length: look.items }, (_, i) => (
                      <div
                        key={i}
                        className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Week Overview */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Visão da Semana
        </h3>
        <div className="space-y-3">
          {mockSchedule.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
            >
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {day.day}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {day.looks.length} look(s) planejado(s)
                </p>
              </div>
              <div className="flex gap-1">
                {day.looks.map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* History */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Histórico de Looks Usados
        </h3>
        <div className="space-y-3">
          {[
            { date: "14 Jan", occasion: "Trabalho", rating: "Curtido" },
            { date: "13 Jan", occasion: "Casual", rating: "Curtido" },
            { date: "12 Jan", occasion: "Festa", rating: "Amado" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {item.date}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.occasion}
                  </p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
              >
                {item.rating}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
