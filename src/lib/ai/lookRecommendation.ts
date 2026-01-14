// Sistema de recomendação de looks com IA

import {
  ClothingItem,
  Look,
  LookRecommendation,
  Occasion,
  Style,
  Weather,
  ClothingCategory,
  Formality,
} from "@/lib/types/closet";

/**
 * Motor de recomendação de looks baseado em regras + machine learning
 */
export class LookRecommendationEngine {
  /**
   * Gera recomendações de looks baseado em contexto
   */
  async generateLookRecommendations(
    userItems: ClothingItem[],
    context: {
      occasion: Occasion;
      style: Style;
      weather?: Weather;
      previousLikes?: Look[];
      previousDislikes?: Look[];
    }
  ): Promise<LookRecommendation[]> {
    // 1. Filtrar itens adequados para o contexto
    const suitableItems = this.filterItemsByContext(userItems, context);

    // 2. Gerar combinações possíveis
    const possibleLooks = this.generateCombinations(suitableItems);

    // 3. Pontuar cada look
    const scoredLooks = possibleLooks.map((look) =>
      this.scoreLook(look, context, userItems)
    );

    // 4. Aplicar aprendizado de máquina (preferências do usuário)
    const rankedLooks = this.applyUserPreferences(
      scoredLooks,
      context.previousLikes || [],
      context.previousDislikes || []
    );

    // 5. Retornar top 10 recomendações
    return rankedLooks.slice(0, 10);
  }

  /**
   * Filtra itens adequados para o contexto
   */
  private filterItemsByContext(
    items: ClothingItem[],
    context: {
      occasion: Occasion;
      style: Style;
      weather?: Weather;
    }
  ): ClothingItem[] {
    return items.filter((item) => {
      // Filtro por formalidade baseado na ocasião
      const formalityMatch = this.matchFormality(item.formality, context.occasion);

      // Filtro por clima (se fornecido)
      const weatherMatch = context.weather
        ? this.matchWeather(item, context.weather)
        : true;

      return formalityMatch && weatherMatch;
    });
  }

  /**
   * Verifica se a formalidade da peça combina com a ocasião
   */
  private matchFormality(formality: Formality, occasion: Occasion): boolean {
    const formalityMap: Record<Occasion, Formality[]> = {
      [Occasion.WORK]: [Formality.BUSINESS, Formality.SMART_CASUAL],
      [Occasion.CASUAL]: [Formality.CASUAL, Formality.SMART_CASUAL],
      [Occasion.PARTY]: [Formality.SMART_CASUAL, Formality.FORMAL],
      [Occasion.SPORT]: [Formality.SPORT, Formality.CASUAL],
      [Occasion.FORMAL]: [Formality.FORMAL, Formality.BUSINESS],
      [Occasion.DATE]: [Formality.SMART_CASUAL, Formality.FORMAL],
      [Occasion.TRAVEL]: [Formality.CASUAL, Formality.SMART_CASUAL],
    };

    return formalityMap[occasion].includes(formality);
  }

  /**
   * Verifica se a peça é adequada para o clima
   */
  private matchWeather(item: ClothingItem, weather: Weather): boolean {
    const weatherMap: Record<Weather, string[]> = {
      [Weather.HOT]: ["summer", "all_seasons"],
      [Weather.WARM]: ["summer", "spring", "all_seasons"],
      [Weather.MILD]: ["spring", "fall", "all_seasons"],
      [Weather.COOL]: ["fall", "winter", "all_seasons"],
      [Weather.COLD]: ["winter", "all_seasons"],
      [Weather.RAINY]: ["fall", "winter", "all_seasons"],
      [Weather.SNOWY]: ["winter"],
    };

    return item.season.some((season) => weatherMap[weather].includes(season));
  }

