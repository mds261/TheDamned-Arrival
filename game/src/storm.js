import * as THREE from 'three';
import { V, rand } from './util.js';

export class Storm {
  constructor(scene) {
    const geometry = new THREE.BufferGeometry();
    const position = new THREE.BufferAttribute(new Float32Array(48 * 6), 3);
    const color = new THREE.BufferAttribute(new Float32Array(48 * 6), 3);
    geometry.setAttribute('position', position.setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('color', color.setUsage(THREE.DynamicDrawUsage));
    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.bolt = new THREE.LineSegments(geometry, material);
    this.bolt.visible = false;
    this.bolt.frustumCulled = false;
    this.bolt.renderOrder = 4;
    this.direction = V();
    this.flash = 0;
    this.age = 1;
    scene.add(this.bolt);
  }

  strike(focus, heading) {
    const azimuth = heading + rand(-.63, .63);
    const distance = rand(165, 225);
    const end = V(focus.x + Math.sin(azimuth) * distance, rand(6, 19), focus.z + Math.cos(azimuth) * distance);
    const start = end.clone().add(V(rand(-22, 22), rand(68, 85), rand(-16, 16)));
    this.direction.copy(start).lerp(end, .35).sub(focus).normalize();
    const geometry = this.bolt.geometry;
    const positions = geometry.getAttribute('position');
    const colors = geometry.getAttribute('color');
    let index = 0;
    const channel = (from, to, count, spread, intensity) => {
      const points = [from];
      for (let i = 1; i <= count; i++) {
        const t = i / count;
        const point = from.clone().lerp(to, t);
        if (i < count) point.add(V(rand(-spread, spread), 0, rand(-spread, spread)));
        for (const p of [points[i - 1], point]) {
          const glow = intensity * (1.1 - t * .44);
          positions.setXYZ(index, p.x, p.y, p.z);
          colors.setXYZ(index++, glow * .66, glow * .83, glow);
        }
        points.push(point);
      }
      return points;
    };

    const trunk = channel(start, end, 18, 4.5, 4.2);
    for (const [i, sign] of [[4, -1], [8, 1], [12, -1]]) {
      const origin = trunk[i];
      const target = origin.clone().add(V(Math.cos(azimuth) * sign * rand(14, 31), rand(-30, -13), -Math.sin(azimuth) * sign * 23));
      channel(origin, target, 7, 2.4, 1.8);
    }

    geometry.setDrawRange(0, index);
    positions.needsUpdate = colors.needsUpdate = true;
    this.age = 0;
    return 1000 * distance / 343;
  }

  tick(dt) {
    this.age += dt;
    this.flash = this.age < .6 ? Math.exp(-this.age * 9) : 0;
    this.bolt.visible = this.age < .24;
    this.bolt.material.opacity = Math.exp(-this.age * 13);
  }
}
