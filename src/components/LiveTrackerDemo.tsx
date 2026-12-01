import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  Bike,
  Car,
  Gauge,
  Pause,
  Play,
  Power,
  Radar,
  RotateCcw,
  Satellite,
  ShieldAlert,
} from 'lucide-react';
import { COPY, type Lang, type ProductId } from '../data/catalog';
import {
  createInitialSimulatorState,
  GRAND_TUNIS_GEOFENCE,
  interpolateRoutePosition,
  ROUTES,
  stepSimulationState,
  type SimulatorState,
} from '../utils/simulator';

interface AlertEvent {
  id: string;
  time: string;
  severity: 'info' | 'warning' | 'danger';
  message: Record<Lang, string>;
}

interface LiveTrackerDemoProps {
  lang: Lang;
  onOrderVehicle: (vehicle: ProductId) => void;
}

function getNowClock(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
    2,
    '0'
  )}:${String(now.getSeconds()).padStart(2, '0')}`;
}

export function LiveTrackerDemo({ lang, onOrderVehicle }: LiveTrackerDemoProps) {
  const [sim, setSim] = useState<SimulatorState>(() => createInitialSimulatorState('car'));
  const [alerts, setAlerts] = useState<AlertEvent[]>([
    {
      id: 'init-1',
      time: '19:42:10',
      severity: 'info',
      message: {
        ar: 'الاتصال بالأقمار الصناعية نشط · البحيرة 2، تونس',
        fr: 'Signal GNSS verrouillé · Les Berges du Lac 2, Tunis',
      },
    },
  ]);

  const lastTickRef = useRef<number>(Date.now());

  const pushAlert = (severity: AlertEvent['severity'], message: Record<Lang, string>) => {
    setAlerts((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: getNowClock(),
        severity,
        message,
      },
      ...prev.slice(0, 4),
    ]);
  };

  // Steady 200ms telemetry tick (5 Hz) — crisp smooth animation without heavy CPU load
  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.4, (now - lastTickRef.current) / 1000);
      lastTickRef.current = now;

      setSim((prev) => {
        const { next, justBreachedGeofence } = stepSimulationState(prev, dt);
        if (justBreachedGeofence) {
          pushAlert('warning', {
            ar: 'خروج المركبة من السياج الجغرافي المحدد (قرطاج – المرسى)',
            fr: 'Sortie de zone sécurisée Géofence (Carthage – La Marsa)',
          });
        }
        return next;
      });
    }, 200);

    return () => window.clearInterval(interval);
  }, []);

  const route = ROUTES[sim.vehicle];
  const currentPos = useMemo(
    () => interpolateRoutePosition(route, sim.progress),
    [route, sim.progress]
  );

  const routePolyline = useMemo(
    () => route.map((pt) => `${pt.x},${pt.y}`).join(' '),
    [route]
  );

  // Build completed trail up to current vehicle position
  const trailPolyline = useMemo(() => {
    const totalSegments = route.length - 1;
    const scaled = sim.progress * totalSegments;
    const segIdx = Math.min(totalSegments - 1, Math.floor(scaled));
    const passed = route.slice(0, segIdx + 1).map((p) => `${p.x},${p.y}`);
    passed.push(`${currentPos.x.toFixed(1)},${currentPos.y.toFixed(1)}`);
    return passed.join(' ');
  }, [route, sim.progress, currentPos]);

  const handleSwitchVehicle = (vehicle: ProductId) => {
    setSim(createInitialSimulatorState(vehicle));
    pushAlert('info', {
      ar:
        vehicle === 'car'
          ? 'تم التبديل إلى سيارة Golf 8 (TrackCar Pro 290 د.ت)'
          : 'تم التبديل إلى دراجة Yamaha TMAX (TrackMoto 260 د.ت)',
      fr:
        vehicle === 'car'
          ? 'Bascule sur Golf 8 (TrackCar Pro 290 DT)'
          : 'Bascule sur Yamaha TMAX (TrackMoto 260 DT)',
    });
  };

  const handleToggleEngineCut = () => {
    setSim((prev) => {
      const nextCut = !prev.engineCut;
      pushAlert(
        nextCut ? 'danger' : 'info',
        nextCut
          ? {
              ar: 'أمر إيقاف المحرك عن بُعد مفعّل — جاري خفض السرعة إلى 0 كم/س وقفل التشغيل',
              fr: 'Coupure moteur engagée — décélération sécurisée à 0 km/h et blocage',
            }
          : {
              ar: 'تمت إعادة تفعيل المحرك عن بُعد بنجاح',
              fr: 'Moteur rétabli à distance avec succès',
            }
      );
      return {
        ...prev,
        engineCut: nextCut,
        isPlaying: nextCut ? prev.isPlaying : true,
      };
    });
  };

  const handleSimulateTheft = () => {
    pushAlert('danger', {
      ar:
        sim.vehicle === 'moto'
          ? 'تنبيه سرقة فوري: استشعار اهتزاز وإمالة الدراجة بدون مفتاح!'
          : 'تنبيه سرقة فوري: محاولة تشغيل أو تحريك غير مصرح به للسيارة!',
      fr:
        sim.vehicle === 'moto'
          ? 'ALERTE VOL : Vibration et inclinaison détectées sur la moto !'
          : 'ALERTE VOL : Mouvement suspect ou tentative de démarrage détectée !',
    });
  };

  const handleToggleGeofence = () => {
    setSim((prev) => {
      const nextGeo = !prev.geofenceEnabled;
      pushAlert('info', {
        ar: nextGeo ? 'تم تفعيل السياج الجغرافي حول البحيرة – قرطاج' : 'تم إيقاف السياج الجغرافي',
        fr: nextGeo ? 'Géofence activé (Le Lac – Carthage)' : 'Géofence désactivé',
      });
      return {
        ...prev,
        geofenceEnabled: nextGeo,
        geofenceBreached: nextGeo ? !prev.wasInsideGeofence : false,
      };
    });
  };

  return (
    <section
      id="demo"
      data-testid="live-tracker-demo"
      data-engine-cut={sim.engineCut ? 'true' : 'false'}
      data-speed={sim.currentSpeed}
      className="py-16 lg:py-24 border-b border-white/[0.08] bg-[#0A0D13]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Vehicle Mode Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-amber-400">
              {COPY.demo.kicker[lang]}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {COPY.demo.title[lang]}
            </h2>
            <p className="text-base text-slate-400 leading-relaxed">
              {COPY.demo.subtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'مركبة المحاكاة' : 'Véhicule de démonstration'}
            className="grid grid-cols-2 sm:inline-flex items-center rounded-xl bg-[#11151E] p-1 border border-white/[0.09] w-full sm:w-auto self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sim.vehicle === 'car'}
              onClick={() => handleSwitchVehicle('car')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                sim.vehicle === 'car'
                  ? 'bg-amber-500 text-[#080A0F]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Car className="w-4 h-4 shrink-0 hidden sm:block" aria-hidden="true" />
              <span className="truncate">{COPY.demo.carMode[lang]}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sim.vehicle === 'moto'}
              onClick={() => handleSwitchVehicle('moto')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                sim.vehicle === 'moto'
                  ? 'bg-amber-500 text-[#080A0F]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Bike className="w-4 h-4 shrink-0 hidden sm:block" aria-hidden="true" />
              <span className="truncate">{COPY.demo.motoMode[lang]}</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Simulator Grid: Vector Map Left (8 cols) + Mobile Control Console Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Custom Precision Dark Vector Map of Grand Tunis */}
          <div className="lg:col-span-8 flex flex-col rounded-2xl border border-white/[0.09] bg-[#0D1119] overflow-hidden">
            {/* Map Top Coordinates Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.07] bg-[#0B0E15] text-xs">
              <div className="flex items-center gap-2.5 text-slate-200 font-medium">
                <span className="text-amber-400">{currentPos.zone[lang]}</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono text-slate-400 tabular-nums" dir="ltr">
                  {currentPos.lat.toFixed(4)}° N, {currentPos.lng.toFixed(4)}° E
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-slate-400 tabular-nums">
                <span
                  className={
                    sim.engineCut
                      ? 'text-red-400 font-semibold'
                      : sim.geofenceBreached
                        ? 'text-amber-400 font-semibold'
                        : 'text-emerald-400 font-semibold'
                  }
                >
                  {sim.engineCut
                    ? COPY.demo.ignitionCut[lang]
                    : COPY.demo.ignitionOn[lang]}
                </span>
              </div>
            </div>

            {/* Interactive SVG Vector Map Canvas */}
            <div className="relative flex-1 min-h-[320px] sm:min-h-[390px] bg-[#090D14]">
              <svg
                viewBox="0 0 1000 560"
                className="w-full h-full block select-none"
                role="img"
                aria-label={
                  lang === 'ar'
                    ? 'خريطة تفاعلية لمحاكاة التتبع المباشر في تونس الكبرى'
                    : 'Carte interactive de démonstration GPS du Grand Tunis'
                }
              >
                <defs>
                  <pattern id="mapGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path
                      d="M 50 0 L 0 0 0 50"
                      fill="none"
                      stroke="rgba(148,163,184,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0C1726" />
                    <stop offset="100%" stopColor="#09111D" />
                  </linearGradient>
                  <radialGradient id="fenceGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(245, 158, 11, 0.14)" />
                    <stop offset="100%" stopColor="rgba(245, 158, 11, 0.02)" />
                  </radialGradient>
                </defs>

                {/* Land base + Subtle technical grid */}
                <rect width="1000" height="560" fill="#0A0E16" />
                <rect width="1000" height="560" fill="url(#mapGrid)" />

                {/* Gulf of Tunis Mediterranean Sea (East/Northeast) */}
                <path
                  d="M 790 0 L 1000 0 L 1000 560 L 620 560 C 660 470, 710 420, 745 350 C 785 275, 840 220, 865 140 C 885 85, 855 40, 790 0 Z"
                  fill="url(#seaGrad)"
                  stroke="rgba(56, 189, 248, 0.14)"
                  strokeWidth="1.5"
                />

                {/* Lac de Tunis (Iconic Grand Tunis landmark) */}
                <path
                  d="M 335 355 C 370 315, 470 300, 560 325 C 615 340, 645 390, 610 435 C 565 470, 440 465, 360 430 C 315 410, 315 380, 335 355 Z"
                  fill="#0B1523"
                  stroke="rgba(56, 189, 248, 0.18)"
                  strokeWidth="1.2"
                />

                {/* Secondary Tunis urban road arteries */}
                <g stroke="rgba(148,163,184,0.14)" strokeWidth="1.5" fill="none">
                  <path d="M 60 440 L 245 370 L 385 330 L 650 280 L 745 350" />
                  <path d="M 160 160 L 310 210 L 430 235 L 545 270 L 645 230" />
                  <path d="M 245 370 L 210 260 L 310 210 L 440 120 L 650 90 L 825 120" />
                  <path d="M 430 235 L 520 295 L 610 435 L 690 520" />
                  <path d="M 120 330 L 245 370 L 320 480" />
                </g>

                {/* Geographic Labels (Clean, legible, LTR Latin/Arabic anchors) */}
                <g fill="#64748B" fontSize="11" fontFamily="Outfit, Cairo, sans-serif" fontWeight="500">
                  <text x="155" y="395">Tunis Centre</text>
                  <text x="445" y="398" fill="#475569">Lac de Tunis</text>
                  <text x="475" y="280">Les Berges du Lac 2</text>
                  <text x="275" y="190">Ariana</text>
                  <text x="655" y="255">Carthage</text>
                  <text x="762" y="178">La Marsa</text>
                  <text x="805" y="102">Gammarth</text>
                  <text x="885" y="340" fill="#334155">Golfe de Tunis</text>
                </g>

                {/* Toggleable Geofence Safe Perimeter */}
                {sim.geofenceEnabled && (
                  <g>
                    <circle
                      cx={GRAND_TUNIS_GEOFENCE.cx}
                      cy={GRAND_TUNIS_GEOFENCE.cy}
                      r={GRAND_TUNIS_GEOFENCE.radius}
                      fill="url(#fenceGrad)"
                      stroke={sim.geofenceBreached ? '#EF4444' : '#F59E0B'}
                      strokeOpacity="0.65"
                      strokeWidth="1.75"
                      strokeDasharray="6 6"
                    />
                    <text
                      x={GRAND_TUNIS_GEOFENCE.cx}
                      y={GRAND_TUNIS_GEOFENCE.cy - GRAND_TUNIS_GEOFENCE.radius - 10}
                      textAnchor="middle"
                      fill={sim.geofenceBreached ? '#F87171' : '#FBBF24'}
                      fontSize="11"
                      fontWeight="600"
                    >
                      {GRAND_TUNIS_GEOFENCE.label[lang]}
                    </text>
                  </g>
                )}

                {/* Planned Full Route Dashed Line */}
                <polyline
                  points={routePolyline}
                  fill="none"
                  stroke="rgba(245, 158, 11, 0.25)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="6 8"
                />

                {/* Completed Active Route Trail */}
                <polyline
                  points={trailPolyline}
                  fill="none"
                  stroke={sim.engineCut ? '#EF4444' : '#F59E0B'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Waypoint Nodes */}
                {route.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#0D1119"
                    stroke="rgba(248,250,252,0.45)"
                    strokeWidth="1.5"
                  />
                ))}

                {/* Live Vehicle Signal Marker (Active GPS telemetry ring) */}
                <g transform={`translate(${currentPos.x}, ${currentPos.y})`}>
                  <circle
                    r="22"
                    fill={sim.engineCut ? 'rgba(239, 68, 68, 0.16)' : 'rgba(245, 158, 11, 0.18)'}
                  />
                  <circle
                    r="11"
                    fill={sim.engineCut ? '#EF4444' : '#F59E0B'}
                    stroke="#080A0F"
                    strokeWidth="2.5"
                  />
                  {/* Directional heading chevron */}
                  <g transform={`rotate(${currentPos.heading})`}>
                    <polygon points="7,0 -4,-4 -2,0 -4,4" fill="#080A0F" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Interactive 90-Day Route Replay Scrubber & Map Action Bar */}
            <div className="p-4 sm:p-5 border-t border-white/[0.07] bg-[#0B0E15] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="route-replay-slider"
                  className="text-xs font-medium text-slate-300"
                >
                  {COPY.demo.replayLabel[lang]}
                </label>
                <span className="font-mono text-xs text-amber-400 tabular-nums">
                  {Math.round(sim.progress * 100)}%
                </span>
              </div>

              <input
                id="route-replay-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(sim.progress * 100)}
                onChange={(e) => {
                  const pct = Number(e.target.value) / 100;
                  setSim((prev) => ({ ...prev, progress: pct }));
                }}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setSim((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#131823] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1B2231] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  {sim.isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      <span>{COPY.demo.pause[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      <span>{COPY.demo.play[lang]}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleGeofence}
                  aria-pressed={sim.geofenceEnabled}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                    sim.geofenceEnabled
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                      : 'border-white/[0.12] bg-[#131823] text-slate-300 hover:text-white'
                  }`}
                >
                  <Radar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {sim.geofenceEnabled ? COPY.demo.geofenceOn[lang] : COPY.demo.geofenceOff[lang]}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSimulateTheft}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#131823] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-amber-500/40 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  <span>{COPY.demo.theftSim[lang]}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Companion Mobile App Control Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.09] bg-[#0E121A] p-6">
            <div className="space-y-6">
              {/* Telemetry Readout 2x2 Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.07] bg-[#0A0D13] p-3.5">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
                    <span>{COPY.demo.speed[lang]}</span>
                    <Gauge className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums w-fit" dir="ltr">
                    {sim.currentSpeed}{' '}
                    <span className="text-xs font-normal text-slate-400">km/h</span>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#0A0D13] p-3.5">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
                    <span>{COPY.demo.battery[lang]}</span>
                    <BatteryCharging className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums w-fit" dir="ltr">
                    {sim.batteryVoltage.toFixed(1)}
                    <span className="text-xs font-normal text-slate-400"> V</span>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#0A0D13] p-3.5">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
                    <span>{COPY.demo.ignition[lang]}</span>
                    <Power
                      className={`w-3.5 h-3.5 ${sim.engineCut ? 'text-red-400' : 'text-emerald-400'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div
                    className={`text-sm font-bold ${
                      sim.engineCut ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {sim.engineCut ? COPY.demo.ignitionCut[lang] : COPY.demo.ignitionOn[lang]}
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#0A0D13] p-3.5">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
                    <span>{COPY.demo.satellites[lang]}</span>
                    <Satellite className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    {sim.satellites}
                  </div>
                </div>
              </div>

              {/* Primary Safety Action: Remote Engine Cutoff / Restore */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleToggleEngineCut}
                  className={`w-full inline-flex items-center justify-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-bold transition-colors cursor-pointer min-h-[48px] ${
                    sim.engineCut
                      ? 'bg-emerald-500 text-[#080A0F] hover:bg-emerald-400'
                      : 'bg-red-600 text-white hover:bg-red-500'
                  }`}
                >
                  {sim.engineCut ? (
                    <>
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{COPY.demo.restoreEngine[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Power className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{COPY.demo.cutEngine[lang]}</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === 'ar'
                    ? 'في التطبيق الحقيقي يتم إرسال أمر القطع عبر 4G أو SMS مشفّر ويوقف المحرك بأمان.'
                    : 'En conditions réelles, la commande 4G/SMS coupe le relais en sécurité sous 20 km/h.'}
                </p>
              </div>

              {/* Instant Alert Feed */}
              <div className="space-y-3 border-t border-white/[0.07] pt-5">
                <h3 className="text-xs font-semibold text-slate-300">
                  {COPY.demo.alertsTitle[lang]}
                </h3>
                <ul className="space-y-2.5 max-h-[195px] overflow-y-auto pe-1">
                  {alerts.map((ev) => (
                    <li
                      key={ev.id}
                      className="rounded-lg border border-white/[0.06] bg-[#0A0D13] px-3 py-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            ev.severity === 'danger'
                              ? 'text-red-400'
                              : ev.severity === 'warning'
                                ? 'text-amber-400'
                                : 'text-slate-300'
                          }`}
                        >
                          {ev.severity !== 'info' && (
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          {ev.severity === 'danger'
                            ? lang === 'ar'
                              ? 'تنبيه أمان'
                              : 'Alerte Sécurité'
                            : ev.severity === 'warning'
                              ? lang === 'ar'
                                ? 'تنبيه منطقة'
                                : 'Alerte Zone'
                              : lang === 'ar'
                                ? 'تحديث GPS'
                                : 'Position GPS'}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {ev.time}
                        </span>
                      </div>
                      <p className="text-slate-300 leading-snug">{ev.message[lang]}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct CTA to order the currently simulated vehicle's GPS */}
            <div className="pt-4 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => onOrderVehicle(sim.vehicle)}
                className="w-full rounded-lg bg-amber-500 px-4 py-3 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer min-h-[44px]"
              >
                {sim.vehicle === 'car'
                  ? lang === 'ar'
                    ? 'اطلب جهاز السيارة الآن — 290 د.ت'
                    : 'Commander GPS Voiture — 290 DT'
                  : lang === 'ar'
                    ? 'اطلب جهاز الدراجة الآن — 260 د.ت'
                    : 'Commander GPS Moto — 260 DT'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
