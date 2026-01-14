"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sparkles,
  Heart,
  X,
  RefreshCw,
  Share2,
  Calendar,
  Shirt,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

export default function LookGeneratorScreen() {
  const [occasion, setOccasion] = useState("casual");
  const [style, setStyle] = useState("casual");
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentLook, setCurrentLook] = useState({
    top: "Camisa Branca",
    bottom: "Calça Jeans",
    shoes: "Tênis Branco",
    accessory: "Bolsa Marrom",
  });

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 border-0">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-2xl font-bold">Gerador de Looks IA</h2>
        </div>
        <p className="text-purple-100">
          Deixe a inteligência artificial criar combinações perfeitas para você
        </p>
      </Card>

      {/* Filters */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Personalize seu Look
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Ocasião
            </label>
            <Select value={occasion} onValueChange={setOccasion}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trabalho">Trabalho</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="festa">Festa</SelectItem>
                <SelectItem value="esporte">Esporte</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Estilo
            </label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="elegante">Elegante</SelectItem>
                <SelectItem value="street">Street</SelectItem>
                <SelectItem value="minimalista">Minimalista</SelectItem>
                <SelectItem value="boho">Boho</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          size="lg"
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Gerando Look...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Gerar Look com IA
            </>
          )}
        </Button>
      </Card>

      {/* Generated Look */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Look Gerado
          </h3>
          <div className="flex gap-2">
            <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
              {occasion}
            </Badge>
            <Badge className="bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300">
              {style}
            </Badge>
          </div>
        </div>

        {/* Look Items */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="space-y-2">
            <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl flex items-center justify-center">
              <Shirt className="w-12 h-12 text-purple-400" />
            </div>
            <p className="text-sm font-medium text-center text-gray-900 dark:text-gray-100">
              {currentLook.top}
            </p>
            <p className="text-xs text-center text-gray-600 dark:text-gray-400">
              Parte de cima
            </p>
          </div>

          <div className="space-y-2">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl flex items-center justify-center">
              <Shirt className="w-12 h-12 text-blue-400" />
            </div>
            <p className="text-sm font-medium text-center text-gray-900 dark:text-gray-100">
              {currentLook.bottom}
            </p>
            <p className="text-xs text-center text-gray-600 dark:text-gray-400">
              Parte de baixo
            </p>
          </div>

          <div className="space-y-2">
            <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 rounded-2xl flex items-center justify-center">
              <Shirt className="w-12 h-12 text-pink-400" />
            </div>
            <p className="text-sm font-medium text-center text-gray-900 dark:text-gray-100">
              {currentLook.shoes}
            </p>
            <p className="text-xs text-center text-gray-600 dark:text-gray-400">
              Calçado
            </p>
          </div>

          <div className="space-y-2">
            <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl flex items-center justify-center">
              <Shirt className="w-12 h-12 text-amber-400" />
            </div>
            <p className="text-sm font-medium text-center text-gray-900 dark:text-gray-100">
              {currentLook.accessory}
            </p>
            <p className="text-xs text-center text-gray-600 dark:text-gray-400">
              Acessório
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
          >
            <ThumbsUp className="w-4 h-4 mr-2" />
            Curtir
          </Button>
          <Button
            variant="outline"
            className="border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <ThumbsDown className="w-4 h-4 mr-2" />
            Não Curtir
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-3">
          <Button variant="outline" size="sm">
            <Heart className="w-4 h-4 mr-2" />
            Salvar
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Agendar
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 border-purple-200 dark:border-purple-800">
        <div className="flex items-start gap-3">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              Dica da IA
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Este look combina perfeitamente com o clima de hoje (22°C) e é
              ideal para {occasion}. As cores escolhidas harmonizam com seu tom
              de pele e estilo pessoal.
            </p>
          </div>
        </div>
      </Card>

      {/* Recent Looks */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Looks Recentes
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((item) => (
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
