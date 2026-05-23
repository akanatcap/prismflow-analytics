/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Search, Download, Plus, Heart, FolderPlus, ArrowUpRight } from 'lucide-react';
import { mockTemplates } from '../data';

interface TemplatesMarketProps {
  onAddDashboardFromTemplate: (templateName: string) => void;
}

export default function TemplatesMarket({ onAddDashboardFromTemplate }: TemplatesMarketProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Product & Growth' | 'Engineering & DevOps' | 'Finance & Payments'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [favs, setFavs] = useState<string[]>([]);
  const [notif, setNotif] = useState('');

  const toggleFavorite = (id: string) => {
    if (favs.includes(id)) {
      setFavs(favs.filter(f => f !== id));
    } else {
      setFavs([...favs, id]);
    }
  };

  const handleLaunchTemplate = (name: string) => {
    onAddDashboardFromTemplate(name);
    setNotif(`Deployed ${name} frame successfully! Added to project list.`);
    setTimeout(() => setNotif(''), 2500);
  };

  const filtered = mockTemplates.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div id="templates-market-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Secondary Title Navigation bar */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Platform Template Marketplace</h1>
            <p className="text-xs text-slate-505 font-sans mt-0.5">
              Explore compliant custom-branded analytics blueprints curated by modern analysts and designers.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-slate-200 text-slate-700 px-2 py-1 rounded">
            DESIGNS MOUNTED: {mockTemplates.length}
          </span>
        </div>

        {/* Dynamic Success notifications alert */}
        {notif && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-250 text-xs rounded font-sans animate-fade-in flex items-center justify-between">
            <span>{notif}</span>
          </div>
        )}

        {/* Filter controls headers */}
        <div className="bg-white p-4 border border-slate-200 rounded shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center text-xs">
          
          <div className="flex gap-2">
            {(['All', 'Product & Growth', 'Engineering & DevOps', 'Finance & Payments'] as const).map((cat) => (
              <button
                key={cat}
                id={`cat-filter-btn-${cat.replace(/\s+/g, '-')}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded border transition-colors ${
                  activeCategory === cat ? 'bg-slate-909 border-slate-900 text-white font-medium' : 'bg-slate-50 border-slate-250 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              id="template-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search blueprint models..."
              className="w-full text-xs font-sans pl-8 pr-3 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-slate-800 focus:bg-white"
            />
          </div>
        </div>

        {/* Cards mapping layout grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => {
            const isFav = favs.includes(item.id);
            return (
              <div key={item.id} className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                
                {/* Simulated blueprint display */}
                <div className="relative h-32 bg-slate-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 text-white font-mono text-[9px] px-2 py-0.5 rounded tracking-wide uppercase">
                    {item.category}
                  </span>
                  
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3 right-3 bg-white hover:bg-slate-100 p-1.5 rounded-full shadow-sm text-slate-600 transition-colors"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'text-rose-600 fill-rose-600' : ''}`} />
                  </button>
                </div>

                <div className="p-4 flex flex-col justify-between flex-1">
                  <div className="space-y-2 mb-4">
                    <h3 className="text-xs font-semibold text-slate-900 font-sans truncate tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-[10px] text-slate-505 leading-normal font-sans line-clamp-3">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-sans">
                    <div className="font-mono text-[10px] text-slate-500">
                      <span>By: {item.creator}</span>
                      <span className="block">{item.downloads.toLocaleString()} pulls</span>
                    </div>

                    <button
                      id={`deploy-template-btn-${item.id}`}
                      onClick={() => handleLaunchTemplate(item.name)}
                      className="px-2.5 py-1.5 bg-slate-900 text-white rounded font-mono text-[10px] hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Deploy
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
