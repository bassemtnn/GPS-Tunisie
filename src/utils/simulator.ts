import type { Lang, ProductId } from '../data/catalog';

export interface RouteWaypoint {
  x: number; // 0..1000 map canvas space
  y: number; // 0..560 map canvas space
  lat: number;
  lng: number;
  targetSpeed: number; // km/h
  zone: Record<Lang, string>;
}

export interface GeofenceCircle {
  cx: number;
  cy: number;
  radius: number;
  label: Record<Lang, string>;
}

export interface TelemetryPoint {
  x: number;
  y: number;
  lat: number;
  lng: number;
  heading: number;
  targetSpeed: number;
  zone: Record<Lang, string>;
}

export interface SimulatorState {
  vehicle: ProductId;
  progress: number; // 0..1
  isPlaying: boolean;
  engineCut: boolean;
  currentSpeed: number;
  geofenceEnabled: boolean;
  wasInsideGeofence: boolean;
  geofenceBreached: boolean;
  batteryVoltage: number;
  satellites: number;
}

export const GRAND_TUNIS_GEOFENCE: GeofenceCircle = {
  cx: 540,
  cy: 265,
  radius: 175,
  label: {
    ar: 'منطقة الأمان · البحيرة – قرطاج',
    fr: 'Zone sûre · Le Lac – Carthage',
  },
};

export const ROUTES: Record<ProductId, RouteWaypoint[]> = {
  car: [
    { x: 245, y: 370, lat: 36.8008, lng: 10.1815, targetSpeed: 42, zone: { ar: 'شارع الحبيب بورقيبة، تونس', fr: 'Av. Habib Bourguiba, Tunis' } },
    { x: 385, y: 330, lat: 36.8185, lng: 10.2140, targetSpeed: 68, zone: { ar: 'ضفاف البحيرة 1', fr: 'Les Berges du Lac 1' } },
    { x: 520, y: 295, lat: 36.8392, lng: 10.2448, targetSpeed: 76, zone: { ar: 'البحيرة 2 · طريق المرسى', fr: 'Lac 2 · Route de La Marsa' } },
    { x: 645, y: 230, lat: 36.8548, lng: 10.2895, targetSpeed: 64, zone: { ar: 'قرطاج بيرصا', fr: 'Carthage Byrsa' } },
    { x: 750, y: 172, lat: 36.8782, lng: 10.3247, targetSpeed: 54, zone: { ar: 'المرسى الشاطئ', fr: 'La Marsa Plage' } },
    { x: 825, y: 120, lat: 36.9125, lng: 10.2890, targetSpeed: 62, zone: { ar: 'قمرت · الطريق السياحي', fr: 'Gammarth · Route Touristique' } },
  ],
  moto: [
    { x: 310, y: 210, lat: 36.8665, lng: 10.1647, targetSpeed: 48, zone: { ar: 'أريانة المدينة', fr: 'Ariana Centre' } },
    { x: 430, y: 235, lat: 36.8520, lng: 10.2160, targetSpeed: 62, zone: { ar: 'العوينة · مطار تونس قرطاج', fr: 'L’Aouina · Aéroport Tunis' } },
    { x: 545, y: 270, lat: 36.8425, lng: 10.2565, targetSpeed: 58, zone: { ar: 'البحيرة 2 · الكورنيش', fr: 'Les Berges du Lac 2' } },
    { x: 660, y: 215, lat: 36.8615, lng: 10.3125, targetSpeed: 52, zone: { ar: 'سيدي بوسعيد', fr: 'Sidi Bou Saïd' } },
    { x: 745, y: 162, lat: 36.8825, lng: 10.3310, targetSpeed: 46, zone: { ar: 'المرسى المدينة', fr: 'La Marsa Ville' } },
  ],
};

