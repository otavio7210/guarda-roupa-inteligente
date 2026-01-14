"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shirt, Calendar, Sparkles, Plus, Home as HomeIcon } from "lucide-react";
import HomeScreen from "@/components/closet/HomeScreen";
import ClosetScreen from "@/components/closet/ClosetScreen";
import LookGeneratorScreen from "@/components/closet/LookGeneratorScreen";
import CalendarScreen from "@/components/closet/CalendarScreen";

export default function ClosetApp() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-purple-100 dark:border-purple-800/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-2xl">
                <Shirt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  LookBox
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Seu closet inteligente
                </p>
              </div>
            </div>
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Peça
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="home" className="mt-0">
            <HomeScreen />
          </TabsContent>

          <TabsContent value="closet" className="mt-0">
            <ClosetScreen />
          </TabsContent>

          <TabsContent value="looks" className="mt-0">
            <LookGeneratorScreen />
          </TabsContent>

          <TabsContent value="calendar" className="mt-0">
            <CalendarScreen />
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-purple-100 dark:border-purple-800/30 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <Button
              variant={activeTab === "home" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("home")}
              className={
                activeTab === "home"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : ""
              }
            >
              <HomeIcon className="w-5 h-5" />
              <span className="ml-2 text-xs">Início</span>
            </Button>

            <Button
              variant={activeTab === "closet" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("closet")}
              className={
                activeTab === "closet"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : ""
              }
            >
              <Shirt className="w-5 h-5" />
              <span className="ml-2 text-xs">Closet</span>
            </Button>

            <Button
              variant={activeTab === "looks" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("looks")}
              className={
                activeTab === "looks"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : ""
              }
            >
              <Sparkles className="w-5 h-5" />
              <span className="ml-2 text-xs">Looks</span>
            </Button>

            <Button
              variant={activeTab === "calendar" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("calendar")}
              className={
                activeTab === "calendar"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : ""
              }
            >
              <Calendar className="w-5 h-5" />
              <span className="ml-2 text-xs">Agenda</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
}