  /**
   * Gera combinações de looks
   */
  private generateCombinations(items: ClothingItem[]): Look[] {
    const looks: Look[] = [];

    // Separar itens por categoria
    const tops = items.filter((i) => i.category === ClothingCategory.TOP);
    const bottoms = items.filter((i) => i.category === ClothingCategory.BOTTOM);
    const dresses = items.filter((i) => i.category === ClothingCategory.DRESS);
    const shoes = items.filter((i) => i.category === ClothingCategory.SHOES);
    const accessories = items.filter(
      (i) => i.category === ClothingCategory.ACCESSORY
    );
    const outerwear = items.filter(
      (i) => i.category === ClothingCategory.OUTERWEAR
    );

    // Combinação 1: Top + Bottom + Shoes + Accessory
    for (const top of tops.slice(0, 5)) {
      for (const bottom of bottoms.slice(0, 5)) {
        for (const shoe of shoes.slice(0, 3)) {
          const lookItems = [top.id, bottom.id, shoe.id];

          // Adicionar acessório opcional
          if (accessories.length > 0) {
            lookItems.push(accessories[0].id);
          }

          // Adicionar casaco opcional
          if (outerwear.length > 0 && Math.random() > 0.5) {
            lookItems.push(outerwear[0].id);
          }

          looks.push({
            id: `look-${Date.now()}-${Math.random()}`,
            userId: top.userId,
            items: lookItems,
            occasion: Occasion.CASUAL,
            style: Style.CASUAL,
            aiGenerated: true,
            createdAt: new Date(),
          });
        }
      }
    }

    // Combinação 2: Dress + Shoes + Accessory
    for (const dress of dresses.slice(0, 5)) {
      for (const shoe of shoes.slice(0, 3)) {
        const lookItems = [dress.id, shoe.id];

        if (accessories.length > 0) {
          lookItems.push(accessories[0].id);
        }

        looks.push({
          id: `look-${Date.now()}-${Math.random()}`,
          userId: dress.userId,
          items: lookItems,
          occasion: Occasion.CASUAL,
          style: Style.CASUAL,
          aiGenerated: true,
          createdAt: new Date(),
        });
      }
    }

    return looks;
  }

  /**
   * Pontua um look baseado em múltiplos critérios
   */
  private scoreLook(
    look: Look,
    context: {
      occasion: Occasion;
      style: Style;
      weather?: Weather;
    },
    allItems: ClothingItem[]
  ): LookRecommendation {
    let score = 0;
    const reasoning: string[] = [];

    // Obter itens do look
    const lookItems = look.items
      .map((id) => allItems.find((item) => item.id === id))
      .filter(Boolean) as ClothingItem[];

    // 1. Harmonia de cores (30 pontos)
    const colorScore = this.scoreColorHarmony(lookItems);
    score += colorScore;
    if (colorScore > 20) {
      reasoning.push("Cores harmonizam perfeitamente");
    }

    // 2. Adequação ao contexto (40 pontos)
    const contextScore = this.scoreContextMatch(lookItems, context);
    score += contextScore;
    if (contextScore > 30) {
      reasoning.push(`Ideal para ${context.occasion}`);
    }

    // 3. Novidade/Criatividade (15 pontos)
    const noveltyScore = this.scoreNovelty(lookItems);
    score += noveltyScore;
    if (noveltyScore > 10) {
      reasoning.push("Combinação criativa e única");
    }

    // 4. Popularidade das peças (15 pontos)
    const popularityScore = this.scorePopularity(lookItems);
    score += popularityScore;

    return {
      look,
      score,
      reasoning: reasoning.join(". "),
      weatherMatch: context.weather
        ? lookItems.every((item) => this.matchWeather(item, context.weather!))
        : true,
      occasionMatch: contextScore > 30,
      styleMatch: contextScore > 25,
      novelty: noveltyScore / 15,
    };
  }

