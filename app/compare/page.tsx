
'use client';

import React, { useState, useMemo } from 'react';
import { FabricCard } from '@/components/FabricCard';
import { MOCK_FABRICS } from '@/lib/mockData';
import { ColorCategory, Fabric } from '@/types/index';

export default function ComparePage() {
  const [fabrics] = useState<Fabric[]>(MOCK_FABRICS);
  const [selectedCategory, setSelectedCategory] = useState<ColorCategory>(ColorCategory.Claras);

  const availableCategories = useMemo(() => {
    const categories = new Set<ColorCategory>();
    fabrics.forEach(fabric => {
      fabric.price_list.forEach(price => categories.add(price.category));
    });
    return Array.from(categories).sort();
  }, [fabrics]);
  
  const bestOptionId = useMemo(() => {
    let bestFabricId: number | null = null;
    let lowestCostM2 = Infinity;

    fabrics.forEach(fabric => {
      const priceData = fabric.price_list.find(p => p.category === selectedCategory);
      if (priceData && priceData.price_kg > 0) {
        const costM2 = (priceData.price_kg / 1000) * fabric.technical_specs.grammage_gsm;
        if (costM2 < lowestCostM2) {
          lowestCostM2 = costM2;
          bestFabricId = fabric.id;
        }
      }
    });

    return bestFabricId;
  }, [fabrics, selectedCategory]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black mb-2">Comparador de Malhas</h1>
        <p className="text-gray-600">Analise diferentes malhas lado a lado para tomar a melhor decisão de compra.</p>
      </div>

      <div className="bg-white p-4 rounded-lg border mb-8 sticky top-[65px] z-40 shadow-sm">
        <label htmlFor="category-select" className="font-semibold block mb-2 text-gray-800">
          Selecione a Tabela de Preços para Comparar:
        </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as ColorCategory)}
          className="w-full max-w-xs p-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-brand-green focus:border-brand-green"
        >
          {availableCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {fabrics.map(fabric => (
          <FabricCard
            key={fabric.id}
            fabric={fabric}
            selectedCategory={selectedCategory}
            isBestOption={fabric.id === bestOptionId}
          />
        ))}
      </div>
    </div>
  );
}
