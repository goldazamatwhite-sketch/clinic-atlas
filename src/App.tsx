import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { emergencyAlgorithms } from './data/emergencyData';
import { knowledgeCards, testQuestions } from './data/trainingData';
import {
  AlertTriangle, Activity, Heart, Brain, Wind, Droplets, ThermometerSun,
  Zap, Pill, ShieldAlert, Calculator, ChevronLeft, Home, Settings, BookOpen,
  Trash2, Clock, CheckCircle2, XCircle, Info, FileText, Scale, AlertCircle,
  Languages, Moon, Sun, Menu, X, Award, TrendingUp, ClipboardList,
  Beaker, BarChart3, HelpCircle, ChevronRight, Siren, Recycle, GraduationCap
} from 'lucide-react';

// ==================== MAIN APP ====================
function AppContent() {
  const { lang, setLang, t } = useApp();
  const [screen, setScreen] = useState<string>('home');
  const [selectedAlgo, setSelectedAlgo] = useState<string | null>(null);
  const [selectedCalc, setSelectedCalc] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const goHome = () => { setScreen('home'); setSelectedAlgo(null); setSelectedCalc(null); setMenuOpen(false); };
  const goModule = (m: string) => { setScreen(m); setSelectedAlgo(null); setSelectedCalc(null); setMenuOpen(false); };
  const openEmergencyAlgo = (id: string) => { setScreen('emergency'); setSelectedAlgo(id); setSelectedCalc(null); setMenuOpen(false); };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#EAF0F8] font-[Inter]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#10192B]/96 backdrop-blur border-b border-[#24324A] px-4 py-3">
        <div className="relative flex items-center justify-center min-h-[44px]">
          <div className="absolute left-0 top-1/2 -translate-y-1/2">
            {screen !== 'home' && (
              <button onClick={goHome} className="min-w-[44px] min-h-[44px] p-2 rounded-2xl text-[#A9B7CC] hover:bg-[#18243A] hover:text-[#EAF0F8] transition-colors flex items-center justify-center" aria-label={t('home')}>
                <ChevronLeft size={22} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 px-12">
            <div className="w-10 h-10 bg-[#18243A] border border-[#2B3A52] rounded-2xl flex items-center justify-center text-[#E25555]">
              <BookOpen size={20} />
            </div>
            <div className="text-center">
              <h1 className="text-[17px] sm:text-lg font-semibold leading-tight tracking-[-0.01em]">{t('appTitle')}</h1>
            </div>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button onClick={() => setLang(lang === 'ru' ? 'kz' : 'ru')} className="min-h-[40px] flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#18243A] border border-[#2B3A52] text-xs font-semibold text-[#D7E2F0] hover:bg-[#1D2B43] transition-colors">
              <Languages size={14} />
              {lang === 'ru' ? 'KZ' : 'RU'}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="min-w-[40px] min-h-[40px] p-2 rounded-2xl text-[#A9B7CC] hover:bg-[#18243A] hover:text-[#EAF0F8] transition-colors flex items-center justify-center" aria-label="Menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-[72px] right-4 z-50 bg-[#131D31] border border-[#2B3A52] rounded-2xl shadow-2xl shadow-black/20 p-2 min-w-[210px]">
          <button onClick={() => goModule('settings')} className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-[#18243A] text-[13px] text-left text-[#D7E2F0]">
            <Settings size={16} className="text-[#A9B7CC]" /> {t('settings')}
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="pb-24">
        {screen === 'home' && <HomeScreen goModule={goModule} openEmergencyAlgo={openEmergencyAlgo} />}
        {screen === 'emergency' && !selectedAlgo && !selectedCalc && (
          <EmergencyModule setSelectedAlgo={setSelectedAlgo} setSelectedCalc={setSelectedCalc} />
        )}
        {screen === 'emergency' && selectedAlgo && (
          <AlgorithmDetail algoId={selectedAlgo} onBack={() => setSelectedAlgo(null)} />
        )}
        {screen === 'emergency' && selectedCalc && (
          <CalculatorScreen calcId={selectedCalc} onBack={() => setSelectedCalc(null)} />
        )}
        {screen === 'pain' && <PainModule />}
        {screen === 'falls' && <FallsModule />}
        {screen === 'waste' && <WasteModule />}
        {screen === 'training' && <TrainingModule />}
        {screen === 'settings' && <SettingsScreen />}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#10192B]/96 backdrop-blur border-t border-[#24324A] px-2 py-2 pb-safe flex justify-around z-40">
        <NavBtn icon={<Home size={20} />} label={t('home')} active={screen === 'home'} onClick={goHome} accent="slate" />
        <NavBtn icon={<Siren size={20} />} label={t('emergency')} active={screen === 'emergency'} onClick={() => goModule('emergency')} accent="red" />
        <NavBtn icon={<Zap size={20} />} label={t('pain')} active={screen === 'pain'} onClick={() => goModule('pain')} accent="blue" />
        <NavBtn icon={<AlertTriangle size={20} />} label={t('falls')} active={screen === 'falls'} onClick={() => goModule('falls')} accent="amber" />
        <NavBtn icon={<Recycle size={20} />} label={t('waste')} active={screen === 'waste'} onClick={() => goModule('waste')} accent="green" />
      </nav>
    </div>
  );
}

function NavBtn({ icon, label, active, onClick, accent }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void; accent: 'slate' | 'red' | 'blue' | 'amber' | 'green' }) {
  const activeStyles: Record<string, { pill: string; icon: string; text: string }> = {
    slate: { pill: 'bg-[#1A263A]', icon: 'text-[#D7E2F0]', text: 'text-[#EAF0F8]' },
    red: { pill: 'bg-[#2A1820]', icon: 'text-[#F07171]', text: 'text-[#F3D7D7]' },
    blue: { pill: 'bg-[#16243A]', icon: 'text-[#7CABFF]', text: 'text-[#D8E7FF]' },
    amber: { pill: 'bg-[#2A2114]', icon: 'text-[#F0BE62]', text: 'text-[#F5E6C8]' },
    green: { pill: 'bg-[#152822]', icon: 'text-[#6BCB9A]', text: 'text-[#D5EFE3]' },
  };
  const s = activeStyles[accent];
  return (
    <button onClick={onClick} className={`min-w-[64px] min-h-[52px] flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-2xl transition-colors ${active ? s.pill : 'hover:bg-[#162033]'}`}>
      <span className={active ? s.icon : 'text-[#7F8DA3]'}>{icon}</span>
      <span className={`text-[11px] leading-none ${active ? `${s.text} font-medium` : 'text-[#7F8DA3]'}`}>{label}</span>
    </button>
  );
}

// ==================== HOME SCREEN ====================
function HomeScreen({ goModule, openEmergencyAlgo }: { goModule: (m: string) => void; openEmergencyAlgo: (id: string) => void }) {
  const { t } = useApp();
  const quickItems = [
    { id: 'cpr', key: 'cpr', icon: <Heart size={16} /> },
    { id: 'anaphylaxis', key: 'anaphylaxis', icon: <ShieldAlert size={16} /> },
    { id: 'acs', key: 'acs', icon: <Activity size={16} /> },
    { id: 'stroke', key: 'stroke', icon: <Brain size={16} /> },
  ];
  const modules = [
    { id: 'emergency', key: 'emergency', icon: <Siren size={24} />, accent: '#E25555', accentSoft: 'rgba(226,85,85,0.12)', desc: t('emergencyDesc'), badge: '23' },
    { id: 'pain', key: 'pain', icon: <Zap size={24} />, accent: '#4C8DFF', accentSoft: 'rgba(76,141,255,0.12)', desc: t('painDesc'), badge: '5' },
    { id: 'falls', key: 'falls', icon: <AlertTriangle size={24} />, accent: '#E2A23A', accentSoft: 'rgba(226,162,58,0.12)', desc: t('fallsDesc'), badge: '4' },
    { id: 'waste', key: 'waste', icon: <Recycle size={24} />, accent: '#43B07A', accentSoft: 'rgba(67,176,122,0.12)', desc: t('wasteDesc'), badge: '5' },
    { id: 'training', key: 'training', icon: <GraduationCap size={24} />, accent: '#8B93A8', accentSoft: 'rgba(139,147,168,0.12)', desc: t('trainingDesc'), badge: '' },
  ];

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Disclaimer */}
      <div className="bg-[#1A2231] border border-[#3A3424] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[rgba(226,162,58,0.12)] flex items-center justify-center flex-shrink-0">
            <Info size={18} className="text-[#E2A23A]" />
          </div>
          <p className="text-[14px] text-[#D7C9A8] leading-relaxed">{t('disclaimer')}</p>
        </div>
      </div>

      {/* Quick Emergency */}
      <div className="bg-[#161C2A] border border-[#3A2430] rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E25555]" />
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#E7B8B8]">{t('quickEmergency')}</h2>
          </div>
          <button onClick={() => goModule('emergency')} className="text-[13px] text-[#A9B7CC] hover:text-[#EAF0F8] flex items-center gap-1">
            {t('emergency')} <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {quickItems.map(item => (
            <button
              key={item.id}
              onClick={() => openEmergencyAlgo(item.id)}
              className="min-h-[52px] flex items-center gap-2.5 px-3 py-3 rounded-2xl bg-[#1D1720] border border-[#4A2830] text-left hover:bg-[#261A22] active:bg-[#2B1D25] transition-colors"
            >
              <span className="text-[#F07171] flex-shrink-0">{item.icon}</span>
              <span className="text-[13px] font-medium text-[#F0DADA] leading-snug">{t(item.key)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Module Cards */}
      <div className="space-y-3">
        {modules.map(mod => (
          <button
            key={mod.id}
            onClick={() => goModule(mod.id)}
            className="w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:bg-[#172238] active:bg-[#18263D] transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: mod.accentSoft, color: mod.accent }}>
                {mod.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[17px] text-[#EAF0F8]">{t(mod.key)}</h3>
                  {mod.badge && <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#1B2740] text-[#A9B7CC] border border-[#2A3A52]">{mod.badge}</span>}
                </div>
                <p className="text-[14px] text-[#A9B7CC] mt-1 leading-snug">{mod.desc}</p>
              </div>
              <ChevronRight size={20} className="text-[#6F7F96] flex-shrink-0" />
            </div>
          </button>
        ))}
      </div>

      {/* Regulatory Info */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h4 className="text-[12px] font-semibold text-[#8FA0B8] uppercase tracking-[0.08em] mb-3">Нормативная база</h4>
        <div className="space-y-2 text-[14px] text-[#B7C5D8]">
          <p>• Приказ МЗ РК №496 (2018)</p>
          <p>• Приказ МЗ РК №348 (2019)</p>
          <p>• СП 2.1.3.004-2018</p>
          <p>• СНиП РК 3.02-05-2019</p>
          <p>• Клинические протоколы для взрослых</p>
        </div>
      </div>
    </div>
  );
}

// ==================== EMERGENCY MODULE ====================
function EmergencyModule({ setSelectedAlgo, setSelectedCalc }: { setSelectedAlgo: (id: string) => void; setSelectedCalc: (id: string) => void }) {
  const { t } = useApp();
  const [tab, setTab] = useState<'algo' | 'calc'>('algo');

  const calcList = [
    { id: 'adrenaline', key: 'adrenaline' },
    { id: 'parkland', key: 'parkland' },
    { id: 'insulin_dka', key: 'insulinDKA' },
    { id: 'diuresis', key: 'targetDiuresis' },
    { id: 'potassium', key: 'potassiumCorrection' },
    { id: 'burn_area', key: 'burnArea' },
    { id: 'bp_reduction', key: 'bpReduction' },
    { id: 'mgso4', key: 'mgso4' },
    { id: 'sepsis_bolus', key: 'sepsisBolus' },
    { id: 'norepinephrine', key: 'norepinephrine' },
  ];

  return (
    <div className="px-4 py-5">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-[#EAF0F8]">{t('emergency')}</h2>
        <p className="text-[14px] text-[#A9B7CC] mt-1">{t('emergencyDesc')}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 p-1 bg-[#131D31] border border-[#24324A] rounded-2xl">
        <button onClick={() => setTab('algo')} className={`flex-1 min-h-[44px] py-2.5 rounded-2xl text-[14px] font-medium transition-colors ${tab === 'algo' ? 'bg-[#2A1820] text-[#F3D7D7] border border-[#4A2830]' : 'text-[#A9B7CC] hover:text-[#EAF0F8]'}`}>
          {t('algorithms')} ({emergencyAlgorithms.length})
        </button>
        <button onClick={() => setTab('calc')} className={`flex-1 min-h-[44px] py-2.5 rounded-2xl text-[14px] font-medium transition-colors ${tab === 'calc' ? 'bg-[#2A1820] text-[#F3D7D7] border border-[#4A2830]' : 'text-[#A9B7CC] hover:text-[#EAF0F8]'}`}>
          {t('calculators')} (10)
        </button>
      </div>

      {tab === 'algo' ? (
        <div className="space-y-2.5">
          {emergencyAlgorithms.map(algo => (
            <button
              key={algo.id}
              onClick={() => setSelectedAlgo(algo.id)}
              className="w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:bg-[#172238] active:bg-[#18263D] transition-colors flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-[rgba(226,85,85,0.12)] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Activity size={20} className="text-[#F07171]" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-[15px] text-[#EAF0F8] leading-snug">{t(algo.key)}</h4>
                <p className="text-[13px] text-[#8FA0B8] mt-1">{algo.steps.length} {t('step').toLowerCase()}ов</p>
              </div>
              <ChevronRight size={18} className="text-[#6F7F96] flex-shrink-0" />
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {calcList.map(calc => (
            <button
              key={calc.id}
              onClick={() => setSelectedCalc(calc.id)}
              className="w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:bg-[#172238] active:bg-[#18263D] transition-colors flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-[rgba(76,141,255,0.12)] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Calculator size={20} className="text-[#7CABFF]" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-[15px] text-[#EAF0F8] leading-snug">{t(calc.key)}</h4>
              </div>
              <ChevronRight size={18} className="text-[#6F7F96] flex-shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ==================== ALGORITHM DETAIL ====================
function AlgorithmDetail({ algoId, onBack }: { algoId: string; onBack: () => void }) {
  const { t } = useApp();
  const algo = emergencyAlgorithms.find(a => a.id === algoId);
  if (!algo) return null;

  return (
    <div className="px-4 py-5 space-y-4">
      <button onClick={onBack} className="min-h-[44px] inline-flex items-center gap-2 text-[14px] text-[#A9B7CC] hover:text-[#EAF0F8]">
        <ChevronLeft size={18} /> {t('back')}
      </button>

      <div className="bg-[#1A1620] border border-[#4A2830] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[rgba(226,85,85,0.14)] flex items-center justify-center flex-shrink-0">
            <Siren size={20} className="text-[#F07171]" />
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-[#F2E6E8] leading-snug">{t(algo.key)}</h2>
            <p className="text-[13px] text-[#C9AEB4] mt-1.5 leading-relaxed">{algo.regulation}</p>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-4 flex items-center gap-2 text-[#EAF0F8]">
          <ClipboardList size={18} className="text-[#F07171]" /> {t('algorithm')}
        </h3>
        <div className="space-y-0">
          {algo.steps.map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex flex-col items-center flex-shrink-0">
                <span className="w-7 h-7 bg-[#2A1A22] border border-[#5A2E38] rounded-full flex items-center justify-center text-[12px] font-semibold text-[#F2B8B8]">
                  {i + 1}
                </span>
                {i < algo.steps.length - 1 && <div className="w-px flex-1 min-h-[18px] bg-[#2F3D55] my-1" />}
              </div>
              <p className="text-[15px] text-[#DCE6F2] leading-relaxed pb-4">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Equipment */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2 text-[#EAF0F8]">
          <Activity size={18} className="text-[#7CABFF]" /> {t('equipment')}
        </h3>
        <div className="flex flex-wrap gap-2">
          {algo.equipment.map((eq, i) => (
            <span key={i} className="bg-[#16243A] text-[#C9DBF8] text-[13px] px-3 py-2 rounded-2xl border border-[#29405F]">
              {eq}
            </span>
          ))}
        </div>
      </div>

      {/* Doses */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2 text-[#EAF0F8]">
          <Pill size={18} className="text-[#9AA7FF]" /> {t('dose')}
        </h3>
        <div className="space-y-2.5">
          {algo.doses.map((dose, i) => (
            <p key={i} className="text-[15px] text-[#DCE6F2] flex items-start gap-2 leading-relaxed">
              <span className="text-[#9AA7FF] mt-0.5">•</span> <span>{dose}</span>
            </p>
          ))}
        </div>
      </div>

      {/* Warnings */}
      <div className="bg-[#1E1A14] border border-[#5A4522] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2 text-[#F0D7A8]">
          <AlertTriangle size={18} className="text-[#E2A23A]" /> {t('warning')}
        </h3>
        <div className="space-y-2.5">
          {algo.warnings.map((w, i) => (
            <p key={i} className="text-[15px] text-[#EEDDBB] flex items-start gap-2 leading-relaxed">
              <span className="text-[#E2A23A] mt-0.5">!</span> <span>{w}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== CALCULATOR SCREEN ====================
function CalculatorScreen({ calcId, onBack }: { calcId: string; onBack: () => void }) {
  const { t, history, addHistory } = useApp();

  const calculators: Record<string, { title: string; fields: { key: string; label: string; unit: string; type: string; min?: number; max?: number }[]; formula: (params: Record<string, number>) => { result: string; warning?: string; critical?: boolean }; version: string }> = {
    adrenaline: {
      title: t('adrenaline'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
        { key: 'condition', label: 'Состояние', unit: '', type: 'select' },
      ],
      formula: (p) => {
        const dose = 0.01 * p.weight;
        const vol = dose / 0.1;
        return {
          result: `Доза: ${dose.toFixed(2)} мг (${vol.toFixed(1)} мл 0.1% р-ра в/м)`,
          warning: dose > 0.5 ? 'Максимальная разовая доза 0.5 мг!' : undefined,
          critical: dose > 1.0
        };
      }
    },
    parkland: {
      title: t('parkland'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
        { key: 'burnPercent', label: 'Площадь ожога', unit: '%', type: 'number', min: 1, max: 100 },
      ],
      formula: (p) => {
        const total = 4 * p.weight * p.burnPercent;
        const first8h = total / 2;
        const rate8h = first8h / 8;
        const next16h = total / 2;
        const rate16h = next16h / 16;
        return {
          result: `Всего за 24 ч: ${total.toFixed(0)} мл\nПервые 8 ч: ${first8h.toFixed(0)} мл (${rate8h.toFixed(0)} мл/час)\nСледующие 16 ч: ${next16h.toFixed(0)} мл (${rate16h.toFixed(0)} мл/час)`,
          warning: p.burnPercent > 50 ? 'Ожоги > 50% — прогноз серьёзный' : undefined,
          critical: p.burnPercent > 70
        };
      }
    },
    insulin_dka: {
      title: t('insulinDKA'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
        { key: 'glucose', label: 'Глюкоза крови', unit: 'ммоль/л', type: 'number', min: 1, max: 60 },
        { key: 'potassium', label: 'Калий (K+)', unit: 'ммоль/л', type: 'number', min: 1, max: 10 },
      ],
      formula: (p) => {
        if (p.potassium < 3.3) {
          return { result: '⛔ СТОП! Сначала ввести K+!\nK+ < 3.3 — инсулин ПРОТИВОПОКАЗАН\nВвести KCl 20-40 мЭкв/час, повторить K+ через 2 ч', critical: true };
        }
        const dose = 0.1 * p.weight;
        return {
          result: `Инсулин короткого действия: ${dose.toFixed(1)} ЕД/час в/в\nЦель: снижение глюкозы на 3-4 ммоль/л/час\nПри глюкозе < 13.9 — добавить декстрозу 5%`,
          warning: p.glucose < 13.9 ? 'Глюкоза < 13.9 — перейти на декстрозу 5% + инсулин' : undefined
        };
      }
    },
    diuresis: {
      title: t('targetDiuresis'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
      ],
      formula: (p) => {
        const target = p.weight * 1; // 1 мл/кг/час минимум
        return {
          result: `Целевой диурез: ≥ ${target.toFixed(0)} мл/час\n(≥ ${target.toFixed(0)} мл/час для адекватной перфузии)\nМинимум: ${(p.weight * 0.5).toFixed(0)} мл/час`,
          warning: undefined
        };
      }
    },
    potassium: {
      title: t('potassiumCorrection'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'currentK', label: 'Текущий K+', unit: 'ммоль/л', type: 'number', min: 1, max: 10 },
        { key: 'targetK', label: 'Целевой K+', unit: 'ммоль/л', type: 'number', min: 3, max: 5.5 },
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
      ],
      formula: (p) => {
        const deficit = p.targetK - p.currentK;
        if (deficit <= 0) return { result: 'K+ в норме или выше целевого. Коррекция не требуется.', warning: p.currentK > 5.5 ? '⛔ ГИПЕРКАЛИЕМИЯ! Требуется снижение K+' : undefined, critical: p.currentK > 6.5 };
        const meq = deficit * 0.4 * p.weight;
        return {
          result: `Дефицит K+: ${deficit.toFixed(1)} ммоль/л\nНеобходимо: ${meq.toFixed(0)} мЭкв KCl\nСкорость: макс 10-20 мЭкв/час (периферически)\nМакс 40 мЭкв/час (через ЦВК с контролем ЭКГ)`,
          warning: meq > 100 ? 'Большой дефицит — медленная коррекция!' : undefined
        };
      }
    },
    burn_area: {
      title: t('burnArea'),
      version: 'Правило девятки, Приказ МЗ РК №496',
      fields: [
        { key: 'head', label: 'Голова и шея', unit: '%', type: 'number', min: 0, max: 9 },
        { key: 'armL', label: 'Рука левая', unit: '%', type: 'number', min: 0, max: 9 },
        { key: 'armR', label: 'Рука правая', unit: '%', type: 'number', min: 0, max: 9 },
        { key: 'chestFront', label: 'Грудь спереди', unit: '%', type: 'number', min: 0, max: 18 },
        { key: 'chestBack', label: 'Спина', unit: '%', type: 'number', min: 0, max: 18 },
        { key: 'legL', label: 'Нога левая', unit: '%', type: 'number', min: 0, max: 18 },
        { key: 'legR', label: 'Нога правая', unit: '%', type: 'number', min: 0, max: 18 },
        { key: 'perineum', label: 'Промежность', unit: '%', type: 'number', min: 0, max: 1 },
      ],
      formula: (p) => {
        const total = p.head + p.armL + p.armR + p.chestFront + p.chestBack + p.legL + p.legR + p.perineum;
        let severity = 'Лёгкие ожоги (< 10%)';
        if (total >= 40) severity = '⛔ КРИТИЧЕСКИЕ ожоги (> 40%) — летальность высокая';
        else if (total >= 25) severity = 'Тяжёлые ожоги (25-40%)';
        else if (total >= 10) severity = 'Среднетяжёлые ожоги (10-25%)';
        return {
          result: `Площадь ожога: ${total}%\nКатегория: ${severity}\n\nПравило 9: Голова 9%, каждая рука 9%, грудь 18%, спина 18%, каждая нога 18%, промежность 1%`,
          critical: total >= 40
        };
      }
    },
    bp_reduction: {
      title: t('bpReduction'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'currentSBP', label: 'Текущее САД', unit: 'мм рт.ст.', type: 'number', min: 80, max: 300 },
        { key: 'targetSBP', label: 'Целевое САД', unit: 'мм рт.ст.', type: 'number', min: 80, max: 200 },
      ],
      formula: (p) => {
        const diff = p.currentSBP - p.targetSBP;
        const maxReduction = p.currentSBP * 0.25;
        return {
          result: `Снижение: ${diff} мм рт.ст.\nМакс. снижение за 1 час: ${maxReduction.toFixed(0)} мм рт.ст. (25%)\n\n${diff > maxReduction ? '⚠️ СНИЖАТЬ МЕДЛЕННО! Не более 25% за первый час' : 'Допустимое снижение'}`,
          warning: diff > maxReduction ? 'Превышена максимальная скорость снижения!' : undefined,
          critical: p.currentSBP > 220
        };
      }
    },
    mgso4: {
      title: t('mgso4'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
      ],
      formula: (p) => {
        const loading = 4; // g
        const maintenance = 2; // g/hour
        return {
          result: `Нагрузочная доза: ${loading} г (16 мл 25% р-ра) в/в за 15-20 мин\nПоддерживающая: ${maintenance} г/час (8 мл 25%/час)\n\nКонтроль:\n• Сухожильные рефлексы\n• ЧД > 16/мин\n• Диурез > 25 мл/час\n\nАнтидот: CaCl2 10% — 10 мл в/в`,
          warning: undefined
        };
      }
    },
    sepsis_bolus: {
      title: t('sepsisBolus'),
      version: 'Surviving Sepsis Campaign 2021',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
      ],
      formula: (p) => {
        const bolus = 30 * p.weight;
        return {
          result: `Болюс кристаллоидов: ${bolus.toFixed(0)} мл\nВвести за 3 часа (10 мл/кг/час)\n\nПрепарат выбора: Ringer Lactate или NaCl 0.9%\nКонтроль: лактат, АД, диурез, ЧСС\nПовторная оценка после болюса!`,
          warning: undefined
        };
      }
    },
    norepinephrine: {
      title: t('norepinephrine'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
        { key: 'concentration', label: 'Концентрация р-ра', unit: 'мкг/мл', type: 'number', min: 4, max: 32 },
        { key: 'dose', label: 'Доза', unit: 'мкг/кг/мин', type: 'number', min: 0.01, max: 2 },
      ],
      formula: (p) => {
        const rateMlH = (p.dose * p.weight * 60) / p.concentration;
        return {
          result: `Скорость инфузии: ${rateMlH.toFixed(1)} мл/час\n\nФормула: (доза × вес × 60) / концентрация\n= (${p.dose} × ${p.weight} × 60) / ${p.concentration}\n\nНачальная доза: 0.05 мкг/кг/мин\nМаксимальная: 2 мкг/кг/мин\nЦелевое САД: ≥ 65 мм рт.ст.`,
          warning: p.dose > 0.5 ? 'Высокая доза — рассмотреть добавление вазопрессина' : undefined,
          critical: p.dose > 1.0
        };
      }
    }
  };

  const calc = calculators[calcId];
  if (!calc) return null;

  return <CalculatorForm calc={calc} onBack={onBack} calcId={calcId} />;
}

function CalculatorForm({ calc, onBack, calcId }: { calc: any; onBack: () => void; calcId: string }) {
  const { t, history, addHistory } = useApp();
  const [params, setParams] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | undefined>();
  const [critical, setCritical] = useState(false);

  const handleCalculate = () => {
    const res = calc.formula(params);
    setResult(res.result);
    setWarning(res.warning);
    setCritical(res.critical || false);
    addHistory({
      id: Date.now().toString(),
      type: calcId,
      params,
      result: res.result,
      timestamp: Date.now()
    });
  };

  return (
    <div className="px-4 py-5 space-y-4">
      <button onClick={onBack} className="min-h-[44px] inline-flex items-center gap-2 text-[14px] text-[#A9B7CC] hover:text-[#EAF0F8]">
        <ChevronLeft size={18} /> {t('back')}
      </button>

      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold text-[#EAF0F8] leading-snug">{calc.title}</h2>
        <p className="text-[13px] text-[#8FA0B8] mt-1.5">{t('version')}: {calc.version}</p>
      </div>

      {/* Input Fields */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-4">
        <h3 className="font-semibold text-[15px] flex items-center gap-2 text-[#EAF0F8]">
          <Calculator size={18} className="text-[#7CABFF]" /> {t('inputParams')}
        </h3>
        {calc.fields.map((field: any) => (
          <div key={field.key}>
            <label className="text-[13px] text-[#A9B7CC] mb-1.5 block">{field.label} {field.unit && `(${field.unit})`}</label>
            <input
              type="number"
              value={params[field.key] || ''}
              onChange={(e) => setParams({ ...params, [field.key]: parseFloat(e.target.value) || 0 })}
              min={field.min}
              max={field.max}
              className="w-full min-h-[48px] bg-[#0F1828] border border-[#31445F] rounded-2xl px-3.5 py-3 text-[15px] text-[#EAF0F8] placeholder:text-[#6F7F96] focus:border-[#4C8DFF] focus:outline-none"
              placeholder={t('enterValue')}
            />
          </div>
        ))}
        <button
          onClick={handleCalculate}
          className="w-full min-h-[48px] bg-[#2A4468] hover:bg-[#34537E] border border-[#3E5E8A] text-[#F3F7FB] font-semibold py-3 text-[15px] rounded-2xl transition-colors active:bg-[#2C4A72]"
        >
          {t('calculate')}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className={`rounded-2xl p-4 border ${critical ? 'bg-[#2A171B] border-[#7A3038]' : warning ? 'bg-[#211C14] border-[#6A5324]' : 'bg-[#14231D] border-[#2F6A52]'}`}>
          <h3 className={`font-semibold text-[15px] mb-2 flex items-center gap-2 ${critical ? 'text-[#F2B8BC]' : warning ? 'text-[#F0D7A8]' : 'text-[#BCE8D3]'}`}>
            {critical ? <XCircle size={18} /> : warning ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            {t('result')}
          </h3>
          <pre className="text-[15px] text-[#EAF0F8] whitespace-pre-wrap font-[Inter] leading-relaxed">{result}</pre>
          {critical && <p className="text-[13px] text-[#F28B93] mt-3 font-semibold">{t('critical')}!</p>}
          {warning && !critical && <p className="text-[13px] text-[#E8C77A] mt-3 leading-relaxed">{warning}</p>}
        </div>
      )}

      {/* History */}
      {history.filter(h => h.type === calcId).length > 0 && (
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2 text-[#EAF0F8]">
            <Clock size={18} className="text-[#8FA0B8]" /> {t('lastCalcs')}
          </h3>
          <div className="space-y-2">
            {history.filter(h => h.type === calcId).slice(0, 5).map(h => (
              <div key={h.id} className="text-[13px] text-[#D7E2F0] bg-[#10192B] border border-[#22314A] rounded-2xl p-3">
                <p className="text-[#8FA0B8]">{new Date(h.timestamp).toLocaleString()}</p>
                <p className="mt-1 leading-relaxed">{h.result.split('\n')[0]}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== PAIN MODULE ====================
function PainModule() {
  const { t } = useApp();
  const [activeScale, setActiveScale] = useState<string | null>(null);
  const [nrsValue, setNrsValue] = useState(0);
  const [vasValue, setVasValue] = useState(50);
  
  // BPI states
  const [bpiScores, setBpiScores] = useState<Record<string, number>>({
    worst: 0, least: 0, average: 0, current: 0,
    general: 0, mood: 0, walking: 0, work: 0, relations: 0, sleep: 0, enjoyment: 0
  });
  
  // DN4 states
  const [dn4Scores, setDn4Scores] = useState<Record<string, boolean>>({});
  
  // RASS states
  const [rassScore, setRassScore] = useState(0);
  
  // BPS states
  const [bpsScores, setBpsScores] = useState<Record<string, number>>({
    face: 1, upperLimbs: 1, ventilation: 1
  });
  
  // CPOT states
  const [cpotScores, setCpotScores] = useState<Record<string, number>>({
    face: 0, movements: 0, muscleTension: 0, compliance: 0
  });
  
  // McGill states
  const [mcgillScores, setMcgillScores] = useState<Record<string, number>>({});
  const [vasIntensity, setVasIntensity] = useState(5);

  const scales = [
    { id: 'nrs', key: 'nrs', color: 'blue' },
    { id: 'vas', key: 'vas', color: 'blue' },
    { id: 'painad', key: 'painad', color: 'blue' },
    { id: 'bpi', key: 'bpi', color: 'blue' },
    { id: 'dn4', key: 'dn4', color: 'blue' },
    { id: 'rass', key: 'rass', color: 'blue' },
    { id: 'bps', key: 'bps', color: 'blue' },
    { id: 'cpot', key: 'cpot', color: 'blue' },
    { id: 'mcgill', key: 'mcgill', color: 'blue' },
  ];

  if (activeScale === 'nrs') {
    const getNrsCategory = (v: number) => {
      if (v === 0) return { text: 'Нет боли', color: 'text-[#6BCB9A]', bg: 'bg-emerald-900/30' };
      if (v <= 3) return { text: 'Лёгкая боль', color: 'text-yellow-400', bg: 'bg-yellow-900/30' };
      if (v <= 6) return { text: 'Умеренная боль', color: 'text-orange-400', bg: 'bg-orange-900/30' };
      return { text: 'Сильная боль', color: 'text-[#F07171]', bg: 'bg-red-900/30' };
    };
    const cat = getNrsCategory(nrsValue);

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('nrs')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">0 — нет боли, 10 — сильнейшая боль</p>
        </div>
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-5xl font-bold">{nrsValue}</span>
            <span className={`text-[15px] font-medium px-4 py-2 rounded-lg ${cat.bg} ${cat.color}`}>{cat.text}</span>
          </div>
          <input
            type="range"
            min="0" max="10" value={nrsValue}
            onChange={(e) => setNrsValue(parseInt(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
          />
          <div className="flex justify-between mt-2 text-[13px] text-[#A9B7CC]">
            <span>0</span><span>5</span><span>10</span>
          </div>
        </div>
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3">Рекомендации по ступени ВОЗ:</h3>
          <div className="space-y-2 text-[15px] text-[#D7E2F0]">
            {nrsValue <= 3 && <p>• 1 ступень: НПВС (парацетамол, ибупрофен) ± адъюванты</p>}
            {nrsValue > 3 && nrsValue <= 6 && <p>• 2 ступень: Слабые опиоиды (трамадол, кодеин) + НПВС ± адъюванты</p>}
            {nrsValue > 6 && <p>• 3 ступень: Сильные опиоиды (морфин, фентанил) + НПВС ± адъюванты</p>}
          </div>
        </div>
      </div>
    );
  }

  if (activeScale === 'vas') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('vas')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Визуальная аналоговая шкала (0-100 мм)</p>
        </div>
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-5">
          <div className="text-center mb-4">
            <span className="text-5xl font-bold">{vasValue}</span>
            <span className="text-[15px] text-[#A9B7CC] ml-2">мм</span>
          </div>
          <input
            type="range" min="0" max="100" value={vasValue}
            onChange={(e) => setVasValue(parseInt(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
          />
          <div className="flex justify-between mt-2 text-[13px] text-[#A9B7CC]">
            <span>0 — нет боли</span><span>100 — невыносимая</span>
          </div>
          <div className="mt-4 p-3 bg-[#0F1828]/50 rounded-lg">
            <p className="text-[15px] text-[#D7E2F0]">
              {vasValue <= 30 ? '✅ Лёгкая боль — 1 ступень ВОЗ' : vasValue <= 60 ? '⚠️ Умеренная боль — 2 ступень ВОЗ' : '🔴 Сильная боль — 3 ступень ВОЗ'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeScale === 'painad') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('painad')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Для пациентов с деменцией (0-10 баллов)</p>
        </div>
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
          {['Дыхание (нормальное/нарушенное)', 'Негативная вокализация (нет/умеренная/выраженная)', 'Выражение лица (спокойное/напряжённое/гримаса)', 'Язык тела (расслабленное/напряжённое/ rigid)', 'Утешаемость (спокоен/отвлекается/неутешим)'].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-[#24324A] last:border-0">
              <span className="text-[15px] text-[#EAF0F8]">{item}</span>
              <div className="flex gap-1">
                {[0, 1, 2].map(v => (
                  <button key={v} className="w-10 h-10 rounded-xl bg-[#1B2740] border border-[#2A3A52] text-[13px] font-semibold text-[#D7E2F0] hover:bg-[#24365A] transition-colors">{v}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // BPI - Brief Pain Inventory
  if (activeScale === 'bpi') {
    const intensityAvg = (bpiScores.worst + bpiScores.least + bpiScores.average + bpiScores.current) / 4;
    const interferenceAvg = (bpiScores.general + bpiScores.mood + bpiScores.walking + bpiScores.work + bpiScores.relations + bpiScores.sleep + bpiScores.enjoyment) / 7;
    
    const getSeverity = () => {
      if (intensityAvg <= 4) return { text: 'Лёгкая боль', color: 'text-[#6BCB9A]', bg: 'bg-emerald-900/30' };
      if (intensityAvg <= 6) return { text: 'Умеренная боль', color: 'text-[#E2A23A]', bg: 'bg-amber-900/30' };
      return { text: 'Сильная боль', color: 'text-[#F07171]', bg: 'bg-red-900/30' };
    };
    
    const getInterference = () => {
      if (interferenceAvg <= 3) return { text: 'Минимальное влияние', color: 'text-[#6BCB9A]' };
      if (interferenceAvg <= 6) return { text: 'Умеренное влияние', color: 'text-[#E2A23A]' };
      return { text: 'Значительное влияние', color: 'text-[#F07171]' };
    };
    
    const severity = getSeverity();
    const interference = getInterference();

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('bpi')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Оценивает интенсивность и влияние боли на жизнь (0-10)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-4">
          <h3 className="font-semibold text-[15px]">Интенсивность боли:</h3>
          {[
            { key: 'worst', label: 'Самая сильная за последние 24 ч' },
            { key: 'least', label: 'Самая слабая за последние 24 ч' },
            { key: 'average', label: 'В среднем за последние 24 ч' },
            { key: 'current', label: 'В настоящий момент' },
          ].map(item => (
            <div key={item.key}>
              <p className="text-[13px] text-[#D7E2F0] mb-2">{item.label}</p>
              <input
                type="range" min="0" max="10"
                value={bpiScores[item.key]}
                onChange={(e) => setBpiScores({ ...bpiScores, [item.key]: parseInt(e.target.value) })}
                className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
              />
              <p className="text-xs text-[#A9B7CC] mt-1">Значение: {bpiScores[item.key]}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-4">
          <h3 className="font-semibold text-[15px]">Влияние на жизнь:</h3>
          {[
            { key: 'general', label: 'Общая активность' },
            { key: 'mood', label: 'Настроение' },
            { key: 'walking', label: 'Способность ходить' },
            { key: 'work', label: 'Работа (включая домашнюю)' },
            { key: 'relations', label: 'Отношения с другими' },
            { key: 'sleep', label: 'Сон' },
            { key: 'enjoyment', label: 'Удовольствие от жизни' },
          ].map(item => (
            <div key={item.key}>
              <p className="text-[13px] text-[#D7E2F0] mb-2">{item.label}</p>
              <input
                type="range" min="0" max="10"
                value={bpiScores[item.key]}
                onChange={(e) => setBpiScores({ ...bpiScores, [item.key]: parseInt(e.target.value) })}
                className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
              />
              <p className="text-xs text-[#A9B7CC] mt-1">Значение: {bpiScores[item.key]}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-[15px]">Результат:</h3>
          <div className={`p-3 rounded-lg ${severity.bg}`}>
            <p className={`text-[15px] font-medium ${severity.color}`}>Интенсивность: {severity.text}</p>
            <p className="text-[13px] text-[#D7E2F0] mt-1">Средний балл: {intensityAvg.toFixed(1)} / 10</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0F1828]/50">
            <p className={`text-[15px] font-medium ${interference.color}`}>Влияние на жизнь: {interference.text}</p>
            <p className="text-[13px] text-[#D7E2F0] mt-1">Средний балл: {interferenceAvg.toFixed(1)} / 10</p>
          </div>
          <div className="text-[13px] text-[#A9B7CC] mt-2">
            <p>Интерпретация:</p>
            <p>• 0-4: Лёгкая боль</p>
            <p>• 5-6: Умеренная боль</p>
            <p>• 7-10: Сильная боль</p>
          </div>
        </div>
      </div>
    );
  }

  // DN4 - Douleur Neuropathique 4
  if (activeScale === 'dn4') {
    const questions = [
      { key: 'burning', label: 'Жжение' },
      { key: 'cold_pain', label: 'Холод и боль' },
      { key: 'electric', label: 'Электрические разряды' },
      { key: 'tingling', label: 'Покалывание' },
      { key: 'pins_needles', label: 'Булавки и иглы' },
      { key: 'numbness', label: 'Онемение' },
      { key: 'itching', label: 'Зуд' },
      { key: 'hypoesthesia_touch', label: 'Снижение чувствительности при прикосновении' },
      { key: 'hypoesthesia_pinprick', label: 'Снижение чувствительности при уколе' },
    ];
    
    const totalScore = Object.values(dn4Scores).filter(v => v).length;
    const isNeuropathic = totalScore >= 4;

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('dn4')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Скрининг нейропатической боли (≥4 баллов = нейропатическая боль)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-[15px]">Отметьте присутствующие симптомы:</h3>
          {questions.map(q => (
            <label key={q.key} className="flex items-center gap-3 p-3 bg-[#0F1828]/50 rounded-lg cursor-pointer hover:bg-[#1A263A] transition-all">
              <input
                type="checkbox"
                checked={dn4Scores[q.key] || false}
                onChange={(e) => setDn4Scores({ ...dn4Scores, [q.key]: e.target.checked })}
                className="w-5 h-5 rounded"
              />
              <span className="text-[15px] text-[#EAF0F8]">{q.label}</span>
            </label>
          ))}
        </div>

        <div className={`rounded-2xl p-4 border ${isNeuropathic ? 'bg-red-900/30 border-red-700/50' : 'bg-emerald-900/20 border-emerald-700/50'}`}>
          <h3 className="font-semibold text-[15px] mb-2">Результат:</h3>
          <p className={`text-lg font-bold ${isNeuropathic ? 'text-[#F2B8BC]' : 'text-[#BCE8D3]'}`}>
            {totalScore} / 9 баллов
          </p>
          <p className={`text-[15px] mt-2 ${isNeuropathic ? 'text-red-200' : 'text-emerald-200'}`}>
            {isNeuropathic ? '⚠️ Нейропатическая боль вероятна' : '✅ Нейропатическая боль маловероятна'}
          </p>
          {isNeuropathic && (
            <div className="mt-3 text-[13px] text-[#D7E2F0]">
              <p className="font-medium mb-1">Рекомендации:</p>
              <p>• Габапентин 300 мг → титровать до 1800 мг/сут</p>
              <p>• Прегабалин 75 мг 2 р/сут → до 600 мг/сут</p>
              <p>• Амитриптилин 10-25 мг/сут на ночь</p>
              <p>• Дулоксетин 30-60 мг/сут</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // RASS - Richmond Agitation-Sedation Scale
  if (activeScale === 'rass') {
    const levels = [
      { score: 4, label: 'Буйный', desc: 'Явная опасность для персонала' },
      { score: 3, label: 'Очень беспокойный', desc: 'Попытки удалить катетеры, агрессивность' },
      { score: 2, label: 'Беспокойный', desc: 'Частые нецеленаправленные движения, борьба с ИВЛ' },
      { score: 1, label: 'Не спокоен', desc: 'Беспокойные, неагрессивные движения' },
      { score: 0, label: 'Бодрствует и спокоен', desc: 'Естественное пробуждение' },
      { score: -1, label: 'Сонлив', desc: 'Открывает глаза >10 сек' },
      { score: -2, label: 'Лёгкая седация', desc: 'Открывает глаза <10 сек' },
      { score: -3, label: 'Умеренная седация', desc: 'Движение на голос, без зрительного контакта' },
      { score: -4, label: 'Глубокая седация', desc: 'Нет реакции на голос, но движение на физический стимул' },
      { score: -5, label: 'Нет реакции', desc: 'Нет реакции на голос или физический стимул' },
    ];
    
    const currentLevel = levels.find(l => l.score === rassScore)!;
    const targetRange = { min: -2, max: 0 }; // Целевой диапазон для большинства пациентов ОРИТ

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('rass')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Шкала возбуждения-седации Ричмонда (от +4 до -5)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <div className="text-center mb-4">
            <p className="text-4xl font-bold">{rassScore > 0 ? '+' : ''}{rassScore}</p>
            <p className="text-[15px] font-medium mt-2">{currentLevel.label}</p>
            <p className="text-[13px] text-[#A9B7CC] mt-1">{currentLevel.desc}</p>
          </div>
          
          <input
            type="range" min="-5" max="4" step="1"
            value={rassScore}
            onChange={(e) => setRassScore(parseInt(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-blue-700 via-emerald-500 to-red-600"
          />
          <div className="flex justify-between mt-2 text-xs text-[#A9B7CC]">
            <span>-5</span><span>0</span><span>+4</span>
          </div>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-[15px]">Уровни седации:</h3>
          <div className="space-y-2">
            {levels.map(level => (
              <div key={level.score} className={`p-2 rounded-lg text-[13px] ${level.score === rassScore ? 'bg-blue-600/30 border border-blue-600' : 'bg-[#0F1828]/50'}`}>
                <span className="font-medium">{level.score > 0 ? '+' : ''}{level.score}</span>
                <span className="ml-2 text-[#D7E2F0]">{level.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-2">Целевой диапазон:</h3>
          <p className="text-[15px] text-[#D7E2F0]">
            Для большинства пациентов ОРИТ: <span className="font-bold text-[#6BCB9A]">{targetRange.min} до {targetRange.max}</span>
          </p>
          <p className="text-[13px] text-[#A9B7CC] mt-2">
            {rassScore >= targetRange.min && rassScore <= targetRange.max 
              ? '✅ В целевом диапазоне' 
              : rassScore > targetRange.max 
              ? '⚠️ Выше целевого — требуется дополнительная седация'
              : '⚠️ Ниже целевого — рассмотреть снижение седации'}
          </p>
        </div>
      </div>
    );
  }

  // BPS - Behavioral Pain Scale
  if (activeScale === 'bps') {
    const totalScore = bpsScores.face + bpsScores.upperLimbs + bpsScores.ventilation;
    
    const getInterpretation = () => {
      if (totalScore <= 5) return { text: 'Нет боли или минимальная боль', color: 'text-[#6BCB9A]', bg: 'bg-emerald-900/30' };
      if (totalScore <= 8) return { text: 'Умеренная боль', color: 'text-[#E2A23A]', bg: 'bg-amber-900/30' };
      return { text: 'Сильная боль', color: 'text-[#F07171]', bg: 'bg-red-900/30' };
    };
    
    const interpretation = getInterpretation();

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('bps')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Для интубированных пациентов в ОРИТ (3-12 баллов)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-4">
          <div>
            <h3 className="font-semibold text-[15px] mb-2">Выражение лица:</h3>
            {[
              { v: 1, t: 'Спокойное или нейтральное' },
              { v: 2, t: 'Частичное напряжение' },
              { v: 3, t: 'Полное напряжение' },
              { v: 4, t: 'Гримаса' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setBpsScores({ ...bpsScores, face: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${bpsScores.face === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-[15px] mb-2">Движения верхних конечностей:</h3>
            {[
              { v: 1, t: 'Нет движения' },
              { v: 2, t: 'Частичное сгибание' },
              { v: 3, t: 'Полное сгибание с отведением пальцев' },
              { v: 4, t: 'Постоянная ретракция' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setBpsScores({ ...bpsScores, upperLimbs: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${bpsScores.upperLimbs === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-[15px] mb-2">Соответствие ИВЛ:</h3>
            {[
              { v: 1, t: 'Соответствует аппарату ИВЛ' },
              { v: 2, t: 'Периодическое несоответствие, кашляет' },
              { v: 3, t: 'Борется с аппаратом ИВЛ' },
              { v: 4, t: 'Невозможно контролировать ИВЛ' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setBpsScores({ ...bpsScores, ventilation: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${bpsScores.ventilation === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl p-4 border ${interpretation.bg}`}>
          <h3 className="font-semibold text-[15px] mb-2">Результат:</h3>
          <p className="text-3xl font-bold">{totalScore} / 12</p>
          <p className={`text-[15px] font-medium mt-2 ${interpretation.color}`}>{interpretation.text}</p>
          <div className="text-[13px] text-[#D7E2F0] mt-3">
            <p>• 3-5: Нет или минимальная боль</p>
            <p>• 6-8: Умеренная боль</p>
            <p>• 9-12: Сильная боль</p>
          </div>
        </div>
      </div>
    );
  }

  // CPOT - Critical-Care Pain Observation Tool
  if (activeScale === 'cpot') {
    const totalScore = cpotScores.face + cpotScores.movements + cpotScores.muscleTension + cpotScores.compliance;
    
    const getInterpretation = () => {
      if (totalScore <= 1) return { text: 'Нет боли', color: 'text-[#6BCB9A]', bg: 'bg-emerald-900/30' };
      if (totalScore <= 3) return { text: 'Умеренная боль', color: 'text-[#E2A23A]', bg: 'bg-amber-900/30' };
      return { text: 'Сильная боль', color: 'text-[#F07171]', bg: 'bg-red-900/30' };
    };
    
    const interpretation = getInterpretation();

    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('cpot')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Инструмент наблюдения за болью в ОРИТ (0-8 баллов)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-4">
          <div>
            <h3 className="font-semibold text-[15px] mb-2">Выражение лица:</h3>
            {[
              { v: 0, t: 'Расслабленное, нейтральное' },
              { v: 1, t: 'Напряжённое' },
              { v: 2, t: 'Гримаса' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setCpotScores({ ...cpotScores, face: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${cpotScores.face === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-[15px] mb-2">Движения:</h3>
            {[
              { v: 0, t: 'Отсутствуют или отсутствуют' },
              { v: 1, t: 'Частичные, медленные' },
              { v: 2, t: 'Частые, энергичные, попытки удалить катетеры' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setCpotScores({ ...cpotScores, movements: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${cpotScores.movements === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-[15px] mb-2">Напряжение мышц:</h3>
            {[
              { v: 0, t: 'Расслабленные' },
              { v: 1, t: 'Умеренно напряжены' },
              { v: 2, t: 'Сильно напряжены, ригидны' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setCpotScores({ ...cpotScores, muscleTension: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${cpotScores.muscleTension === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-[15px] mb-2">Соответствие ИВЛ (или голос):</h3>
            {[
              { v: 0, t: 'Соответствует ИВЛ / нормальный голос или молчит' },
              { v: 1, t: 'Кашляет, но соответствует / вздохи, стоны' },
              { v: 2, t: 'Борется с ИВЛ / крик, плач' },
            ].map(opt => (
              <button
                key={opt.v}
                onClick={() => setCpotScores({ ...cpotScores, compliance: opt.v })}
                className={`w-full text-left p-3 mb-2 rounded-lg text-[13px] transition-all ${cpotScores.compliance === opt.v ? 'bg-blue-600 text-white' : 'bg-[#0F1828]/50 text-[#D7E2F0] hover:bg-[#1A263A]'}`}
              >
                {opt.v} — {opt.t}
              </button>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl p-4 border ${interpretation.bg}`}>
          <h3 className="font-semibold text-[15px] mb-2">Результат:</h3>
          <p className="text-3xl font-bold">{totalScore} / 8</p>
          <p className={`text-[15px] font-medium mt-2 ${interpretation.color}`}>{interpretation.text}</p>
          <div className="text-[13px] text-[#D7E2F0] mt-3">
            <p>• 0-1: Нет боли</p>
            <p>• 2-3: Умеренная боль</p>
            <p>• 4-8: Сильная боль</p>
          </div>
          {totalScore >= 4 && (
            <div className="mt-3 p-3 bg-red-900/30 rounded-lg">
              <p className="text-[13px] text-red-200">⚠️ Требуется немедленная оценка и анальгезия!</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // McGill Pain Questionnaire - Short Form
  if (activeScale === 'mcgill') {
    const categories = [
      {
        name: 'Сенсорные (0-5 баллов каждая)',
        words: [
          { key: 'throbbing', label: 'Пульсирующая' },
          { key: 'shooting', label: 'Стреляющая' },
          { key: 'stabbing', label: 'Колющая' },
          { key: 'sharp', label: 'Острая' },
          { key: 'cramping', label: 'Схваткообразная' },
          { key: 'gnawing', label: 'Грызущая' },
          { key: 'hot_burning', label: 'Жгучая, горячая' },
          { key: 'dull', label: 'Тупая' },
          { key: 'heavy', label: 'Тяжёлая' },
          { key: 'tender', label: 'Болезненная' },
          { key: 'splitting', label: 'Раздирающая' },
        ]
      },
      {
        name: 'Аффективные (0-5 баллов каждая)',
        words: [
          { key: 'tiring', label: 'Утомляющая' },
          { key: 'sickening', label: 'Тошнотворная' },
          { key: 'fearful', label: 'Пугающая' },
          { key: 'punishing', label: 'Мучительная' },
        ]
      }
    ];
    
    // Подсчёт баллов
    let sensoryTotal = 0;
    let affectiveTotal = 0;
    categories[0].words.forEach(w => sensoryTotal += mcgillScores[w.key] || 0);
    categories[1].words.forEach(w => affectiveTotal += mcgillScores[w.key] || 0);
    const priTotal = sensoryTotal + affectiveTotal;
    
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-[#C9DBF8]">{t('mcgill')}</h2>
          <p className="text-[13px] text-[#7CABFF]/70 mt-1">Многомерная оценка качества боли (0-5 для каждого дескриптора)</p>
        </div>
        
        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3">Интенсивность боли (VAS):</h3>
          <input
            type="range" min="0" max="10"
            value={vasIntensity}
            onChange={(e) => setVasIntensity(parseInt(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
          />
          <p className="text-[15px] text-center mt-2 font-bold">{vasIntensity} / 10</p>
        </div>

        {categories.map((cat, catIdx) => (
          <div key={catIdx} className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
            <h3 className="font-semibold text-[15px] mb-3">{cat.name}</h3>
            <div className="space-y-3">
              {cat.words.map(word => (
                <div key={word.key}>
                  <p className="text-[13px] text-[#D7E2F0] mb-2">{word.label}</p>
                  <div className="flex gap-1">
                    {[0, 1, 2, 3, 4, 5].map(v => (
                      <button
                        key={v}
                        onClick={() => setMcgillScores({ ...mcgillScores, [word.key]: v })}
                        className={`flex-1 py-2 rounded text-[13px] font-medium transition-all ${mcgillScores[word.key] === v ? 'bg-[#2A4468] text-[#F3F7FB] border border-[#3E5E8A]' : 'bg-[#18243A] text-[#D7E2F0] border border-[#2A3A52] hover:bg-[#1D2B43]'}`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#7F8DA3] mt-1">0 — нет, 5 — максимально</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-[15px]">Результат:</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#0F1828]/50 rounded-lg">
              <p className="text-[13px] text-[#A9B7CC]">Сенсорный балл</p>
              <p className="text-2xl font-semibold">{sensoryTotal}</p>
              <p className="text-xs text-[#7F8DA3]">из 55</p>
            </div>
            <div className="p-3 bg-[#0F1828]/50 rounded-lg">
              <p className="text-[13px] text-[#A9B7CC]">Аффективный балл</p>
              <p className="text-2xl font-semibold">{affectiveTotal}</p>
              <p className="text-xs text-[#7F8DA3]">из 20</p>
            </div>
          </div>
          <div className="p-3 bg-blue-900/30 rounded-lg">
            <p className="text-[13px] text-[#A9B7CC]">PRI (Pain Rating Index)</p>
            <p className="text-2xl font-semibold">{priTotal}</p>
            <p className="text-xs text-[#7F8DA3]">из 75</p>
          </div>
          <div className="p-3 bg-[#0F1828]/50 rounded-lg">
            <p className="text-[13px] text-[#A9B7CC]">VAS интенсивности</p>
            <p className="text-2xl font-semibold">{vasIntensity} / 10</p>
          </div>
          
          <div className="text-[13px] text-[#D7E2F0] mt-3">
            <p className="font-medium mb-1">Интерпретация:</p>
            <p>• PRI 0-20: Лёгкая боль</p>
            <p>• PRI 21-40: Умеренная боль</p>
            <p>• PRI 41-75: Сильная боль</p>
            <p className="mt-2 text-[#A9B7CC]">Преобладание сенсорного компонента → ноцицептивная боль</p>
            <p className="text-[#A9B7CC]">Преобладание аффективного → хроническая/психогенная боль</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="bg-[#141C2A] border border-[#2B4263] rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold text-[#C9DBF8] flex items-center gap-2">
          <Activity size={22} /> {t('pain')}
        </h2>
        <p className="text-[13px] text-[#7CABFF]/70 mt-1">{t('painDesc')}</p>
      </div>

      {/* Scales */}
      <div className="space-y-2">
        {scales.map(s => (
          <button key={s.id} onClick={() => setActiveScale(s.id)} className="w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:border-blue-600/50 transition-all flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
              <Activity size={20} className="text-[#7CABFF]" />
            </div>
            <span className="font-medium text-[15px]">{t(s.key)}</span>
            <ChevronRight size={18} className="text-[#7F8DA3] ml-auto" />
          </button>
        ))}
      </div>

      {/* WHO Ladder SVG */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2">
          <TrendingUp size={18} className="text-[#7CABFF]" /> Лестница ВОЗ
        </h3>
        <svg viewBox="0 0 300 200" className="w-1/2 mx-auto">
          {/* Steps */}
          <rect x="20" y="150" width="80" height="40" rx="8" fill="#10b981" opacity="0.3" stroke="#10b981" strokeWidth="1" />
          <text x="60" y="175" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold">1 ступень</text>
          <rect x="110" y="100" width="80" height="40" rx="8" fill="#f59e0b" opacity="0.3" stroke="#f59e0b" strokeWidth="1" />
          <text x="150" y="125" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold">2 ступень</text>
          <rect x="200" y="50" width="80" height="40" rx="8" fill="#ef4444" opacity="0.3" stroke="#ef4444" strokeWidth="1" />
          <text x="240" y="75" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">3 ступень</text>
          {/* Labels */}
          <text x="60" y="145" textAnchor="middle" fill="#94a3b8" fontSize="8">НПВС</text>
          <text x="150" y="95" textAnchor="middle" fill="#94a3b8" fontSize="8">Слабые опиоиды</text>
          <text x="240" y="45" textAnchor="middle" fill="#94a3b8" fontSize="8">Сильные опиоиды</text>
          {/* Arrows */}
          <line x1="100" y1="170" x2="110" y2="120" stroke="#475569" strokeWidth="1" strokeDasharray="4" />
          <line x1="190" y1="120" x2="200" y2="70" stroke="#475569" strokeWidth="1" strokeDasharray="4" />
        </svg>
      </div>

      {/* Calculators */}
      <PainCalculators />
    </div>
  );
}

// ==================== PAIN CALCULATORS ====================
function PainCalculators() {
  const { t } = useApp();
  const [activeCalc, setActiveCalc] = useState<string | null>(null);

  const calcList = [
    { id: 'whoStep', key: 'whoStep' },
    { id: 'opioidEquiv', key: 'opioidEquiv' },
    { id: 'constipation', key: 'constipation' },
    { id: 'reassessInterval', key: 'reassessInterval' },
    { id: 'ramsay', key: 'ramsay' },
  ];

  if (activeCalc) {
    return <PainCalcDetail calcId={activeCalc} onBack={() => setActiveCalc(null)} />;
  }

  return (
    <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
      <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2">
        <Calculator size={18} className="text-[#7CABFF]" /> {t('calculators')} (5)
      </h3>
      <div className="space-y-2">
        {calcList.map(calc => (
          <button
            key={calc.id}
            onClick={() => setActiveCalc(calc.id)}
            className="w-full flex items-center gap-3 p-3 bg-[#0F1828]/50 rounded-lg hover:bg-[#1A263A] transition-all text-left"
          >
            <Calculator size={16} className="text-[#7CABFF] flex-shrink-0" />
            <span className="text-[15px] text-[#EAF0F8] flex-1">{t(calc.key)}</span>
            <ChevronRight size={16} className="text-[#7F8DA3]" />
          </button>
        ))}
      </div>
    </div>
  );
}

function PainCalcDetail({ calcId, onBack }: { calcId: string; onBack: () => void }) {
  const { t, addHistory } = useApp();
  const [params, setParams] = useState<Record<string, any>>({});
  const [result, setResult] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | undefined>();
  const [critical, setCritical] = useState(false);

  const calculators: Record<string, { title: string; fields: any[]; formula: (p: any) => { result: string; warning?: string; critical?: boolean }; version: string }> = {
    whoStep: {
      title: t('whoStep'),
      version: 'ВОЗ, 1986 (пересмотр 2020)',
      fields: [
        { key: 'nrs', label: 'Интенсивность боли по NRS', unit: '0-10', type: 'number', min: 0, max: 10 },
        { key: 'type', label: 'Тип боли', unit: '', type: 'select', options: [
          { v: 'nociceptive', t: 'Ноцицептивная (соматическая/висцеральная)' },
          { v: 'neuropathic', t: 'Нейропатическая' },
          { v: 'mixed', t: 'Смешанная' },
        ]},
        { key: 'previous', label: 'Предыдущая анальгезия', unit: '', type: 'select', options: [
          { v: 'none', t: 'Не получал' },
          { v: 'nsaid', t: 'НПВС' },
          { v: 'weak', t: 'Слабые опиоиды' },
          { v: 'strong', t: 'Сильные опиоиды' },
        ]},
      ],
      formula: (p) => {
        let step = 1;
        let drugs = '';
        let adjuvants = '';
        
        if (p.nrs <= 3) {
          step = 1;
          drugs = 'Парацетамол 500-1000 мг 4 р/сут ИЛИ Ибупрофен 400 мг 3 р/сут ИЛИ Диклофенак 50 мг 2-3 р/сут';
          adjuvants = p.type === 'neuropathic' ? 'Габапентин 300 мг/сут → титровать до 1800 мг/сут ИЛИ Прегабалин 75 мг 2 р/сут' : 'По показаниям';
        } else if (p.nrs <= 6) {
          step = 2;
          drugs = 'Трамадол 50-100 мг 3-4 р/сут ИЛИ Кодеин 30-60 мг 4 р/сут + Парацетамол';
          adjuvants = p.type === 'neuropathic' ? 'Габапентин/Прегабалин + Антидепрессанты (Амитриптилин 10-25 мг/сут)' : 'По показаниям';
        } else {
          step = 3;
          drugs = 'Морфин 10-30 мг 4 р/сут per os ИЛИ Фентанил трансдермально 12.5-25 мкг/час ИЛИ Оксикодон 5-10 мг 4 р/сут';
          adjuvants = p.type === 'neuropathic' ? 'Габапентин/Прегабалин + Кетамин 0.5 мг/кг/сут в/в' : 'По показаниям';
        }
        
        if (p.previous === 'nsaid' && p.nrs > 3) step = Math.max(step, 2);
        if (p.previous === 'weak' && p.nrs > 6) step = 3;
        
        return {
          result: `Ступень анальгезии ВОЗ: ${step}\n\nОсновной препарат:\n${drugs}\n\nАдъювантная терапия:\n${adjuvants}\n\nПринцип "по часам" — приём по расписанию, не по требованию!\nПринцип "ступенчатого повышения" — начинать с минимальной эффективной дозы`,
          warning: step === 3 ? 'Сильная боль! Требуется назначение врачом!' : undefined,
          critical: p.nrs >= 8
        };
      }
    },
    opioidEquiv: {
      title: t('opioidEquiv'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'currentOpioid', label: 'Текущий опиоид', unit: '', type: 'select', options: [
          { v: 'morphine_oral', t: 'Морфин per os' },
          { v: 'morphine_iv', t: 'Морфин в/в' },
          { v: 'tramadol', t: 'Трамадол' },
          { v: 'codeine', t: 'Кодеин' },
          { v: 'fentanyl_patch', t: 'Фентанил трансдермальный (мкг/час)' },
          { v: 'oxycodone', t: 'Оксикодон per os' },
          { v: 'hydromorphone', t: 'Гидроморфон per os' },
        ]},
        { key: 'dose', label: 'Суточная доза', unit: 'мг (или мкг/час для фентанила)', type: 'number', min: 1, max: 10000 },
        { key: 'targetOpioid', label: 'Перевести на', unit: '', type: 'select', options: [
          { v: 'morphine_oral', t: 'Морфин per os' },
          { v: 'morphine_iv', t: 'Морфин в/в' },
          { v: 'fentanyl_patch', t: 'Фентанил трансдермальный' },
          { v: 'oxycodone', t: 'Оксикодон per os' },
          { v: 'hydromorphone', t: 'Гидроморфон per os' },
        ]},
      ],
      formula: (p) => {
        // Эквивалентные дозы (суточная) в морфиновом эквиваленте per os
        const equivToMorphineOral: Record<string, number> = {
          morphine_oral: 1,
          morphine_iv: 3, // в/в в 3 раза мощнее
          tramadol: 0.1, // 10 мг трамадола = 1 мг морфина per os
          codeine: 0.15,
          fentanyl_patch: 100, // 1 мкг/час ≈ 100 мг морфина per os в сутки (приблизительно)
          oxycodone: 1.5,
          hydromorphone: 5,
        };
        
        const morphineEquiv = p.dose * equivToMorphineOral[p.currentOpioid];
        const targetDose = morphineEquiv / equivToMorphineOral[p.targetOpioid];
        const reducedDose = targetDose * 0.75; // снижение на 25% при ротации
        
        const targetNames: Record<string, string> = {
          morphine_oral: 'Морфин per os',
          morphine_iv: 'Морфин в/в',
          fentanyl_patch: 'Фентанил трансдермальный',
          oxycodone: 'Оксикодон per os',
          hydromorphone: 'Гидроморфон per os',
        };
        
        const targetUnits: Record<string, string> = {
          morphine_oral: 'мг/сут',
          morphine_iv: 'мг/сут',
          fentanyl_patch: 'мкг/час',
          oxycodone: 'мг/сут',
          hydromorphone: 'мг/сут',
        };
        
        return {
          result: `Морфиновый эквивалент: ${morphineEquiv.toFixed(1)} мг/сут\n\nПолная эквивалентная доза:\n${targetNames[p.targetOpioid]}: ${targetDose.toFixed(1)} ${targetUnits[p.targetOpioid]}\n\nРекомендуемая доза при ротации (снижение 25%):\n${targetNames[p.targetOpioid]}: ${reducedDose.toFixed(1)} ${targetUnits[p.targetOpioid]}\n\n⚠️ При ротации опиоидов снижать дозу на 25-50% из-за неполной перекрёстной толерантности!`,
          warning: morphineEquiv > 300 ? 'Высокая доза! Требуется консультация алголога!' : undefined,
          critical: morphineEquiv > 1000
        };
      }
    },
    constipation: {
      title: t('constipation'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'opioid', label: 'Опиоид', unit: '', type: 'select', options: [
          { v: 'yes', t: 'Да, получает опиоиды' },
          { v: 'no', t: 'Нет' },
        ]},
        { key: 'days', label: 'Дней без стула', unit: '', type: 'number', min: 0, max: 14 },
        { key: 'weight', label: t('patientWeight'), unit: 'кг', type: 'number', min: 30, max: 200 },
        { key: 'renal', label: 'Почечная функция', unit: '', type: 'select', options: [
          { v: 'normal', t: 'Нормальная' },
          { v: 'impaired', t: 'Нарушена (СКФ < 30)' },
        ]},
      ],
      formula: (p) => {
        let plan = '';
        let warningMsg: string | undefined;
        
        if (p.opioid === 'yes') {
          plan = `ПРОФИЛАКТИКА ОПИОИД-ИНДУЦИРОВАННОГО ЗАПОРА:\n\n1-я линия (постоянно):\n• Сенна 2 таб 2 р/сут ИЛИ Бисакодил 5-10 мг/сут\n• Лактулоза 15-30 мл 2 р/сут\n• Достаточный питьевой режим (≥ 1.5 л/сут)\n\n2-я линия (при неэффективности):\n• Макрогол (Форлакс) 10-20 г/сут\n• Натрия пикосульфат 5-10 мг/сут\n\n3-я линия:\n• Метилналтрексон 0.15 мг/кг п/к через день\n• Налоксегол 25 мг/сут per os`;
        } else {
          if (p.days >= 3) {
            plan = `ЛЕЧЕНИЕ ЗАПОРА (${p.days} дней без стула):\n\n• Микролазма Микролакс 1-2 дозы\n• Глицериновые свечи\n• Бисакодил 10 мг per os на ночь\n• При отсутствии эффекта через 12 ч — очистительная клизма`;
          } else {
            plan = `ПРОФИЛАКТИКА:\n• Клетчатка 25-30 г/сут\n• Жидкость ≥ 1.5 л/сут\n• Физическая активность\n• При необходимости: Лактулоза 15 мл 1-2 р/сут`;
          }
        }
        
        if (p.renal === 'impaired') {
          warningMsg = '⚠️ При почечной недостаточности: избегать магнийсодержащих слабительных!';
        }
        
        if (p.days >= 7) {
          warningMsg = '⛔ КРИТИЧНО! Риск калового завала! Необходим осмотр врача!';
        }
        
        return {
          result: plan,
          warning: warningMsg,
          critical: p.days >= 7
        };
      }
    },
    reassessInterval: {
      title: t('reassessInterval'),
      version: 'Приказ МЗ РК №496, 2018',
      fields: [
        { key: 'nrs', label: 'Интенсивность боли по NRS', unit: '0-10', type: 'number', min: 0, max: 10 },
        { key: 'route', label: 'Путь введения', unit: '', type: 'select', options: [
          { v: 'iv', t: 'Внутривенный' },
          { v: 'im', t: 'Внутримышечный' },
          { v: 'oral', t: 'Пероральный' },
          { v: 'transdermal', t: 'Трансдермальный (пластырь)' },
        ]},
        { key: 'newDrug', label: 'Назначение', unit: '', type: 'select', options: [
          { v: 'new', t: 'Новый препарат' },
          { v: 'dose_change', t: 'Изменение дозы' },
          { v: 'stable', t: 'Стабильная терапия' },
        ]},
      ],
      formula: (p) => {
        let interval = '';
        let peakTime = '';
        
        if (p.route === 'iv') {
          peakTime = 'Пик действия: 5-10 мин';
          interval = 'Первая оценка: через 15-30 мин\nПовторные оценки: каждые 4 часа до стабилизации';
        } else if (p.route === 'im') {
          peakTime = 'Пик действия: 30-60 мин';
          interval = 'Первая оценка: через 30-60 мин\nПовторные оценки: каждые 4 часа';
        } else if (p.route === 'oral') {
          peakTime = 'Пик действия: 60-120 мин';
          interval = 'Первая оценка: через 60 мин (при новой дозе)\nПовторные оценки: каждые 4-8 часов';
        } else {
          peakTime = 'Пик действия: 12-24 часа (стабильная концентрация через 48-72 ч)';
          interval = 'Оценка: через 24 часа после наклеивания\nДалее: каждые 72 часа при смене пластыря';
        }
        
        if (p.newDrug === 'new' || p.newDrug === 'dose_change') {
          interval += '\n\n🔔 Усиленный мониторинг первые 24-48 часов!';
        }
        
        let frequency = '';
        if (p.nrs >= 7) {
          frequency = '⛔ Сильная боль: оценка каждые 15-30 мин до достижения эффекта';
        } else if (p.nrs >= 4) {
          frequency = '⚠️ Умеренная боль: оценка каждые 1-2 часа';
        } else {
          frequency = '✅ Лёгкая боль: оценка каждые 4-8 часов';
        }
        
        return {
          result: `${peakTime}\n\n${interval}\n\nРекомендуемая частота:\n${frequency}\n\nДокументировать:\n• Время оценки\n• NRS/VAS до и после\n• Побочные эффекты\n• Принятые меры`,
          warning: p.nrs >= 7 ? 'Сильная боль! Требуется немедленная оценка!' : undefined,
          critical: p.nrs >= 9
        };
      }
    },
    ramsay: {
      title: t('ramsay'),
      version: 'Ramsay Sedation Scale, 1974',
      fields: [
        { key: 'level', label: 'Уровень седации', unit: '', type: 'select', options: [
          { v: '1', t: '1 — Беспокойный, тревожный' },
          { v: '2', t: '2 — Kooperативный, ориентированный, спокойный' },
          { v: '3', t: '3 — Только реакция на голос' },
          { v: '4', t: '4 — Сон, быстрая реакция на стимул' },
          { v: '5', t: '5 — Сон, замедленная реакция' },
          { v: '6', t: '6 — Нет реакции на стимул' },
        ]},
        { key: 'target', label: 'Целевой уровень', unit: '', type: 'select', options: [
          { v: '2', t: '2 — Спокойный, кооперативный' },
          { v: '3', t: '3 — Только реакция на голос' },
          { v: '4', t: '4 — Сон, быстрая реакция' },
        ]},
      ],
      formula: (p) => {
        const level = parseInt(p.level);
        const target = parseInt(p.target);
        const diff = level - target;
        
        let recommendation = '';
        let status = '';
        
        if (level === 1) {
          recommendation = 'Дополнительная седация:\n• Мидазолам 1-2 мг в/в титрованно\n• Пропофол 0.5-1 мг/кг болюс\n• Дексмедетомидин 0.5 мкг/кг/час';
          status = '⚠️ НЕДОСТАТОЧНАЯ седация';
        } else if (level === 2) {
          recommendation = 'Оптимальный уровень седации.\nПродолжать текущую терапию.';
          status = '✅ ОПТИМАЛЬНАЯ седация';
        } else if (level === 3) {
          recommendation = 'Умеренная седация.\nПри необходимости — титровать.';
          status = '✅ Умеренная седация';
        } else if (level === 4) {
          recommendation = 'Глубокая седация.\nКонтроль витальных функций!\nРассмотреть снижение дозы.';
          status = '⚠️ Глубокая седация';
        } else if (level === 5) {
          recommendation = '⛔ ЧРЕЗМЕРНАЯ седация!\nСнизить/отменить седативные!\nКонтроль дыхания, АД!';
          status = '⛔ ЧРЕЗМЕРНАЯ седация';
        } else {
          recommendation = '⛔ КРИТИЧНО! Отсутствие реакции!\nНЕМЕДЛЕННО отменить седативные!\nОценка ABC! Возможно — реанимация!';
          status = '⛔ КРИТИЧНО!';
        }
        
        let comparison = '';
        if (diff < 0) comparison = `⬆️ Текущий уровень НИЖЕ целевого на ${Math.abs(diff)} — требуется ДОПОЛНИТЕЛЬНАЯ седация`;
        else if (diff > 0) comparison = `⬇️ Текущий уровень ВЫШЕ целевого на ${diff} — требуется СНИЖЕНИЕ седации`;
        else comparison = '✅ Текущий уровень соответствует целевому';
        
        return {
          result: `Статус: ${status}\n\n${recommendation}\n\nСравнение с целевым:\n${comparison}\n\nМониторинг:\n• Оценка каждые 2-4 часа\n• Шкала RASS при ИВЛ\n• Контроль витальных функций\n• Оценка боли (при возможности)`,
          warning: level >= 5 ? 'Чрезмерная седация! Риск угнетения дыхания!' : undefined,
          critical: level >= 6
        };
      }
    }
  };

  const calc = calculators[calcId];
  if (!calc) return null;

  const handleCalculate = () => {
    const res = calc.formula(params);
    setResult(res.result);
    setWarning(res.warning);
    setCritical(res.critical || false);
    addHistory({
      id: Date.now().toString(),
      type: calcId,
      params,
      result: res.result,
      timestamp: Date.now()
    });
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <button onClick={onBack} className="flex items-center gap-2 text-[15px] text-[#A9B7CC] hover:text-[#EAF0F8]">
        <ChevronLeft size={18} /> {t('back')}
      </button>

      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold">{calc.title}</h2>
        <p className="text-[13px] text-[#A9B7CC] mt-1">{t('version')}: {calc.version}</p>
      </div>

      {/* Input Fields */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
        <h3 className="font-semibold text-[15px] flex items-center gap-2">
          <Calculator size={18} className="text-[#7CABFF]" /> {t('inputParams')}
        </h3>
        {calc.fields.map((field: any) => (
          <div key={field.key}>
            <label className="text-[13px] text-[#A9B7CC] mb-1 block">{field.label} {field.unit && `(${field.unit})`}</label>
            {field.type === 'select' ? (
              <select
                value={params[field.key] || ''}
                onChange={(e) => setParams({ ...params, [field.key]: e.target.value })}
                className="w-full bg-[#0F1828] border border-[#31445F] rounded-lg px-3 py-3 text-[15px] text-[#EAF0F8] focus:border-blue-500 focus:outline-none"
              >
                <option value="">{t('selectOption')}</option>
                {field.options.map((opt: any) => (
                  <option key={opt.v} value={opt.v}>{opt.t}</option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                value={params[field.key] || ''}
                onChange={(e) => setParams({ ...params, [field.key]: parseFloat(e.target.value) || 0 })}
                min={field.min}
                max={field.max}
                className="w-full bg-[#0F1828] border border-[#31445F] rounded-lg px-3 py-3 text-[15px] text-[#EAF0F8] focus:border-blue-500 focus:outline-none"
                placeholder={t('enterValue')}
              />
            )}
          </div>
        ))}
        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 text-[15px] rounded-2xl transition-all active:scale-95"
        >
          {t('calculate')}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className={`rounded-2xl p-4 border ${critical ? 'bg-[#2A171B] border-[#7A3038]' : warning ? 'bg-amber-900/20 border-amber-700/50' : 'bg-emerald-900/20 border-emerald-700/50'}`}>
          <h3 className={`font-semibold text-[15px] mb-2 flex items-center gap-2 ${critical ? 'text-[#F2B8BC]' : warning ? 'text-[#F0D7A8]' : 'text-[#BCE8D3]'}`}>
            {critical ? <XCircle size={18} /> : warning ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            {t('result')}
          </h3>
          <pre className="text-[15px] text-[#EAF0F8] whitespace-pre-wrap font-[Inter]">{result}</pre>
          {critical && <p className="text-[13px] text-[#F07171] mt-2 font-bold">{t('critical')}!</p>}
          {warning && !critical && <p className="text-[13px] text-[#E2A23A] mt-2">{warning}</p>}
        </div>
      )}
    </div>
  );
}

// ==================== FALLS MODULE ====================
function FallsModule() {
  const { t } = useApp();
  const [activeScale, setActiveScale] = useState<string | null>(null);
  
  // Morse states
  const [morseScores, setMorseScores] = useState<Record<string, number>>({
    history: 0, diagnosis: 0, aid: 0, therapy: 0, gait: 0, mental: 0
  });
  
  // Hendrich II states
  const [hendrichScores, setHendrichScores] = useState<Record<string, number>>({
    confusion: 0, impulsive: 0, depression: 0, elimination: 0,
    dizziness: 0, gender: 0, medications: 0
  });
  
  // STRATIFY states
  const [stratifyScores, setStratifyScores] = useState<Record<string, boolean>>({
    fall: false, agitated: false, visual: false, toilet: false, transfer: false
  });
  
  // Environmental states
  const [envScores, setEnvScores] = useState<Record<string, boolean>>({});

  const scales = [
    { id: 'morse', key: 'morse', desc: 'Шкала Морсе (0-125 баллов)' },
    { id: 'hendrich', key: 'hendrich', desc: 'Модель Хендриксона II (0-23 балла)' },
    { id: 'stratify', key: 'stratify', desc: 'STRATIFY (0-5 баллов)' },
    { id: 'environmental', key: 'environmental', desc: 'Оценка окружающей среды' },
  ];

  // Morse calculation
  const morseItems = [
    { key: 'history', label: 'Анамнез падений', options: [{ v: 0, t: 'Нет' }, { v: 25, t: 'Да' }] },
    { key: 'diagnosis', label: 'Второй диагноз', options: [{ v: 0, t: 'Нет' }, { v: 15, t: 'Да' }] },
    { key: 'aid', label: 'Средства передвижения', options: [{ v: 0, t: 'Нет/мебель/помощь' }, { v: 15, t: 'Трость/ходунки' }, { v: 30, t: 'Иммобилизован' }] },
    { key: 'therapy', label: 'Внутривенная терапия', options: [{ v: 0, t: 'Нет' }, { v: 20, t: 'Да' }] },
    { key: 'gait', label: 'Походка', options: [{ v: 0, t: 'Нормальная/своя кровать' }, { v: 10, t: 'Слабость' }, { v: 20, t: 'Нарушена' }] },
    { key: 'mental', label: 'Психический статус', options: [{ v: 0, t: 'Ориентирован' }, { v: 15, t: 'Дезориентирован' }] },
  ];
  
  const morseTotal = Object.values(morseScores).reduce((a, b) => a + b, 0);
  const morseRisk = morseTotal < 25 ? 'low' : morseTotal < 45 ? 'med' : 'high';

  // Hendrich II calculation
  const hendrichItems = [
    { key: 'confusion', label: 'Дезориентация/импульсивность', options: [{ v: 0, t: 'Нет' }, { v: 4, t: 'Да' }] },
    { key: 'impulsive', label: 'Импульсивное поведение', options: [{ v: 0, t: 'Нет' }, { v: 4, t: 'Да' }] },
    { key: 'depression', label: 'Депрессия', options: [{ v: 0, t: 'Нет' }, { v: 3, t: 'Да' }] },
    { key: 'elimination', label: 'Нарушение выведения (частые позывы)', options: [{ v: 0, t: 'Нет' }, { v: 2, t: 'Да' }] },
    { key: 'dizziness', label: 'Головокружение', options: [{ v: 0, t: 'Нет' }, { v: 2, t: 'Да' }] },
    { key: 'gender', label: 'Пол', options: [{ v: 0, t: 'Женский' }, { v: 1, t: 'Мужской' }] },
    { key: 'medications', label: 'Приём препаратов (антиконвульсанты, бензодиазепины, наркотики)', options: [{ v: 0, t: 'Нет' }, { v: 1, t: 'Да' }] },
  ];
  
  const hendrichTotal = Object.values(hendrichScores).reduce((a, b) => a + b, 0);
  const hendrichRisk = hendrichTotal < 6 ? 'low' : hendrichTotal < 12 ? 'med' : 'high';

  // STRATIFY calculation
  const stratifyItems = [
    { key: 'fall', label: 'Падения в анамнезе' },
    { key: 'agitated', label: 'Беспокойство/агитация' },
    { key: 'visual', label: 'Нарушение зрения, влияющее на ADL' },
    { key: 'toilet', label: 'Частые позывы к мочеиспусканию' },
    { key: 'transfer', label: 'Нуждается в помощи при перемещении' },
  ];
  
  const stratifyTotal = Object.values(stratifyScores).filter(v => v).length;
  const stratifyRisk = stratifyTotal === 0 ? 'low' : stratifyTotal <= 2 ? 'med' : 'high';

  // Environmental assessment
  const envItems = [
    { key: 'lighting', label: 'Адекватное освещение' },
    { key: 'floor', label: 'Сухой пол без ковров' },
    { key: 'bed', label: 'Кровать в низком положении' },
    { key: 'rails', label: 'Боковые бортики подняты' },
    { key: 'callbell', label: 'Вызов доступен пациенту' },
    { key: 'personal', label: 'Личные вещи в пределах досягаемости' },
    { key: 'footwear', label: 'Противоскользящая обувь' },
    { key: 'signage', label: 'Знак "Риск падения" на двери' },
    { key: 'bracellet', label: 'Браслет "Риск падения"' },
    { key: 'nonskid', label: 'Противоскользящие коврики в ванной' },
  ];
  
  const envChecked = Object.values(envScores).filter(v => v).length;
  const envScore = (envChecked / envItems.length) * 100;

  const riskColors = { low: 'text-[#6BCB9A] bg-emerald-900/30 border-emerald-700/50', med: 'text-[#E2A23A] bg-amber-900/30 border-amber-700/50', high: 'text-[#F07171] bg-red-900/30 border-red-700/50' };
  const riskLabels = { low: t('lowRisk'), med: t('medRisk'), high: t('highRisk') };

  // Scale selection screen
  if (!activeScale) {
    return (
      <div className="px-4 py-4 space-y-4">
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-orange-300 flex items-center gap-2">
            <ShieldAlert size={22} /> {t('falls')}
          </h2>
          <p className="text-[13px] text-orange-400/70 mt-1">{t('fallsDesc')}</p>
        </div>

        <div className="space-y-2">
          {scales.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveScale(s.id)}
              className="w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:border-orange-600/50 transition-all flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center">
                <Scale size={20} className="text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[15px]">{t(s.key)}</p>
                <p className="text-[13px] text-[#A9B7CC] mt-0.5">{s.desc}</p>
              </div>
              <ChevronRight size={18} className="text-[#7F8DA3]" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Morse Scale
  if (activeScale === 'morse') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-orange-300">{t('morse')}</h2>
          <p className="text-[13px] text-orange-400/70 mt-1">Шкала Морсе (0-125 баллов)</p>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <div className="space-y-3">
            {morseItems.map(item => (
              <div key={item.key} className="border-b border-[#24324A] pb-3 last:border-0">
                <p className="text-[15px] font-medium mb-2">{item.label}</p>
                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => setMorseScores({ ...morseScores, [item.key]: opt.v })}
                      className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${morseScores[item.key] === opt.v ? 'bg-[#5A3A18] text-[#F7E3C2] border border-[#7A5430]' : 'bg-[#18243A] text-[#D7E2F0] border border-[#2A3A52] hover:bg-[#1D2B43]'}`}
                    >
                      {opt.t} ({opt.v})
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-4 p-4 rounded-2xl border ${riskColors[morseRisk]}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{morseTotal} баллов</p>
                <p className="text-[15px] font-medium mt-1">{riskLabels[morseRisk]}</p>
              </div>
              <div className="text-right text-[13px] opacity-70">
                <p>0-24: низкий</p>
                <p>25-44: средний</p>
                <p>≥45: высокий</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3">План профилактики:</h3>
          <div className="space-y-2 text-[15px] text-[#D7E2F0]">
            <p>✅ Оценка при поступлении и каждые 24 ч</p>
            <p>✅ Браслет "Риск падения"</p>
            {morseTotal >= 25 && <p>✅ Боковые бортики кровати</p>}
            {morseTotal >= 25 && <p>✅ Сигнализация движения</p>}
            {morseTotal >= 45 && <p>✅ Сопровождение при передвижении</p>}
            {morseTotal >= 45 && <p>✅ Противоскользящая обувь</p>}
            {morseTotal >= 45 && <p>✅ Адекватное освещение</p>}
            <p>✅ Обучение пациента и родственников</p>
          </div>
        </div>
      </div>
    );
  }

  // Hendrich II Scale
  if (activeScale === 'hendrich') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-orange-300">{t('hendrich')}</h2>
          <p className="text-[13px] text-orange-400/70 mt-1">Модель Хендриксона II (0-23 балла)</p>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <div className="space-y-3">
            {hendrichItems.map(item => (
              <div key={item.key} className="border-b border-[#24324A] pb-3 last:border-0">
                <p className="text-[15px] font-medium mb-2">{item.label}</p>
                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => setHendrichScores({ ...hendrichScores, [item.key]: opt.v })}
                      className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${hendrichScores[item.key] === opt.v ? 'bg-[#5A3A18] text-[#F7E3C2] border border-[#7A5430]' : 'bg-[#18243A] text-[#D7E2F0] border border-[#2A3A52] hover:bg-[#1D2B43]'}`}
                    >
                      {opt.t} ({opt.v})
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-4 p-4 rounded-2xl border ${riskColors[hendrichRisk]}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{hendrichTotal} баллов</p>
                <p className="text-[15px] font-medium mt-1">{riskLabels[hendrichRisk]}</p>
              </div>
              <div className="text-right text-[13px] opacity-70">
                <p>0-5: низкий</p>
                <p>6-11: средний</p>
                <p>≥12: высокий</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3">План профилактики:</h3>
          <div className="space-y-2 text-[15px] text-[#D7E2F0]">
            <p>✅ Оценка при поступлении и каждые 24 ч</p>
            <p>✅ Браслет "Риск падения"</p>
            {hendrichTotal >= 6 && <p>✅ Боковые бортики кровати</p>}
            {hendrichTotal >= 6 && <p>✅ Сигнализация движения</p>}
            {hendrichTotal >= 12 && <p>✅ Сопровождение при передвижении</p>}
            {hendrichTotal >= 12 && <p>✅ Противоскользящая обувь</p>}
            {hendrichTotal >= 12 && <p>✅ Адекватное освещение</p>}
            {hendrichScores.confusion > 0 && <p>✅ Постоянное наблюдение</p>}
            <p>✅ Обучение пациента и родственников</p>
          </div>
        </div>
      </div>
    );
  }

  // STRATIFY Scale
  if (activeScale === 'stratify') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-orange-300">{t('stratify')}</h2>
          <p className="text-[13px] text-orange-400/70 mt-1">STRATIFY (0-5 баллов)</p>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <div className="space-y-3">
            {stratifyItems.map(item => (
              <label key={item.key} className="flex items-center gap-3 p-3 bg-[#0F1828]/50 rounded-lg cursor-pointer hover:bg-[#1A263A] transition-all">
                <input
                  type="checkbox"
                  checked={stratifyScores[item.key] || false}
                  onChange={(e) => setStratifyScores({ ...stratifyScores, [item.key]: e.target.checked })}
                  className="w-5 h-5 rounded"
                />
                <span className="text-[15px] text-[#EAF0F8]">{item.label}</span>
              </label>
            ))}
          </div>

          <div className={`mt-4 p-4 rounded-2xl border ${riskColors[stratifyRisk]}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{stratifyTotal} баллов</p>
                <p className="text-[15px] font-medium mt-1">{riskLabels[stratifyRisk]}</p>
              </div>
              <div className="text-right text-[13px] opacity-70">
                <p>0: низкий</p>
                <p>1-2: средний</p>
                <p>≥3: высокий</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <h3 className="font-semibold text-[15px] mb-3">План профилактики:</h3>
          <div className="space-y-2 text-[15px] text-[#D7E2F0]">
            <p>✅ Оценка при поступлении и каждые 24 ч</p>
            <p>✅ Браслет "Риск падения"</p>
            {stratifyTotal >= 1 && <p>✅ Боковые бортики кровати</p>}
            {stratifyTotal >= 1 && <p>✅ Сигнализация движения</p>}
            {stratifyTotal >= 3 && <p>✅ Сопровождение при передвижении</p>}
            {stratifyTotal >= 3 && <p>✅ Противоскользящая обувь</p>}
            {stratifyTotal >= 3 && <p>✅ Адекватное освещение</p>}
            {stratifyScores.visual && <p>✅ Коррекция зрения (очки)</p>}
            {stratifyScores.toilet && <p>✅ План мочеиспускания</p>}
            <p>✅ Обучение пациента и родственников</p>
          </div>
        </div>
      </div>
    );
  }

  // Environmental Assessment
  if (activeScale === 'environmental') {
    return (
      <div className="px-4 py-4 space-y-4">
        <button onClick={() => setActiveScale(null)} className="flex items-center gap-2 text-[15px] text-[#A9B7CC]">
          <ChevronLeft size={18} /> {t('back')}
        </button>
        
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-4">
          <h2 className="text-[20px] font-semibold text-orange-300">{t('environmental')}</h2>
          <p className="text-[13px] text-orange-400/70 mt-1">Оценка безопасности окружающей среды</p>
        </div>

        <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
          <p className="text-[13px] text-[#A9B7CC] mb-3">Отметьте присутствующие меры безопасности:</p>
          <div className="space-y-3">
            {envItems.map(item => (
              <label key={item.key} className="flex items-center gap-3 p-3 bg-[#0F1828]/50 rounded-lg cursor-pointer hover:bg-[#1A263A] transition-all">
                <input
                  type="checkbox"
                  checked={envScores[item.key] || false}
                  onChange={(e) => setEnvScores({ ...envScores, [item.key]: e.target.checked })}
                  className="w-5 h-5 rounded"
                />
                <span className="text-[15px] text-[#EAF0F8]">{item.label}</span>
              </label>
            ))}
          </div>

          <div className={`mt-4 p-4 rounded-2xl border ${envScore >= 80 ? 'border-emerald-700/50 bg-emerald-900/30' : envScore >= 50 ? 'border-amber-700/50 bg-amber-900/30' : 'border-red-700/50 bg-red-900/30'}`}>
            <p className="text-3xl font-bold">{envScore.toFixed(0)}%</p>
            <p className="text-[15px] font-medium mt-1">
              {envScore >= 80 ? '✅ Окружающая среда безопасна' : envScore >= 50 ? '⚠️ Требуется улучшение' : '⛔ Небезопасная среда!'}
            </p>
            <p className="text-[13px] text-[#D7E2F0] mt-2">
              {envChecked} из {envItems.length} мер безопасности реализовано
            </p>
          </div>
        </div>

        {envScore < 80 && (
          <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
            <h3 className="font-semibold text-[15px] mb-3">Рекомендации:</h3>
            <div className="space-y-2 text-[15px] text-[#D7E2F0]">
              {envItems.filter(item => !envScores[item.key]).map(item => (
                <p key={item.key}>⚠️ {item.label}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}

// ==================== WASTE MODULE ====================
function WasteModule() {
  const { t } = useApp();
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const classes = [
    { id: 'A', key: 'classA', color: 'bg-[#E7EBF0] text-[#1A2433]', desc: 'Неопасные отходы (пищевые, канцелярские)', icon: '🟢' },
    { id: 'B', key: 'classB', color: 'bg-yellow-500 text-yellow-900', desc: 'Эпидемиологически опасные (контакт с биожидкостями)', icon: '🟡' },
    { id: 'V', key: 'classV', color: 'bg-[#2A1820] text-[#F3D7D7] border border-[#4A2830]', desc: 'Чрезвычайно опасные (контакт с инфекционными больными)', icon: '🔴' },
    { id: 'G', key: 'classG', color: 'bg-[#E7EBF0] text-[#1A2433]', desc: 'Токсикологические (лекарства, дезсредства)', icon: '⚪' },
    { id: 'D', key: 'classD', color: 'bg-purple-600 text-white', desc: 'Радиоактивные (содержащие радиоизотопы)', icon: '☢️' },
  ];

  const classDetails: Record<string, { storage: string; disposal: string; container: string; rules: string[] }> = {
    A: { storage: 'Не регламентирован', disposal: 'Вывоз на полигон ТБО', container: 'Чёрные/белые мешки', rules: ['Не требуют дезинфекции', 'Удаление как бытовой мусор', 'Маркировка "Класс А"'] },
    B: { storage: 'До 72 часов при t +4°C, до 24 ч при t +18°C', disposal: 'Обеззараживание + захоронение/сжигание', container: 'Жёлтые мешки/контейнеры', rules: ['Вся потенциально заражённая биоматериалом', 'Дезинфекция 0.1-1% хлорактивными', 'Автоклавирование перед утилизацией'] },
    V: { storage: 'До 24 часов при t +4°C', disposal: 'Сжигание/дезинфекция + захоронение', container: 'Красные мешки/контейнеры', rules: ['Материал от пациентов с ООИ', 'Дезинфекция 1-6% хлорактивными', 'Двойная упаковка', 'Транспортировка спец. транспортом'] },
    G: { storage: 'До 30 суток (в зависимости от класса опасности)', disposal: 'Специализированные организации', container: 'Чёрные/специальные контейнеры', rules: ['Просроченные лекарства', 'Дезинфицирующие средства', 'Ртутьсодержащие приборы', 'Передача лицензированным организациям'] },
    D: { storage: 'Согласно СанПиН по радиоактивным веществам', disposal: 'Специализированные организации (РосРАО аналог)', container: 'Специальные экранированные контейнеры', rules: ['Только для учреждений с радиоизотопной диагностикой', 'Строгий учёт', 'Дозиметрический контроль'] },
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="bg-green-900/20 border border-green-700/50 rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold text-green-300 flex items-center gap-2">
          <Beaker size={22} /> {t('waste')}
        </h2>
        <p className="text-[13px] text-green-400/70 mt-1">{t('wasteDesc')}</p>
        <p className="text-[13px] text-[#A9B7CC] mt-1">Приказ МЗ РК №348 (2019)</p>
      </div>

      {/* Classes */}
      <div className="space-y-2">
        {classes.map(cls => (
          <button
            key={cls.id}
            onClick={() => setSelectedClass(selectedClass === cls.id ? null : cls.id)}
            className={`w-full bg-[#131D31] border border-[#24324A] rounded-2xl p-4 text-left hover:border-green-600/50 transition-all ${selectedClass === cls.id ? 'border-green-600' : ''}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{cls.icon}</span>
              <div className="flex-1">
                <h4 className="font-medium text-[15px]">{t(cls.key)}</h4>
                <p className="text-[13px] text-[#A9B7CC] mt-0.5">{cls.desc}</p>
              </div>
              <ChevronRight size={18} className={`text-[#7F8DA3] transition-transform ${selectedClass === cls.id ? 'rotate-90' : ''}`} />
            </div>
            {selectedClass === cls.id && classDetails[cls.id] && (
              <div className="mt-3 pt-3 border-t border-[#24324A] space-y-2">
                <p className="text-[13px]"><span className="text-[#A9B7CC]">Хранение:</span> <span className="text-[#EAF0F8]">{classDetails[cls.id].storage}</span></p>
                <p className="text-[13px]"><span className="text-[#A9B7CC]">Утилизация:</span> <span className="text-[#EAF0F8]">{classDetails[cls.id].disposal}</span></p>
                <p className="text-[13px]"><span className="text-[#A9B7CC]">Тара:</span> <span className="text-[#EAF0F8]">{classDetails[cls.id].container}</span></p>
                <div className="mt-2 space-y-1">
                  {classDetails[cls.id].rules.map((rule, i) => (
                    <p key={i} className="text-[13px] text-[#D7E2F0] flex items-start gap-1">
                      <span className="text-green-400">•</span> {rule}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Calculators */}
      <WasteCalculators />
    </div>
  );
}

// ==================== WASTE CALCULATORS ====================
function WasteCalculators() {
  const { t, addHistory } = useApp();
  const [activeCalc, setActiveCalc] = useState<string | null>(null);

  const calcList = [
    { id: 'wasteClass', key: 'wasteClass' },
    { id: 'fillPercent', key: 'fillPercent' },
    { id: 'estWeight', key: 'estWeight' },
    { id: 'storageTerm', key: 'storageTerm' },
    { id: 'dezConcentration', key: 'dezConcentration' },
  ];

  if (activeCalc) {
    return <WasteCalcDetail calcId={activeCalc} onBack={() => setActiveCalc(null)} />;
  }

  return (
    <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
      <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2">
        <Calculator size={18} className="text-green-400" /> {t('calculators')} (5)
      </h3>
      <div className="space-y-2">
        {calcList.map(calc => (
          <button
            key={calc.id}
            onClick={() => setActiveCalc(calc.id)}
            className="w-full flex items-center gap-3 p-3 bg-[#0F1828]/50 rounded-lg hover:bg-[#1A263A] transition-all text-left"
          >
            <Calculator size={16} className="text-green-400 flex-shrink-0" />
            <span className="text-[15px] text-[#EAF0F8] flex-1">{t(calc.key)}</span>
            <ChevronRight size={16} className="text-[#7F8DA3]" />
          </button>
        ))}
      </div>
    </div>
  );
}

function WasteCalcDetail({ calcId, onBack }: { calcId: string; onBack: () => void }) {
  const { t, addHistory } = useApp();
  const [params, setParams] = useState<Record<string, any>>({});
  const [result, setResult] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | undefined>();
  const [critical, setCritical] = useState(false);

  const calculators: Record<string, { title: string; fields: any[]; formula: (p: any) => { result: string; warning?: string; critical?: boolean }; version: string }> = {
    wasteClass: {
      title: t('wasteClass'),
      version: 'Приказ МЗ РК №348 (2019)',
      fields: [
        { key: 'type', label: 'Тип отхода', unit: '', type: 'select', options: [
          { v: 'food', t: 'Пищевые остатки из неинфекционных отделений' },
          { v: 'paper', t: 'Бумага, канцелярские принадлежности' },
          { v: 'blood', t: 'Материалы, загрязнённые кровью/биожидкостями' },
          { v: 'sharp', t: 'Иглы, скальпели, стекло (острые предметы)' },
          { v: 'infection', t: 'Отходы от инфекционных больных (ООИ)' },
          { v: 'micro', t: 'Отходы микробиологических лабораторий' },
          { v: 'drug', t: 'Просроченные/неиспользованные лекарства' },
          { v: 'disinfect', t: 'Дезинфицирующие средства' },
          { v: 'mercury', t: 'Ртутьсодержащие приборы' },
          { v: 'radio', t: 'Радиоактивные материалы' },
        ]},
      ],
      formula: (p) => {
        const map: Record<string, { cls: string; bag: string; rules: string }> = {
          food: { cls: 'А', bag: 'Чёрный/белый мешок', rules: 'Удаление как ТБО, дезинфекция не требуется' },
          paper: { cls: 'А', bag: 'Чёрный/белый мешок', rules: 'Удаление как ТБО, дезинфекция не требуется' },
          blood: { cls: 'Б', bag: 'Жёлтый мешок/контейнер', rules: 'Дезинфекция 0.1-1% хлорактивными, автоклавирование' },
          sharp: { cls: 'Б', bag: 'Жёлтый непрокалываемый контейнер', rules: 'Не извлекать иглы! Сбрасывать в контейнер сразу после использования' },
          infection: { cls: 'В', bag: 'Красный мешок/контейнер', rules: 'Дезинфекция 1-6% хлорактивными, двойная упаковка, сжигание' },
          micro: { cls: 'В', bag: 'Красный мешок/контейнер', rules: 'Дезинфекция 1-6% хлорактивными, автоклавирование' },
          drug: { cls: 'Г', bag: 'Чёрный/специальный контейнер', rules: 'Передача лицензированной организации' },
          disinfect: { cls: 'Г', bag: 'Чёрный/специальный контейнер', rules: 'Передача лицензированной организации' },
          mercury: { cls: 'Г', bag: 'Специальный герметичный контейнер', rules: 'Демеркуризация, передача лицензированной организации' },
          radio: { cls: 'Д', bag: 'Экранированный контейнер', rules: 'Дозиметрический контроль, передача РосРАО-аналогу' },
        };
        const info = map[p.type];
        if (!info) return { result: 'Выберите тип отхода' };
        return {
          result: `Класс: ${info.cls}\nТара: ${info.bag}\nПравила обращения: ${info.rules}`,
          warning: info.cls === 'В' ? 'Чрезвычайно опасные! Строгий контроль!' : info.cls === 'Д' ? 'Радиоактивные! Только спец. организации!' : undefined,
          critical: info.cls === 'В' || info.cls === 'Д'
        };
      }
    },
    fillPercent: {
      title: t('fillPercent'),
      version: 'Приказ МЗ РК №348 (2019)',
      fields: [
        { key: 'currentWeight', label: 'Текущий вес контейнера', unit: 'кг', type: 'number', min: 0, max: 50 },
        { key: 'maxWeight', label: 'Максимальная вместимость', unit: 'кг', type: 'number', min: 1, max: 100 },
      ],
      formula: (p) => {
        const percent = (p.currentWeight / p.maxWeight) * 100;
        let status = '✅ Норма — можно продолжать заполнение';
        if (percent >= 75) status = '⚠️ Заполнение 75%+ — подготовить замену!';
        if (percent >= 90) status = '⛔ КРИТИЧНО! Немедленная замена контейнера!';
        return {
          result: `Заполнение: ${percent.toFixed(1)}%\nСтатус: ${status}\n\nНорматив: замена при заполнении ≥ 3/4 (75%)`,
          warning: percent >= 75 ? 'Контейнер почти полон!' : undefined,
          critical: percent >= 90
        };
      }
    },
    estWeight: {
      title: t('estWeight'),
      version: 'Приказ МЗ РК №348 (2019)',
      fields: [
        { key: 'beds', label: 'Количество коек', unit: 'шт', type: 'number', min: 1, max: 1000 },
        { key: 'department', label: 'Тип отделения', unit: '', type: 'select', options: [
          { v: 'surgery', t: 'Хирургическое' },
          { v: 'therapy', t: 'Терапевтическое' },
          { v: 'infection', t: 'Инфекционное' },
          { v: 'icu', t: 'ОРИТ/Реанимация' },
          { v: 'lab', t: 'Лаборатория' },
        ]},
      ],
      formula: (p) => {
        const rates: Record<string, { rate: number; cls: string }> = {
          surgery: { rate: 0.5, cls: 'Б' },
          therapy: { rate: 0.3, cls: 'А/Б' },
          infection: { rate: 0.7, cls: 'В' },
          icu: { rate: 0.8, cls: 'Б/В' },
          lab: { rate: 0.4, cls: 'Б/В' },
        };
        const info = rates[p.department];
        if (!info) return { result: 'Выберите тип отделения' };
        const dailyWeight = p.beds * info.rate;
        const monthlyWeight = dailyWeight * 30;
        return {
          result: `Ориентировочный вес медотходов:\nВ сутки: ${dailyWeight.toFixed(1)} кг\nВ месяц: ${monthlyWeight.toFixed(1)} кг\n\nПреобладающий класс: ${info.cls}\nНорма: ${info.rate} кг/койка/сутки`,
          warning: dailyWeight > 50 ? 'Большой объём — проверьте график вывоза!' : undefined
        };
      }
    },
    storageTerm: {
      title: t('storageTerm'),
      version: 'Приказ МЗ РК №348 (2019)',
      fields: [
        { key: 'class', label: 'Класс отходов', unit: '', type: 'select', options: [
          { v: 'B', t: 'Класс Б' },
          { v: 'V', t: 'Класс В' },
          { v: 'G', t: 'Класс Г' },
        ]},
        { key: 'temperature', label: 'Температура хранения', unit: '°C', type: 'select', options: [
          { v: 'plus4', t: '+4°C (холодильник)' },
          { v: 'plus18', t: '+18°C (комнатная)' },
          { v: 'minus18', t: '-18°C (заморозка)' },
        ]},
      ],
      formula: (p) => {
        const terms: Record<string, Record<string, string>> = {
          B: { plus4: 'До 72 часов (3 суток)', plus18: 'До 24 часов (1 сутки)', minus18: 'До 30 суток' },
          V: { plus4: 'До 24 часов (1 сутки)', plus18: 'До 24 часов (1 сутки) — не рекомендуется', minus18: 'До 7 суток' },
          G: { plus4: 'До 30 суток (зависит от класса токсичности)', plus18: 'До 30 суток (зависит от класса токсичности)', minus18: 'Не регламентируется' },
        };
        const term = terms[p.class]?.[p.temperature] || 'Не определено';
        return {
          result: `Срок хранения: ${term}\n\nТребования:\n• Контейнер маркирован\n• Хранение в выделенном помещении\n• Журнал учёта заполнен\n• Утилизация в срок!`,
          warning: p.class === 'V' ? 'Класс В — максимальная опасность! Строгий контроль сроков!' : undefined,
          critical: false
        };
      }
    },
    dezConcentration: {
      title: t('dezConcentration'),
      version: 'Приказ МЗ РК №348 (2019), СП 2.1.3.004-2018',
      fields: [
        { key: 'wasteClass', label: 'Класс отходов', unit: '', type: 'select', options: [
          { v: 'B', t: 'Класс Б' },
          { v: 'V', t: 'Класс В' },
        ]},
        { key: 'agent', label: 'Дезинфицирующее средство', unit: '', type: 'select', options: [
          { v: 'chloramine', t: 'Хлорамин' },
          { v: 'sodium_hypochlorite', t: 'Натрий гипохлорит' },
          { v: 'chlorhexidine', t: 'Хлоргексидин' },
          { v: 'septodor', t: 'Септодор' },
          { v: 'lyzafin', t: 'Лизафин' },
        ]},
        { key: 'volume', label: 'Объём раствора', unit: 'л', type: 'number', min: 0.1, max: 100 },
      ],
      formula: (p) => {
        const concentrations: Record<string, Record<string, { percent: number; exposure: string }>> = {
          B: {
            chloramine: { percent: 0.5, exposure: '60 минут' },
            sodium_hypochlorite: { percent: 0.1, exposure: '60 минут' },
            chlorhexidine: { percent: 1.0, exposure: '30 минут' },
            septodor: { percent: 0.5, exposure: '30 минут' },
            lyzafin: { percent: 0.5, exposure: '30 минут' },
          },
          V: {
            chloramine: { percent: 3.0, exposure: '60 минут' },
            sodium_hypochlorite: { percent: 0.5, exposure: '60 минут' },
            chlorhexidine: { percent: 2.0, exposure: '60 минут' },
            septodor: { percent: 2.0, exposure: '60 минут' },
            lyzafin: { percent: 1.5, exposure: '60 минут' },
          }
        };
        const info = concentrations[p.wasteClass]?.[p.agent];
        if (!info) return { result: 'Выберите параметры' };
        const agentVolume = (p.volume * info.percent) / 100;
        const waterVolume = p.volume - agentVolume;
        return {
          result: `Концентрация: ${info.percent}%\nВремя экспозиции: ${info.exposure}\n\nДля приготовления ${p.volume} л раствора:\n• Дезсредство: ${agentVolume.toFixed(2)} л (${(agentVolume * 1000).toFixed(0)} мл)\n• Вода: ${waterVolume.toFixed(2)} л (${(waterVolume * 1000).toFixed(0)} мл)\n\nРежим: ${p.wasteClass === 'V' ? 'камерная дезинфекция + сжигание' : 'замачивание → автоклавирование'}`,
          warning: p.wasteClass === 'V' ? 'Класс В — только высокие концентрации!' : undefined,
          critical: false
        };
      }
    }
  };

  const calc = calculators[calcId];
  if (!calc) return null;

  const handleCalculate = () => {
    const res = calc.formula(params);
    setResult(res.result);
    setWarning(res.warning);
    setCritical(res.critical || false);
    addHistory({
      id: Date.now().toString(),
      type: calcId,
      params,
      result: res.result,
      timestamp: Date.now()
    });
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <button onClick={onBack} className="flex items-center gap-2 text-[15px] text-[#A9B7CC] hover:text-[#EAF0F8]">
        <ChevronLeft size={18} /> {t('back')}
      </button>

      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold">{calc.title}</h2>
        <p className="text-[13px] text-[#A9B7CC] mt-1">{t('version')}: {calc.version}</p>
      </div>

      {/* Input Fields */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4 space-y-3">
        <h3 className="font-semibold text-[15px] flex items-center gap-2">
          <Calculator size={18} className="text-green-400" /> {t('inputParams')}
        </h3>
        {calc.fields.map((field: any) => (
          <div key={field.key}>
            <label className="text-[13px] text-[#A9B7CC] mb-1 block">{field.label} {field.unit && `(${field.unit})`}</label>
            {field.type === 'select' ? (
              <select
                value={params[field.key] || ''}
                onChange={(e) => setParams({ ...params, [field.key]: e.target.value })}
                className="w-full bg-[#0F1828] border border-[#31445F] rounded-lg px-3 py-3 text-[15px] text-[#EAF0F8] focus:border-green-500 focus:outline-none"
              >
                <option value="">{t('selectOption')}</option>
                {field.options.map((opt: any) => (
                  <option key={opt.v} value={opt.v}>{opt.t}</option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                value={params[field.key] || ''}
                onChange={(e) => setParams({ ...params, [field.key]: parseFloat(e.target.value) || 0 })}
                min={field.min}
                max={field.max}
                className="w-full bg-[#0F1828] border border-[#31445F] rounded-lg px-3 py-3 text-[15px] text-[#EAF0F8] focus:border-green-500 focus:outline-none"
                placeholder={t('enterValue')}
              />
            )}
          </div>
        ))}
        <button
          onClick={handleCalculate}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 text-[15px] rounded-2xl transition-all active:scale-95"
        >
          {t('calculate')}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className={`rounded-2xl p-4 border ${critical ? 'bg-[#2A171B] border-[#7A3038]' : warning ? 'bg-amber-900/20 border-amber-700/50' : 'bg-emerald-900/20 border-emerald-700/50'}`}>
          <h3 className={`font-semibold text-[15px] mb-2 flex items-center gap-2 ${critical ? 'text-[#F2B8BC]' : warning ? 'text-[#F0D7A8]' : 'text-[#BCE8D3]'}`}>
            {critical ? <XCircle size={18} /> : warning ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            {t('result')}
          </h3>
          <pre className="text-[15px] text-[#EAF0F8] whitespace-pre-wrap font-[Inter]">{result}</pre>
          {critical && <p className="text-[13px] text-[#F07171] mt-2 font-bold">{t('critical')}!</p>}
          {warning && !critical && <p className="text-[13px] text-[#E2A23A] mt-2">{warning}</p>}
        </div>
      )}
    </div>
  );
}

// ==================== TRAINING MODULE ====================
function TrainingModule() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<'kb' | 'tests'>('kb');

  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const score = Object.entries(testAnswers).filter(([q, a]) => testQuestions[Number(q)]?.correct === a).length;

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="bg-purple-900/20 border border-purple-700/50 rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold text-purple-300 flex items-center gap-2">
          <BookOpen size={22} /> {t('training')}
        </h2>
        <p className="text-[13px] text-purple-400/70 mt-1">{t('trainingDesc')}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#131D31] border border-[#24324A] p-1 rounded-2xl">
        {[
          { id: 'kb', label: `${t('knowledgeBase')} (${knowledgeCards.length})`, icon: <FileText size={16} /> },
          { id: 'tests', label: `${t('tests')} (${testQuestions.length})`, icon: <HelpCircle size={16} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 rounded-lg text-[13px] font-medium flex items-center justify-center gap-1 transition-all ${activeTab === tab.id ? 'bg-purple-600 text-white' : 'text-[#A9B7CC]'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'kb' && (
        <div className="space-y-3">
          {knowledgeCards.map((card, i) => (
            <article key={card.title} className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
              <h3 className="font-semibold text-[15px] mb-2">{i + 1}. {card.title}</h3>
              <p className="text-[15px] text-[#D7E2F0] leading-relaxed">{card.content}</p>
            </article>
          ))}
        </div>
      )}

      {activeTab === 'tests' && (
        <div className="space-y-4">
          {testQuestions.map((q, i) => (
            <div key={i} className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
              <p className="text-[15px] font-medium mb-3">{i + 1}. {q.q}</p>
              <div className="space-y-2">
                {q.options.map((opt, j) => (
                  <button
                    key={j}
                    onClick={() => setTestAnswers({ ...testAnswers, [i]: j })}
                    className={`w-full text-left px-4 py-3 rounded-lg text-[15px] transition-all ${testAnswers[i] === j ? (showResults ? (j === q.correct ? 'bg-[#163028] border-[#3B8A6A] text-[#D8F2E7]' : 'bg-[#2A171B] border-[#7A3038] text-[#F2D6D8]') : 'bg-[#24365A] border-[#4C6E99] text-[#EAF0F8]') : 'bg-[#18243A] hover:bg-[#1D2B43] text-[#D7E2F0]'} border border-transparent`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {showResults && testAnswers[i] !== undefined && (
                <p className={`text-[13px] mt-2 ${testAnswers[i] === q.correct ? 'text-[#6BCB9A]' : 'text-[#F07171]'}`}>
                  {testAnswers[i] === q.correct ? '✅ Верно!' : `❌ Неверно. Правильный ответ: ${q.options[q.correct]}`}
                </p>
              )}
            </div>
          ))}
          <button
            onClick={() => setShowResults(true)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 text-[15px] rounded-2xl transition-all"
          >
            Проверить ({score}/{testQuestions.length})
          </button>
        </div>
      )}

    </div>
  );
}

// ==================== SETTINGS ====================
function SettingsScreen() {
  const { t, lang, setLang } = useApp();

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h2 className="text-[20px] font-semibold flex items-center gap-2">
          <Settings size={22} /> {t('settings')}
        </h2>
      </div>

      {/* Language */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2">
          <Languages size={18} /> {t('language')}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setLang('ru')}
            className={`flex-1 min-h-[48px] py-3 rounded-2xl text-[14px] font-medium transition-colors ${lang === 'ru' ? 'bg-[#2A4468] text-[#F3F7FB] border border-[#3E5E8A]' : 'bg-[#18243A] text-[#A9B7CC] border border-[#2A3A52]'}`}
          >
            Русский
          </button>
          <button
            onClick={() => setLang('kz')}
            className={`flex-1 min-h-[48px] py-3 rounded-2xl text-[14px] font-medium transition-colors ${lang === 'kz' ? 'bg-[#2A4468] text-[#F3F7FB] border border-[#3E5E8A]' : 'bg-[#18243A] text-[#A9B7CC] border border-[#2A3A52]'}`}
          >
            Қазақша
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-[#131D31] border border-[#24324A] rounded-2xl p-4">
        <h3 className="font-semibold text-[15px] mb-2">О приложении</h3>
        <div className="space-y-1.5 text-[13px] text-[#A9B7CC]">
          <p>{t('appTitle')} v1.0.0</p>
          <p>Авто: Алтынбеков Азамат</p>
          <p>© 2026</p>
          <p className="mt-2 text-[#E2A23A]/80 text-[15px]">{t('disclaimer')}</p>
        </div>
      </div>
    </div>
  );
}

// ==================== ROOT ====================
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
