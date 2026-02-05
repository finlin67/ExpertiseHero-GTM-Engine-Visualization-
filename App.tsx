'use client';

import React from 'react';
import { 
  Network, 
  Search, 
  TrendingUp, 
  Zap, 
  MessageSquare, 
  Lightbulb, 
  Database
} from 'lucide-react';
import GtmCoreTile from './components/GtmCoreTile';

export default function App() {
  return (
    <div className="bg-[#f5f8f8] dark:bg-[#0a0f12] font-sans text-white overflow-x-hidden min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#224249] px-4 lg:px-10 py-3 bg-[#0a0f12]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-white">
            <div className="size-6 text-[#3dd6f5]">
              <Network className="w-8 h-8" />
            </div>
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">ExpertiseHero</h2>
          </div>
          <div className="hidden lg:flex items-center gap-9">
            <a className="text-white/70 hover:text-[#3dd6f5] text-sm font-medium transition-colors" href="#">Dashboard</a>
            <a className="text-white/70 hover:text-[#3dd6f5] text-sm font-medium transition-colors" href="#">Growth</a>
            <a className="text-white/70 hover:text-[#3dd6f5] text-sm font-medium transition-colors" href="#">Insights</a>
            <a className="text-white/70 hover:text-[#3dd6f5] text-sm font-medium transition-colors" href="#">Systems</a>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-4 lg:gap-8">
          <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#90c1cb] flex border-none bg-[#182f34] items-center justify-center pl-4 rounded-l-lg">
                <Search className="w-5 h-5" />
              </div>
              <input 
                className="flex w-full min-w-0 flex-1 rounded-lg text-white focus:outline-none focus:ring-0 border-none bg-[#182f34] placeholder:text-[#90c1cb] px-4 rounded-l-none pl-2 text-sm" 
                placeholder="Search insights..." 
              />
            </div>
          </label>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#3dd6f5] text-[#102023] text-sm font-bold transition-transform active:scale-95 hover:bg-[#68e0f8]">
            <span className="truncate">Go Pro</span>
          </button>
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-[#3dd6f5]/30" 
            style={{backgroundImage: 'url("https://picsum.photos/200")'}}
          ></div>
        </div>
      </header>

      <main className="flex-1 px-4 md:px-10 lg:px-40 py-8 relative">
        {/* Background Decoration */}
        <div 
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
                backgroundSize: '24px 24px'
            }}
        ></div>

        {/* Page Heading */}
        <div className="flex flex-wrap justify-between gap-3 mb-8 relative z-10">
          <div className="flex min-w-72 flex-col gap-2">
            <p className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">GTM Engine Dashboard</p>
            <p className="text-[#90c1cb] text-base font-normal">Real-time enterprise growth metrics and ecosystem performance.</p>
          </div>
          <div className="flex items-end">
            <span className="px-3 py-1 bg-[#3dd6f5]/10 border border-[#3dd6f5]/20 rounded-full text-[#3dd6f5] text-xs font-bold uppercase tracking-widest">Live Engine Status: Optimal</span>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
          
          {/* Stats Row (Left Column 4/12) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-[#182f34]/40 border border-[#224249] backdrop-blur-sm hover:border-[#3dd6f5]/30 transition-colors duration-300">
              <p className="text-[#90c1cb] text-sm font-medium uppercase tracking-wider">Pipeline Generated</p>
              <p className="text-white text-4xl font-black tracking-tight">$500M+</p>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-[#0bda54] w-4 h-4" />
                <p className="text-[#0bda54] text-sm font-bold">+12.5% vs LW</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl p-6 bg-[#182f34]/40 border border-[#224249] backdrop-blur-sm hover:border-[#3dd6f5]/30 transition-colors duration-300">
              <p className="text-[#90c1cb] text-sm font-medium uppercase tracking-wider">Sales Velocity</p>
              <p className="text-white text-4xl font-black tracking-tight">3.2x</p>
              <div className="flex items-center gap-2">
                <Zap className="text-[#0bda54] w-4 h-4" />
                <p className="text-[#0bda54] text-sm font-bold">+0.8x Acceleration</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl p-6 bg-[#182f34]/40 border border-[#224249] backdrop-blur-sm hover:border-[#3dd6f5]/30 transition-colors duration-300">
              <p className="text-[#90c1cb] text-sm font-medium uppercase tracking-wider">Active Channels</p>
              <div className="flex justify-between items-end">
                <p className="text-white text-4xl font-black tracking-tight">12</p>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0f12] bg-[#3dd6f5]"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0f12] bg-[#a855f7]"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0f12] bg-[#10b981]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Central Engine Visualization (Center 8/12) */}
          <div className="lg:col-span-8 min-h-[520px] flex items-center justify-center">
             {/* THE NEW COMPONENT */}
             <GtmCoreTile />
          </div>

        </div>

        {/* Pillars Detail Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          <div className="flex flex-col gap-3 rounded-xl border border-[#315f68] bg-[#182f34]/30 p-5 group hover:bg-[#182f34]/60 transition-colors cursor-pointer">
            <div className="text-[#3dd6f5] group-hover:drop-shadow-[0_0_8px_rgba(61,214,245,0.4)] transition-all">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-white text-base font-bold leading-tight">Content & Engagement</h2>
              <p className="text-[#90c1cb] text-sm mt-1">High Activity • Cyan Pillar</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#315f68] bg-[#182f34]/30 p-5 group hover:bg-[#182f34]/60 transition-colors cursor-pointer">
            <div className="text-purple-400 group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.4)] transition-all">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-white text-base font-bold leading-tight">Demand & Growth</h2>
              <p className="text-[#90c1cb] text-sm mt-1">Scaling Phase • Purple Pillar</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#315f68] bg-[#182f34]/30 p-5 group hover:bg-[#182f34]/60 transition-colors cursor-pointer">
            <div className="text-violet-400 group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.4)] transition-all">
              <Lightbulb className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-white text-base font-bold leading-tight">Strategy & Insights</h2>
              <p className="text-[#90c1cb] text-sm mt-1">Deep Analytics • Violet Pillar</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#315f68] bg-[#182f34]/30 p-5 group hover:bg-[#182f34]/60 transition-colors cursor-pointer">
            <div className="text-emerald-400 group-hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.4)] transition-all">
              <Database className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-white text-base font-bold leading-tight">Systems & Operations</h2>
              <p className="text-[#90c1cb] text-sm mt-1">Infrastructure • Emerald Pillar</p>
            </div>
          </div>
        </div>

        {/* Footer Acceleration Section */}
        <div className="mt-8 flex flex-col gap-2 p-6 rounded-2xl bg-[#182f34]/20 border border-[#224249] relative z-10 overflow-hidden">
          <div className="flex justify-between items-center mb-4">
            <p className="text-white text-lg font-bold">Acceleration Curve Performance</p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#3dd6f5]"></div>
                <span className="text-[#90c1cb] text-xs">Projected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <span className="text-[#90c1cb] text-xs">Actual</span>
              </div>
            </div>
          </div>
          <div className="flex min-h-[140px] flex-col gap-8 py-2">
            <svg className="w-full h-[120px]" preserveAspectRatio="none" viewBox="0 0 1000 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 100C100 95 200 90 300 80C400 70 500 50 600 40C700 30 800 15 900 10C1000 5 1000 5 1000 5" stroke="#3dd6f5" strokeLinecap="round" strokeWidth="4" fill="none"></path>
              <path d="M0 110C100 105 200 100 300 85C400 75 500 55 600 45C700 35 800 20 900 15C1000 10 1000 10 1000 10" opacity="0.6" stroke="#10b981" strokeDasharray="10 10" strokeLinecap="round" strokeWidth="4" fill="none"></path>
            </svg>
            <div className="flex justify-between px-2">
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">JAN</p>
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">MAR</p>
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">MAY</p>
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">JUL</p>
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">SEP</p>
              <p className="text-[#90c1cb] text-xs font-bold tracking-widest">NOV</p>
              <p className="text-[#3dd6f5] text-xs font-bold tracking-widest">NOW</p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}