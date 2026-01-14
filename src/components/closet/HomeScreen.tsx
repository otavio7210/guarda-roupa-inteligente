"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Cloud, Heart, Shirt } from "lucide-react";

export default function HomeScreen() {
  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 border-0 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Olá, Maria! 👋</h2>
            <p className="text-purple-100 mb-4">
              Que tal criar um look incrível hoje?
            </p>
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-purple-50"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Gerar Look com IA
            </Button>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 mb-1">
              <Cloud className="w-5 h-5" />
              <span className="text-lg font-semibold">22°C</span>
            </div>
            <p className="text-sm text-purple-100">São Paulo</p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-xl">
              <Shirt className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                127
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Peças</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-pink-100 dark:bg-pink-900/30 p-3 rounded-xl">
              <Sparkles className="w-5 h-5 text-pink-600 dark:text-pink-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                43
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Looks</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
              <Heart className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                28
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Favoritos
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                89%
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Uso</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Look do Dia */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Look Sugerido para Hoje
          </h3>
          <Button variant="ghost" size="sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Gerar Novo
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Placeholder para peças do look */}
          <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl flex items-center justify-center">
            <Shirt className="w-12 h-12 text-purple-400" />
          </div>
          <div className="aspect-square bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl flex items-center justify-center">
            <Shirt className="w-12 h-12 text-blue-400" />
          </div>
          <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 rounded-2xl flex items-center justify-center">
            <Shirt className="w-12 h-12 text-pink-400" />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
            <Heart className="w-4 h-4 mr-2" />
            Curtir
          </Button>
          <Button variant="outline" className="flex-1">
            Próximo Look
          </Button>
        </div>
      </Card>

      {/* Peças Mais Usadas */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Suas Peças Favoritas
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-xl hover:scale-105 transition-transform cursor-pointer"
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
