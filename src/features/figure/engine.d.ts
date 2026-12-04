export type Projection = { origin: number[]; scale: number; azimuth: number; elevation: number; width?: number; height?: number }
export const SERVICES: { id: string; tab: string; steps: string[] }[]
export function iso(p: number[], projection: Projection): number[]
export function fitProjection(points: number[][], width: number, height: number, o?: { pad?: number; azimuth?: number; elevation?: number }): Projection
export function setView(P: object): void
export function setScope(scope: string): void
export function W(p: number[]): number[]
export function staticSvg(): string
export function dynSvg(state: unknown): string
export function sceneState(svc: number, t: number, dir?: number): unknown
export function floatShadowSvg(): string
