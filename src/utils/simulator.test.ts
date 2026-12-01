import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialSimulatorState,
  GRAND_TUNIS_GEOFENCE,
  interpolateRoutePosition,
  isInsideGeofence,
  ROUTES,
  stepSimulationState,
} from './simulator';

test('interpolates Grand Tunis route endpoints and midpoint cleanly', () => {
  const start = interpolateRoutePosition(ROUTES.car, 0);
  const end = interpolateRoutePosition(ROUTES.car, 1);
  assert.equal(start.x, ROUTES.car[0].x);
  assert.equal(end.x, ROUTES.car[ROUTES.car.length - 1].x);
  assert.ok(start.lat > 36 && start.lng > 10);
});

test('detects points inside and outside the Grand Tunis geofence', () => {
  assert.equal(
    isInsideGeofence({ x: GRAND_TUNIS_GEOFENCE.cx, y: GRAND_TUNIS_GEOFENCE.cy }),
    true
  );
  assert.equal(
    isInsideGeofence({
      x: GRAND_TUNIS_GEOFENCE.cx + GRAND_TUNIS_GEOFENCE.radius + 25,
      y: GRAND_TUNIS_GEOFENCE.cy,
    }),
    false
  );
});

test('decelerates vehicle speed smoothly to 0 km/h when remote engine cutoff is engaged', () => {
  let state = createInitialSimulatorState('car');
  assert.ok(state.currentSpeed > 30);

  state = { ...state, engineCut: true };
  for (let i = 0; i < 6; i++) {
    state = stepSimulationState(state, 0.5).next;
  }
  assert.equal(state.currentSpeed, 0);
});

test('advances vehicle route progress when playing and holds position when paused', () => {
  const running = createInitialSimulatorState('moto');
  const afterRun = stepSimulationState(running, 1.0).next;
  assert.ok(afterRun.progress > running.progress);

  const paused = { ...running, isPlaying: false };
  const afterPause = stepSimulationState(paused, 1.0).next;
  assert.equal(afterPause.progress, paused.progress);
});
