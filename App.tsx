
import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Box, Compass, RotateCcw, Parallel, Maximize2, MoveRight, Info } from 'lucide-react';
import VectorCanvas from './components/VectorCanvas';
import { SlideType, Vector } from './types';

const SLIDES = [
  {
    id: 'intro' as SlideType,
    title: '¿Qué es un Vector?',
    subtitle: 'Fundamentos de la Física y Matemática',
    description: 'Un vector es un segmento de recta orientado que se utiliza para representar magnitudes que no solo tienen un valor numérico, sino también una dirección.'
  },
  {
    id: 'components' as SlideType,
    title: 'Componentes Fundamentales',
    subtitle: 'Anatomía de un Vector',
    description: 'Todo vector está definido por tres elementos clave: Módulo (longitud), Dirección (la recta que lo contiene) y Sentido (hacia dónde apunta).'
  },
  {
    id: 'equipollent' as SlideType,
    title: 'Vectores Equipolentes',
    subtitle: 'Identidad Espacial',
    description: 'Dos vectores son equipolentes si tienen el mismo módulo, la misma dirección y el mismo sentido. Son esencialmente el "mismo" vector en posiciones diferentes.'
  },
  {
    id: 'parallel' as SlideType,
    title: 'Vectores Paralelos',
    subtitle: 'Misma Trayectoria',
    description: 'Vectores cuyas rectas de soporte son paralelas. Tienen la misma dirección, pero pueden tener diferente módulo o sentido.'
  },
  {
    id: 'opposite' as SlideType,
    title: 'Vectores Opuestos',
    subtitle: 'Espejo Vectorial',
    description: 'Dos vectores son opuestos si tienen el mismo módulo y dirección, pero sentidos contrarios (180 grados de diferencia).'
  }
];

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const slide = SLIDES[currentSlideIndex];

  const nextSlide = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  // Define vectors based on slide
  const getVectors = (): Vector[] => {
    switch (slide.id) {
      case 'intro':
        return [{ id: 'v1', x: 6, y: 4, originX: 0, originY: 0, color: '#38bdf8', label: 'u' }];
      case 'components':
        return [{ id: 'v1', x: 5, y: 5, originX: -2, originY: -2, color: '#fbbf24', label: 'v' }];
      case 'equipollent':
        return [
          { id: 'v1', x: 4, y: 3, originX: -6, originY: -2, color: '#c084fc', label: 'u' },
          { id: 'v2', x: 4, y: 3, originX: 2, originY: 1, color: '#c084fc', label: 'v' }
        ];
      case 'parallel':
        return [
          { id: 'v1', x: 6, y: 2, originX: -8, originY: 2, color: '#2dd4bf', label: 'a' },
          { id: 'v2', x: 3, y: 1, originX: -2, originY: -4, color: '#2dd4bf', label: 'b' }
        ];
      case 'opposite':
        return [
          { id: 'v1', x: 5, y: 3, originX: -5, originY: 0, color: '#f43f5e', label: 'w' },
          { id: 'v2', x: -5, y: -3, originX: 0, originY: 0, color: '#fb7185', label: '-w' }
        ];
      default:
        return [];
    }
  };

  const vectors = getVectors();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-7xl z-10 flex flex-col md:flex-row gap-8 items-stretch">
        
        {/* Left Side: Content */}
        <div className="flex-1 flex flex-col justify-between space-y-8">
          <header>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Compass className="text-blue-400 w-6 h-6" />
              </div>
              <span className="text-blue-400 font-bold tracking-tighter mono">MATEMÁTICAS APLICADAS</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              {slide.title}
            </h1>
            <p className="text-2xl text-slate-400 mt-2 font-light">
              {slide.subtitle}
            </p>
          </header>

          <section className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm shadow-xl">
            <p className="text-lg text-slate-300 leading-relaxed italic">
              "{slide.description}"
            </p>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {slide.id === 'components' && (
                <>
                  <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                    <Maximize2 className="text-amber-400 w-5 h-5" />
                    <span className="text-slate-300">Módulo (Longitud)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                    <MoveRight className="text-amber-400 w-5 h-5" />
                    <span className="text-slate-300">Dirección y Sentido</span>
                  </div>
                </>
              )}
              {slide.id === 'equipollent' && (
                <div className="col-span-full flex items-center gap-3 p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <Info className="text-purple-400 w-5 h-5" />
                  <span className="text-slate-300">Módulo, Dirección y Sentido idénticos.</span>
                </div>
              )}
            </div>
          </section>

          <footer className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-slate-700 shadow-lg"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button 
                onClick={nextSlide}
                disabled={currentSlideIndex === SLIDES.length - 1}
                className="p-4 rounded-full bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/20"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              {SLIDES.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlideIndex ? 'w-10 bg-blue-500' : 'w-2 bg-slate-700'}`}
                />
              ))}
            </div>
          </footer>
        </div>

        {/* Right Side: Interactive Visualizer */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <VectorCanvas vectors={vectors} />
            
            <div className="mt-6 space-y-4">
              <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
                <h3 className="text-slate-400 mono text-xs uppercase tracking-widest mb-4">Datos del Sistema</h3>
                <div className="space-y-3">
                  {vectors.map(v => (
                    <div key={v.id} className="flex justify-between items-center p-3 bg-slate-950/50 rounded border border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: v.color }}></div>
                        <span className="text-white mono font-bold">Vector {v.label}</span>
                      </div>
                      <div className="text-slate-500 mono text-sm">
                        Δx: {v.x} | Δy: {v.y} | |{v.label}|: {Math.sqrt(v.x**2 + v.y**2).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center gap-8">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-white mono">{currentSlideIndex + 1}</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-tighter mono">Slide ID</span>
                </div>
                <div className="h-full w-[1px] bg-slate-800"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-white mono">{vectors.length}</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-tighter mono">Entities</span>
                </div>
                <div className="h-full w-[1px] bg-slate-800"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-white mono">2D</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-tighter mono">Space</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
