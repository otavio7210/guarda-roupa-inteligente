"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, Shirt, Plus } from "lucide-react";

const categories = [
  "Todos",
  "Camisas",
  "Calças",
  "Vestidos",
  "Sapatos",
  "Acessórios",
];

const mockItems = [
  {
    id: 1,
    name: "Camisa Branca",
    category: "Camisas",
    color: "Branco",
    season: "Verão",
    formality: "Casual",
  },
  {
    id: 2,
    name: "Calça Jeans",
    category: "Calças",
    color: "Azul",
    season: "Todas",
    formality: "Casual",
  },
  {
    id: 3,
    name: "Vestido Floral",
    category: "Vestidos",
    color: "Rosa",
    season: "Primavera",
    formality: "Casual",
  },
  {
    id: 4,
    name: "Blazer Preto",
    category: "Camisas",
    color: "Preto",
    season: "Inverno",
    formality: "Formal",
  },
  {
    id: 5,
    name: "Tênis Branco",
    category: "Sapatos",
    color: "Branco",
    season: "Todas",
    formality: "Casual",
  },
  {
    id: 6,
    name: "Bolsa Marrom",
    category: "Acessórios",
    color: "Marrom",
    season: "Todas",
    formality: "Elegante",
  },
];

export default function ClosetScreen() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = mockItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "Todos" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar peças..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white whitespace-nowrap"
                  : "whitespace-nowrap"
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total de Peças
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {filteredItems.length}
            </p>
          </div>
          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar
          </Button>
        </div>
      </Card>

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="aspect-square bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-blue-900/20 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Shirt className="w-16 h-16 text-purple-400" />
            </div>
            <div className="p-3">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-2">
                {item.name}
              </h4>
              <div className="flex flex-wrap gap-1">
                <Badge
                  variant="secondary"
                  className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                >
                  {item.color}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-xs bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300"
                >
                  {item.formality}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <Card className="p-12 text-center">
          <Shirt className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Nenhuma peça encontrada
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Tente ajustar os filtros ou adicione novas peças ao seu closet
          </p>
          <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Primeira Peça
          </Button>
        </Card>
      )}
    </div>
  );
}