  /**
   * Avalia harmonia de cores
   */
  private scoreColorHarmony(items: ClothingItem[]): number {
    const colors = items.map((i) => i.color.toLowerCase());

    // Cores neutras sempre combinam
    const neutralColors = ["branco", "preto", "cinza", "bege", "marrom"];
    const neutralCount = colors.filter((c) => neutralColors.includes(c)).length;

    // Se maioria é neutra, boa harmonia
    if (neutralCount >= colors.length - 1) {
      return 30;
    }

    // Cores complementares (simplificado)
    const complementaryPairs = [
      ["azul", "laranja"],
      ["vermelho", "verde"],
      ["amarelo", "roxo"],
    ];

    for (const pair of complementaryPairs) {
      if (colors.includes(pair[0]) && colors.includes(pair[1])) {
        return 25;
      }
    }

    // Cores análogas (mesma família)
    const colorFamilies = [
      ["azul", "verde", "turquesa"],
      ["vermelho", "laranja", "rosa"],
      ["amarelo", "laranja", "bege"],
    ];

    for (const family of colorFamilies) {
      const familyCount = colors.filter((c) => family.includes(c)).length;
      if (familyCount >= 2) {
        return 20;
      }
    }

    return 15; // Score padrão
  }

  /**
   * Avalia adequação ao contexto
   */
  private scoreContextMatch(
    items: ClothingItem[],
    context: {
      occasion: Occasion;
      style: Style;
      weather?: Weather;
    }
  ): number {
    let score = 0;

    // Verificar formalidade
    const formalityMatches = items.filter((item) =>
      this.matchFormality(item.formality, context.occasion)
    );
    score += (formalityMatches.length / items.length) * 20;

    // Verificar clima
    if (context.weather) {
      const weatherMatches = items.filter((item) =>
        this.matchWeather(item, context.weather!)
      );
      score += (weatherMatches.length / items.length) * 20;
    } else {
      score += 20; // Bonus se clima não é fator
    }

    return score;
  }

  /**
   * Avalia novidade da combinação
   */
  private scoreNovelty(items: ClothingItem[]): number {
    // Quanto menos usadas as peças juntas, maior a novidade
    const avgTimesWorn =
      items.reduce((sum, item) => sum + item.timesWorn, 0) / items.length;

    if (avgTimesWorn < 3) return 15;
    if (avgTimesWorn < 7) return 10;
    if (avgTimesWorn < 15) return 5;
    return 0;
  }

  /**
   * Avalia popularidade das peças
   */
  private scorePopularity(items: ClothingItem[]): number {
    const avgTimesWorn =
      items.reduce((sum, item) => sum + item.timesWorn, 0) / items.length;

    // Peças moderadamente usadas são melhores
    if (avgTimesWorn >= 5 && avgTimesWorn <= 15) return 15;
    if (avgTimesWorn >= 3 && avgTimesWorn <= 20) return 10;
    return 5;
  }

  /**
   * Aplica preferências do usuário baseado em histórico
   */
  private applyUserPreferences(
    looks: LookRecommendation[],
    previousLikes: Look[],
    previousDislikes: Look[]
  ): LookRecommendation[] {
    // Análise de padrões em looks curtidos
    const likedPatterns = this.extractPatterns(previousLikes);
    const dislikedPatterns = this.extractPatterns(previousDislikes);

    // Ajustar scores baseado em padrões
    return looks
      .map((rec) => {
        let adjustedScore = rec.score;

        // Bonus para padrões curtidos
        if (this.matchesPatterns(rec.look, likedPatterns)) {
          adjustedScore += 20;
          rec.reasoning += ". Baseado em suas preferências";
        }

        // Penalidade para padrões não curtidos
        if (this.matchesPatterns(rec.look, dislikedPatterns)) {
          adjustedScore -= 15;
        }

        return { ...rec, score: adjustedScore };
      })
      .sort((a, b) => b.score - a.score);
  }

  /**
   * Extrai padrões de looks
   */
  private extractPatterns(looks: Look[]): any {
    // Simplificado - em produção, usar ML real
    return {
      commonOccasions: looks.map((l) => l.occasion),
      commonStyles: looks.map((l) => l.style),
    };
  }

  /**
   * Verifica se look combina com padrões
   */
  private matchesPatterns(look: Look, patterns: any): boolean {
    return (
      patterns.commonOccasions?.includes(look.occasion) ||
      patterns.commonStyles?.includes(look.style)
    );
  }
}

// Exportar instância singleton
export const lookRecommendationEngine = new LookRecommendationEngine();