export function createInitialSimulatorState(vehicle: ProductId = 'car'): SimulatorState {
  const startPoint = interpolateRoutePosition(ROUTES[vehicle], 0.34);
  const inside = isInsideGeofence(startPoint, GRAND_TUNIS_GEOFENCE);
  return {
    vehicle,
    progress: 0.34,
    isPlaying: true,
    engineCut: false,
    currentSpeed: startPoint.targetSpeed,
    geofenceEnabled: true,
    wasInsideGeofence: inside,
    geofenceBreached: false,
    batteryVoltage: vehicle === 'car' ? 12.8 : 12.5,
    satellites: 14,
  };
}

export function interpolateRoutePosition(route: RouteWaypoint[], rawProgress: number): TelemetryPoint {
  const clamped = Math.max(0, Math.min(1, rawProgress));
  if (route.length === 1) {
    return {
      x: route[0].x,
      y: route[0].y,
      lat: route[0].lat,
      lng: route[0].lng,
      heading: 0,
      targetSpeed: route[0].targetSpeed,
      zone: route[0].zone,
    };
  }

  const totalSegments = route.length - 1;
  const scaled = clamped * totalSegments;
  const segIndex = Math.min(totalSegments - 1, Math.floor(scaled));
  const localT = scaled - segIndex;

  const a = route[segIndex];
  const b = route[segIndex + 1];

  const x = a.x + (b.x - a.x) * localT;
  const y = a.y + (b.y - a.y) * localT;
  const lat = a.lat + (b.lat - a.lat) * localT;
  const lng = a.lng + (b.lng - a.lng) * localT;
  const targetSpeed = Math.round(a.targetSpeed + (b.targetSpeed - a.targetSpeed) * localT);
  const heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const zone = localT < 0.5 ? a.zone : b.zone;

  return { x, y, lat, lng, heading, targetSpeed, zone };
}

export function isInsideGeofence(
  point: { x: number; y: number },
  fence: GeofenceCircle = GRAND_TUNIS_GEOFENCE
): boolean {
  const dx = point.x - fence.cx;
  const dy = point.y - fence.cy;
  return dx * dx + dy * dy <= fence.radius * fence.radius;
}

export function stepSimulationState(
  state: SimulatorState,
  dtSeconds: number
): { next: SimulatorState; justBreachedGeofence: boolean } {
  const route = ROUTES[state.vehicle];

  if (state.engineCut) {
    // Smooth realistic deceleration to 0 km/h when remote engine cut is active
    const decelRate = 48; // km/h per second
    const nextSpeed = Math.max(0, Math.round(state.currentSpeed - decelRate * dtSeconds));
    // Slight residual coasting while speed > 0
    const coastDelta = nextSpeed > 0 ? (nextSpeed / 70) * 0.015 * dtSeconds : 0;
    const nextProgress = (state.progress + coastDelta) % 1;
    const pos = interpolateRoutePosition(route, nextProgress);
    const inside = isInsideGeofence(pos, GRAND_TUNIS_GEOFENCE);

    return {
      next: {
        ...state,
        progress: nextProgress,
        currentSpeed: nextSpeed,
        wasInsideGeofence: inside,
      },
      justBreachedGeofence: false,
    };
  }

  if (!state.isPlaying) {
    return { next: state, justBreachedGeofence: false };
  }

  // Advance smoothly along Grand Tunis loop
  const nextProgress = (state.progress + dtSeconds * 0.042) % 1;
  const pos = interpolateRoutePosition(route, nextProgress);
  const speedDiff = pos.targetSpeed - state.currentSpeed;
  const nextSpeed = Math.round(state.currentSpeed + speedDiff * Math.min(1, dtSeconds * 4));

  const inside = isInsideGeofence(pos, GRAND_TUNIS_GEOFENCE);
  const justBreachedGeofence =
    state.geofenceEnabled && state.wasInsideGeofence && !inside;

  return {
    next: {
      ...state,
      progress: nextProgress,
      currentSpeed: Math.max(12, nextSpeed),
      wasInsideGeofence: inside,
      geofenceBreached: state.geofenceEnabled ? !inside : false,
    },
    justBreachedGeofence,
  };
}
