import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Camera,
  CameraOff,
  ChevronDown,
  ChevronUp,
  Eye,
  Info,
  RotateCcw,
  ScanLine,
  Volume2,
  VolumeX,
  BookOpen,
  Layers,
  X,
} from 'lucide-react';
import { playChime, playTahuriCall } from '../utils/sound';

type ArSceneId = 'baileo' | 'janur' | 'laut' | 'sungai';
type ViewMode = 'desk' | 'camera';

interface ArSceneSpec {
  id: ArSceneId;
  shortLabel: string;
  title: string;
  markerCode: string;
  bookPage: number;
  summary: string;
  titahText: string;
  accentHex: string;
  subtitleTag: string;
}

const AR_SCENES: ArSceneSpec[] = [
  {
    id: 'baileo',
    shortLabel: 'Prosesi Baileo',
    title: 'Prosesi Adat Sasi & Baileo Negeri Iha',
    markerCode: 'MRK-IHA-111',
    bookPage: 111,
    summary:
      'Miniatur Rumah Adat Baileo beratap rumbia lengkap dengan pelita gantung hangat, tifa adat, tikar pandan, dua pohon kelapa melengkung bertanda janur, serta lima figur tetua adat (Raja, Saniri, Kewang, dan Marinyo) yang meniup Tahuri disertai burung laut melayang.',
    titahText:
      'Hoi! Dengar suara Tahuri dari Negeri Iha! Atas keputusan Raja dan Saniri Negeri, hari ini Sasi Negeri resmi berlaku. Hormati tanda janur, jaga laut, hutan, dan sungai untuk anak cucu kita!',
    accentHex: '#78350F',
    subtitleTag: 'Halaman 111 • Penanda Utama Prosesi',
  },
  {
    id: 'janur',
    shortLabel: 'Tanda Sasi',
    title: 'Tanda Janur Sasi & Kebun Pala-Cengkih',
    markerCode: 'MRK-IHA-112',
    bookPage: 112,
    summary:
      'Pohon kelapa melengkung beranyaman janur kuning berjumbai yang melambai diterpa angin, berdiri menjaga pohon cengkih bercabang dengan kuncup merah dan buah pala terbelah berfuli merah menyala, diramaikan kupu-kupu Maluku.',
    titahText:
      'Dengar warga Huamual! Kebun cengkih dan pala negeri telah diikat tanda janur kuning. Jangan memetik sebelum buah matang dan lonceng buka sasi dibunyikan Kewang!',
    accentHex: '#14532D',
    subtitleTag: 'Halaman 112 • Sasi Darat & Rempah',
  },
  {
    id: 'laut',
    shortLabel: 'Terumbu & Lola',
    title: 'Terumbu Karang, Perahu & Kerang Lola',
    markerCode: 'MRK-IHA-113',
    bookPage: 113,
    summary:
      'Penampang laut pesisir berkaustik cahaya matahari dengan karang tanduk bercabang, karang otak, kipas laut bergoyang, teripang, bintang laut, kerang lola berspiral mutiara, gelembung udara naik, delapan ikan karang, serta perahu semang beratap anyam.',
    titahText:
      'Sasi laut di tanjung negeri telah ditutup! Biarkan kerang lola, teripang, dan terumbu karang berkembang biak agar tangkapan pesisir melimpah saat musim buka sasi tiba!',
    accentHex: '#1E3A5F',
    subtitleTag: 'Halaman 113 • Sasi Laut & Pesisir',
  },
  {
    id: 'sungai',
    shortLabel: 'Sagu & Sungai',
    title: 'Hutan Sagu & Aliran Sungai Jernih',
    markerCode: 'MRK-IHA-114',
    bookPage: 114,
    summary:
      'Lembah hutan sagu tropis dengan jembatan bambu lengkung, batu sungai berlumut, pakis tepian, aliran air zamrud berkilau, delapan ikan air tawar yang berenang mengikuti arus, serta capung melayang di atas permukaan air.',
    titahText:
      'Jaga dusun sagu dan hulu sungai Negeri Iha! Tidak ada racun tuba maupun sampah yang boleh mencemari mata air yang menghidupi seluruh negeri.',
    accentHex: '#0F766E',
    subtitleTag: 'Halaman 114 • Sasi Sungai & Hulu',
  },
];

interface AnimatedRig {
  group: THREE.Group;
  update: (t: number, dt: number, isSpeaking: boolean) => void;
}

interface TexturePack {
  wood: THREE.CanvasTexture;
  thatch: THREE.CanvasTexture;
  janur: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  sand: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  stone: THREE.CanvasTexture;
  wovenMat: THREE.CanvasTexture;
  caustic: THREE.CanvasTexture;
  waterRipple: THREE.CanvasTexture;
  woodDesk: THREE.CanvasTexture;
  dispose: () => void;
}

function isSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr)) {
        return true;
      }
    }
  } catch {
    // ignore
  }
  return false;
}

function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createProceduralTextures(): TexturePack {
  const created: THREE.CanvasTexture[] = [];
  const register = (tex: THREE.CanvasTexture, repeatX = 1, repeatY = 1, isSrgb = true) => {
    tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    created.push(tex);
    return tex;
  };

  // 1. Warm tropical Merbau timber planks
  const woodC = document.createElement('canvas');
  woodC.width = 512;
  woodC.height = 512;
  const wCtx = woodC.getContext('2d')!;
  const randW = seededRand(11);
  wCtx.fillStyle = '#7A4A28';
  wCtx.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 8; p++) {
    const py = p * 64;
    const tone = 104 + Math.floor(randW() * 26);
    wCtx.fillStyle = `rgb(${tone + 18}, ${Math.floor(tone * 0.66)}, ${Math.floor(tone * 0.36)})`;
    wCtx.fillRect(0, py + 2, 512, 60);
    for (let g = 0; g < 18; g++) {
      const gy = py + 4 + g * 3.3;
      wCtx.fillStyle = `rgba(48,24,10,${0.08 + randW() * 0.14})`;
      wCtx.fillRect(0, gy, 512, 1.4);
    }
    wCtx.fillStyle = '#382010';
    wCtx.fillRect(0, py, 512, 2.5);
  }
  const wood = register(new THREE.CanvasTexture(woodC), 2, 2);

  // 2. Layered Rumbia sago-palm thatch roof texture
  const thatchC = document.createElement('canvas');
  thatchC.width = 512;
  thatchC.height = 512;
  const tCtx = thatchC.getContext('2d')!;
  const randT = seededRand(22);
  tCtx.fillStyle = '#9E7D4A';
  tCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) {
    const ry = row * 32;
    tCtx.fillStyle = 'rgba(48,34,16,0.34)';
    tCtx.fillRect(0, ry + 26, 512, 6);
    for (let x = 0; x < 512; x += 4) {
      const v = Math.floor(randT() * 44 - 22);
      tCtx.fillStyle = `rgb(${176 + v}, ${142 + Math.floor(v * 0.85)}, ${86 + Math.floor(v * 0.55)})`;
      tCtx.fillRect(x, ry + randT() * 3, 2.5, 27 + randT() * 5);
    }
  }
  const thatch = register(new THREE.CanvasTexture(thatchC), 2, 2);

  // 3. Woven golden Janur herringbone
  const janurC = document.createElement('canvas');
  janurC.width = 256;
  janurC.height = 256;
  const jCtx = janurC.getContext('2d')!;
  jCtx.fillStyle = '#EAB308';
  jCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 16) {
      jCtx.fillStyle = ((x / 16 + y / 16) % 2 === 0) ? '#FDE047' : '#CA8A04';
      jCtx.fillRect(x + 1, y + 1, 14, 14);
      jCtx.strokeStyle = 'rgba(113,63,18,0.28)';
      jCtx.strokeRect(x, y, 16, 16);
    }
  }
  const janur = register(new THREE.CanvasTexture(janurC), 2, 2);

  // 4. Tropical mossy lawn
  const grassC = document.createElement('canvas');
  grassC.width = 512;
  grassC.height = 512;
  const gCtx = grassC.getContext('2d')!;
  const randG = seededRand(33);
  gCtx.fillStyle = '#386832';
  gCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = randG() * 512;
    const y = randG() * 512;
    const shade = randG();
    gCtx.fillStyle =
      shade > 0.65 ? '#528A42' : shade > 0.3 ? '#2F5B2A' : '#6A994E';
    gCtx.fillRect(x, y, 2.5, 4 + randG() * 5);
  }
  const grass = register(new THREE.CanvasTexture(grassC), 2, 2);

  // 5. Coral beach sand with ripples
  const sandC = document.createElement('canvas');
  sandC.width = 512;
  sandC.height = 512;
  const sCtx = sandC.getContext('2d')!;
  const randS = seededRand(44);
  sCtx.fillStyle = '#DEC69A';
  sCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const w = Math.sin(y * 0.14) * 10;
    sCtx.fillStyle = `rgb(${220 + w}, ${198 + w * 0.8}, ${152 + w * 0.6})`;
    sCtx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 2400; i++) {
    sCtx.fillStyle = randS() > 0.5 ? 'rgba(255,250,235,0.45)' : 'rgba(140,112,72,0.28)';
    sCtx.fillRect(randS() * 512, randS() * 512, 2, 2);
  }
  const sand = register(new THREE.CanvasTexture(sandC), 2, 2);

  // 6. Ringed coconut/sago palm bark
  const barkC = document.createElement('canvas');
  barkC.width = 256;
  barkC.height = 512;
  const bCtx = barkC.getContext('2d')!;
  const randB = seededRand(55);
  bCtx.fillStyle = '#75583E';
  bCtx.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y += 20) {
    bCtx.fillStyle = '#533C29';
    bCtx.fillRect(0, y, 256, 4);
    bCtx.fillStyle = 'rgba(182,152,118,0.38)';
    bCtx.fillRect(0, y + 4, 256, 3);
    for (let k = 0; k < 24; k++) {
      bCtx.fillStyle = `rgba(50,35,20,${0.12 + randB() * 0.18})`;
      bCtx.fillRect(randB() * 256, y + 6 + randB() * 12, 2, 6);
    }
  }
  const bark = register(new THREE.CanvasTexture(barkC), 1, 2);

  // 7. Mossy volcanic basalt stone
  const stoneC = document.createElement('canvas');
  stoneC.width = 256;
  stoneC.height = 256;
  const stCtx = stoneC.getContext('2d')!;
  const randSt = seededRand(66);
  stCtx.fillStyle = '#6B6760';
  stCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const pick = randSt();
    stCtx.fillStyle =
      pick > 0.86
        ? 'rgba(78,118,52,0.45)'
        : pick > 0.45
        ? 'rgba(130,126,118,0.35)'
        : 'rgba(54,51,46,0.4)';
    stCtx.beginPath();
    stCtx.arc(randSt() * 256, randSt() * 256, 2 + randSt() * 6, 0, Math.PI * 2);
    stCtx.fill();
  }
  const stone = register(new THREE.CanvasTexture(stoneC), 1, 1);

  // 8. Woven Pandan offering mat
  const matC = document.createElement('canvas');
  matC.width = 256;
  matC.height = 256;
  const mCtx = matC.getContext('2d')!;
  mCtx.fillStyle = '#E6D3A3';
  mCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 16) {
      mCtx.fillStyle = ((x + y) / 16) % 2 === 0 ? '#D4B97B' : '#EFE0B8';
      mCtx.fillRect(x, y, 16, 16);
    }
  }
  mCtx.strokeStyle = '#991B1B';
  mCtx.lineWidth = 10;
  mCtx.strokeRect(10, 10, 236, 236);
  const wovenMat = register(new THREE.CanvasTexture(matC), 1, 1);

  // 9. Underwater caustic light web
  const cauC = document.createElement('canvas');
  cauC.width = 256;
  cauC.height = 256;
  const cCtx = cauC.getContext('2d')!;
  cCtx.clearRect(0, 0, 256, 256);
  cCtx.strokeStyle = 'rgba(205, 252, 255, 0.52)';
  cCtx.lineWidth = 3;
  const randC = seededRand(77);
  for (let i = 0; i < 24; i++) {
    cCtx.beginPath();
    cCtx.ellipse(
      randC() * 256,
      randC() * 256,
      20 + randC() * 34,
      14 + randC() * 26,
      randC() * Math.PI,
      0,
      Math.PI * 2
    );
    cCtx.stroke();
  }
  const caustic = register(new THREE.CanvasTexture(cauC), 2, 2);

  // 10. Water ripple sheen
  const wrC = document.createElement('canvas');
  wrC.width = 256;
  wrC.height = 256;
  const wrCtx = wrC.getContext('2d')!;
  wrCtx.fillStyle = '#0E7490';
  wrCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    wrCtx.strokeStyle = 'rgba(224,242,254,0.34)';
    wrCtx.lineWidth = 2;
    wrCtx.beginPath();
    for (let x = 0; x <= 256; x += 8) {
      const yy = y + Math.sin(x * 0.098 + y * 0.06) * 4;
      if (x === 0) wrCtx.moveTo(x, yy);
      else wrCtx.lineTo(x, yy);
    }
    wrCtx.stroke();
  }
  const waterRipple = register(new THREE.CanvasTexture(wrC), 2, 2);

  // 11. Warm wood desk
  const dC = document.createElement('canvas');
  dC.width = 512;
  dC.height = 512;
  const dCtx = dC.getContext('2d')!;
  const randD = seededRand(88);
  dCtx.fillStyle = '#5B3E28';
  dCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const sh = 68 + Math.sin(y * 0.07) * 14 + randD() * 8;
    dCtx.fillStyle = `rgb(${sh + 24}, ${sh - 2}, ${sh - 24})`;
    dCtx.fillRect(0, y, 512, 3);
  }
  const woodDesk = register(new THREE.CanvasTexture(dC), 3, 3);

  return {
    wood,
    thatch,
    janur,
    grass,
    sand,
    bark,
    stone,
    wovenMat,
    caustic,
    waterRipple,
    woodDesk,
    dispose: () => created.forEach((t) => t.dispose()),
  };
}

function createBookPageTexture(sceneSpec: ArSceneSpec): THREE.CanvasTexture {
  const w = 1024;
  const h = 720;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F8F4EA';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w / 2, h / 2, 160, w / 2, h / 2, 580);
  grad.addColorStop(0, 'rgba(255,252,245,0.45)');
  grad.addColorStop(1, 'rgba(176,158,128,0.34)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const gutter = ctx.createLinearGradient(w / 2 - 44, 0, w / 2 + 44, 0);
  gutter.addColorStop(0, 'rgba(55,40,24,0)');
  gutter.addColorStop(0.5, 'rgba(55,40,24,0.22)');
  gutter.addColorStop(1, 'rgba(55,40,24,0)');
  ctx.fillStyle = gutter;
  ctx.fillRect(w / 2 - 44, 0, 88, h);

  ctx.strokeStyle = '#C9BCA3';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  const mx = w / 2 - 230;
  const my = h / 2 - 196;
  const mw = 460;
  const mh = 392;

  ctx.strokeStyle = sceneSpec.accentHex;
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 10]);
  ctx.strokeRect(mx, my, mw, mh);
  ctx.setLineDash([]);

  const bLen = 46;
  ctx.strokeStyle = '#1C1917';
  ctx.lineWidth = 10;
  const corners = [
    [mx - 12, my - 12, 1, 1],
    [mx + mw + 12, my - 12, -1, 1],
    [mx - 12, my + mh + 12, 1, -1],
    [mx + mw + 12, my + mh + 12, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * bLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * bLen, cy);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(120, 53, 15, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 158, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#44403C';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('EKOLOGI BUDAYA SASI • NEGERI IHA', 56, 72);
  ctx.textAlign = 'right';
  ctx.fillText(`HALAMAN ${sceneSpec.bookPage} • MARKER AR`, w - 56, 72);

  ctx.fillStyle = 'rgba(68, 64, 60, 0.34)';
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(58, 128 + i * 28, i % 4 === 3 ? 115 : 178, 6);
    ctx.fillRect(w - 236, 128 + i * 28, i % 3 === 2 ? 124 : 178, 6);
  }

  ctx.fillStyle = '#1C1917';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${sceneSpec.markerCode}  •  ${sceneSpec.shortLabel.toUpperCase()}`, w / 2, h - 52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Helper: Curved feathered palm tree (used in Baileo, Janur, Sungai)
function buildRealisticPalm(
  tex: TexturePack,
  height: number,
  curveX: number,
  curveZ: number,
  frondCount: number,
  hasJanurBand: boolean
): { palm: THREE.Group; crown: THREE.Group; ribbons: THREE.Mesh[] } {
  const palm = new THREE.Group();
  const ribbons: THREE.Mesh[] = [];

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(curveX * 0.45, height * 0.38, curveZ * 0.45),
    new THREE.Vector3(curveX * 0.88, height * 0.72, curveZ * 0.88),
    new THREE.Vector3(curveX, height, curveZ),
  ]);

  const trunkGeo = new THREE.TubeGeometry(curve, 18, 0.068, 10, false);
  // Subtle natural taper along trunk vertices
  const pos = trunkGeo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = Math.max(0, Math.min(1, v.y / height));
    const center = curve.getPoint(t);
    const scale = 1.28 - t * 0.5;
    v.x = center.x + (v.x - center.x) * scale;
    v.z = center.z + (v.z - center.z) * scale;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  trunkGeo.computeVertexNormals();

  const trunkMat = new THREE.MeshStandardMaterial({
    map: tex.bark,
    bumpMap: tex.bark,
    bumpScale: 0.025,
    roughness: 0.9,
    metalness: 0,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  palm.add(trunk);

  // Optional woven Janur Sasi collar & fluttering ribbons
  if (hasJanurBand) {
    const bandPt = curve.getPoint(0.42);
    const janurMat = new THREE.MeshStandardMaterial({
      map: tex.janur,
      color: '#FDE047',
      roughness: 0.5,
      metalness: 0.05,
      emissive: '#854D0E',
      emissiveIntensity: 0.14,
      side: THREE.DoubleSide,
    });
    const collar = new THREE.Group();
    collar.position.copy(bandPt);

    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.112, 0.15, 16), janurMat);
    collar.add(wrap);

    const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.085, 0.036), janurMat);
    bar1.position.z = 0.11;
    bar1.rotation.z = Math.PI / 4;
    bar1.castShadow = true;
    collar.add(bar1);

    const bar2 = bar1.clone();
    bar2.rotation.z = -Math.PI / 4;
    collar.add(bar2);

    // Pleated dangling ribbons around trunk
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.PlaneGeometry(0.055, 0.34), janurMat);
      rib.position.set(Math.cos(ang) * 0.125, -0.22, Math.sin(ang) * 0.125);
      rib.rotation.y = -ang + Math.PI / 2;
      rib.userData = { phase: r * 1.1, baseRotX: 0.12 };
      ribbons.push(rib);
      collar.add(rib);
    }
    palm.add(collar);
  }

  // Arched feathered crown with multiple curved leaflets & coconuts
  const crown = new THREE.Group();
  crown.position.set(curveX, height, curveZ);

  const nutMat = new THREE.MeshStandardMaterial({ color: '#5A7A2D', roughness: 0.55, metalness: 0 });
  for (let c = 0; c < 4; c++) {
    const a = (c / 4) * Math.PI * 2;
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), nutMat);
    nut.position.set(Math.cos(a) * 0.09, -0.06, Math.sin(a) * 0.09);
    nut.castShadow = true;
    crown.add(nut);
  }

  const spineMat = new THREE.MeshStandardMaterial({ color: '#4D7C0F', roughness: 0.8 });
  const leafMatA = new THREE.MeshStandardMaterial({
    color: '#22662F',
    roughness: 0.72,
    side: THREE.DoubleSide,
  });
  const leafMatB = new THREE.MeshStandardMaterial({
    color: '#2E7D32',
    roughness: 0.75,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < frondCount; i++) {
    const holder = new THREE.Group();
    const ang = (i / frondCount) * Math.PI * 2 + (i % 2) * 0.18;
    const droop = i % 2 === 0 ? 0.28 : 0.05;
    holder.rotation.y = ang;
    holder.rotation.x = droop;

    const len = 0.88 + (i % 3) * 0.09;
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.22, len * 0.42),
      new THREE.Vector3(0, 0.08, len * 0.82),
      new THREE.Vector3(0, -0.22, len),
    ]);
    const spine = new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 8, 0.014, 5, false), spineMat);
    holder.add(spine);

    for (let l = 1; l <= 7; l++) {
      const lt = l / 8;
      const pt = spineCurve.getPoint(lt);
      const bladeLen = 0.24 * (1 - Math.abs(lt - 0.45) * 1.15);
      for (const side of [-1, 1]) {
        const blade = new THREE.Mesh(
          new THREE.PlaneGeometry(bladeLen, 0.068),
          (l + i) % 2 === 0 ? leafMatA : leafMatB
        );
        blade.position.set(pt.x + side * bladeLen * 0.48, pt.y - 0.02, pt.z);
        blade.rotation.y = side * -0.35;
        blade.rotation.x = 0.35;
        blade.rotation.z = side * -0.25;
        blade.castShadow = true;
        holder.add(blade);
      }
    }
    crown.add(holder);
  }
  palm.add(crown);

  return { palm, crown, ribbons };
}

// Helper: Lush tropical fern & flower cluster
function buildFernClump(x: number, y: number, z: number, scale = 1, hasFlower = false): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const fMat = new THREE.MeshStandardMaterial({ color: '#1F6B36', roughness: 0.78, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 4), fMat);
    const a = (i / 6) * Math.PI * 2;
    leaf.position.set(Math.cos(a) * 0.08, 0.09, Math.sin(a) * 0.08);
    leaf.rotation.z = Math.cos(a) * -0.75;
    leaf.rotation.x = Math.sin(a) * 0.75;
    leaf.castShadow = true;
    g.add(leaf);
  }
  if (hasFlower) {
    const fl = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.048, 0),
      new THREE.MeshStandardMaterial({ color: '#E11D48', roughness: 0.45 })
    );
    fl.position.set(0.04, 0.19, 0.04);
    g.add(fl);
  }
  return g;
}

// Helper: Articulated lifelike Maluku adat figure
function buildAdatFigure(cfg: {
  x: number;
  z: number;
  robeColor: string;
  sarongColor: string;
  sashColor: string;
  headwrapColor: string;
  height: number;
  isMarinyo?: boolean;
}): { fig: THREE.Group; rightArm: THREE.Group } {
  const fig = new THREE.Group();
  fig.position.set(cfg.x, 0.18, cfg.z);

  const skinMat = new THREE.MeshStandardMaterial({ color: '#B07B56', roughness: 0.68 });
  const sarongMat = new THREE.MeshStandardMaterial({ color: cfg.sarongColor, roughness: 0.82 });
  const robeMat = new THREE.MeshStandardMaterial({ color: cfg.robeColor, roughness: 0.72 });
  const sashMat = new THREE.MeshStandardMaterial({ color: cfg.sashColor, roughness: 0.45, metalness: 0.22 });
  const wrapMat = new THREE.MeshStandardMaterial({ color: cfg.headwrapColor, roughness: 0.65 });

  // Lower woven sarong
  const sarong = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.112, cfg.height * 0.56, 16), sarongMat);
  sarong.position.y = cfg.height * 0.28;
  sarong.castShadow = true;
  fig.add(sarong);

  // Decorative gold waist belt / selendang
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 20), sashMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = cfg.height * 0.55;
  fig.add(belt);

  // Upper traditional baju cele / tunic
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, cfg.height * 0.44, 16), robeMat);
  torso.position.y = cfg.height * 0.76;
  torso.castShadow = true;
  fig.add(torso);

  // Diagonal ceremonial sash
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.014, 6, 18), sashMat);
  sash.position.y = cfg.height * 0.76;
  sash.rotation.y = Math.PI / 2;
  sash.rotation.x = 0.68;
  fig.add(sash);

  // Left & Right articulated arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.092, cfg.height * 0.9, 0);
  const lSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.16, 8), robeMat);
  lSleeve.position.y = -0.075;
  leftArm.add(lSleeve);
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), skinMat);
  lHand.position.y = -0.16;
  leftArm.add(lHand);
  leftArm.rotation.z = 0.14;
  fig.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.092, cfg.height * 0.9, 0);
  const rSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.16, 8), robeMat);
  rSleeve.position.y = -0.075;
  rightArm.add(rSleeve);
  const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), skinMat);
  rHand.position.y = -0.16;
  rightArm.add(rHand);
  rightArm.rotation.z = -0.14;

  if (cfg.isMarinyo) {
    rightArm.rotation.x = -1.25;
    rightArm.rotation.z = 0.25;
    // Detailed ribbed spiral Tahuri conch shell
    const conchGroup = new THREE.Group();
    conchGroup.position.set(0, -0.17, 0.06);
    const conchMat = new THREE.MeshStandardMaterial({
      color: '#FEF3C7',
      roughness: 0.28,
      metalness: 0.12,
    });
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.18, 12), conchMat);
    spire.rotation.x = Math.PI / 2;
    conchGroup.add(spire);
    const lip = new THREE.Mesh(
      new THREE.TorusGeometry(0.046, 0.014, 8, 14),
      new THREE.MeshStandardMaterial({ color: '#D97706', roughness: 0.4 })
    );
    lip.position.z = -0.06;
    conchGroup.add(lip);
    rightArm.add(conchGroup);
  }
  fig.add(rightArm);

  // Head + traditional Destar / Lenso headwrap
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.04, 10), skinMat);
  neck.position.y = cfg.height + 0.01;
  fig.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), skinMat);
  head.position.y = cfg.height + 0.075;
  head.castShadow = true;
  fig.add(head);

  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.072, 0.044, 16), wrapMat);
  wrap.position.y = cfg.height + 0.11;
  fig.add(wrap);

  const knot = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.055, 6), wrapMat);
  knot.position.set(0.045, cfg.height + 0.138, 0.02);
  knot.rotation.z = -0.6;
  fig.add(knot);

  return { fig, rightArm };
}

function buildBaileoMiniature(tex: TexturePack): AnimatedRig {
  const group = new THREE.Group();

  // Multi-tiered stone & grass diorama base sitting flush on y=0
  const stoneMat = new THREE.MeshStandardMaterial({ map: tex.stone, bumpMap: tex.stone, bumpScale: 0.02, roughness: 0.92 });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 1.98, 0.14, 48), stoneMat);
  plinth.position.y = 0.07;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.87, 0.035, 12, 64),
    new THREE.MeshStandardMaterial({ color: '#78350F', roughness: 0.5, metalness: 0.2 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.14;
  group.add(rim);

  const lawn = new THREE.Mesh(
    new THREE.CylinderGeometry(1.76, 1.8, 0.05, 48),
    new THREE.MeshStandardMaterial({ map: tex.grass, bumpMap: tex.grass, bumpScale: 0.015, roughness: 0.94 })
  );
  lawn.position.y = 0.16;
  lawn.receiveShadow = true;
  group.add(lawn);

  // Curved stone pathway leading from Marinyo to Baileo stairs
  for (let i = 0; i < 4; i++) {
    const pStone = new THREE.Mesh(new THREE.CylinderGeometry(0.16 - i * 0.01, 0.18, 0.03, 9), stoneMat);
    pStone.scale.set(1.35, 1, 0.85);
    pStone.position.set(Math.sin(i * 0.5) * 0.04, 0.185, 0.42 + i * 0.26);
    pStone.receiveShadow = true;
    group.add(pStone);
  }

  // Baileo timber & thatch materials
  const woodMat = new THREE.MeshStandardMaterial({ map: tex.wood, bumpMap: tex.wood, bumpScale: 0.02, roughness: 0.74 });
  const darkWood = new THREE.MeshStandardMaterial({ color: '#4A2C16', roughness: 0.78 });
  const thatchMat = new THREE.MeshStandardMaterial({
    map: tex.thatch,
    bumpMap: tex.thatch,
    bumpScale: 0.04,
    roughness: 0.95,
  });

  // Stone foundation piers
  for (const ix of [-0.74, 0, 0.74]) {
    for (const iz of [-0.82, 0.08]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.22), stoneMat);
      pier.position.set(ix, 0.26, iz);
      pier.castShadow = true;
      group.add(pier);
    }
  }

  // Raised timber deck with trim
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.1, 1.18), woodMat);
  deck.position.set(0, 0.39, -0.37);
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  // Carved front wooden staircase with side handrails
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.068, 0.14), darkWood);
    step.position.set(0, 0.2 + s * 0.072, 0.36 - s * 0.08);
    step.castShadow = true;
    group.add(step);
  }
  for (const sx of [-0.27, 0.27]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.42), darkWood);
    rail.position.set(sx, 0.48, 0.28);
    rail.rotation.x = 0.55;
    group.add(rail);
  }

  // Woven Pandan Ceremonial Mat + Tifa drum + Brass Offering Bowl on deck
  const mat = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.012, 0.58),
    new THREE.MeshStandardMaterial({ map: tex.wovenMat, roughness: 0.9 })
  );
  mat.position.set(0, 0.448, -0.38);
  group.add(mat);

  const tifa = new THREE.Group();
  tifa.position.set(-0.56, 0.44, -0.18);
  const tifaBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.065, 0.26, 14),
    darkWood
  );
  tifaBody.position.y = 0.13;
  tifaBody.castShadow = true;
  tifa.add(tifaBody);
  const tifaHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.092, 0.092, 0.018, 14),
    new THREE.MeshStandardMaterial({ color: '#F5E6CA', roughness: 0.85 })
  );
  tifaHead.position.y = 0.26;
  tifa.add(tifaHead);
  group.add(tifa);

  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.055, 0.08, 18),
    new THREE.MeshStandardMaterial({ color: '#D97706', roughness: 0.3, metalness: 0.72 })
  );
  bowl.position.set(0.02, 0.49, -0.38);
  group.add(bowl);

  // Carved pillars
  const pillarCoords = [
    [-0.8, -0.88],
    [0, -0.88],
    [0.8, -0.88],
    [-0.8, 0.12],
    [0.8, 0.12],
  ];
  for (const [px, pz] of pillarCoords) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.76, 12), darkWood);
    p.position.set(px, 0.82, pz);
    p.castShadow = true;
    group.add(p);
    // Decorative brass band ring on pillars
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.063, 0.009, 6, 14),
      new THREE.MeshStandardMaterial({ color: '#F59E0B', roughness: 0.3, metalness: 0.7 })
    );
    band.rotation.x = Math.PI / 2;
    band.position.set(px, 1.08, pz);
    group.add(band);
  }

  // Low timber balustrade + lattice spindles
  const backBar = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.055, 0.055), darkWood);
  backBar.position.set(0, 0.68, -0.88);
  group.add(backBar);
  for (let sp = -0.64; sp <= 0.64; sp += 0.21) {
    const spind = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 6), woodMat);
    spind.position.set(sp, 0.56, -0.88);
    group.add(spind);
  }

  // Double-eaved pitched Rumbia Thatch Roof
  const roofLower = new THREE.Mesh(new THREE.ConeGeometry(1.42, 0.52, 4), thatchMat);
  roofLower.rotation.y = Math.PI / 4;
  roofLower.scale.set(1.26, 1, 0.94);
  roofLower.position.set(0, 1.44, -0.38);
  roofLower.castShadow = true;
  roofLower.receiveShadow = true;
  group.add(roofLower);

  const roofUpper = new THREE.Mesh(new THREE.ConeGeometry(1.06, 0.62, 4), thatchMat);
  roofUpper.rotation.y = Math.PI / 4;
  roofUpper.scale.set(1.28, 1, 0.88);
  roofUpper.position.set(0, 1.72, -0.38);
  roofUpper.castShadow = true;
  group.add(roofUpper);

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.085, 0.12), darkWood);
  ridge.position.set(0, 2.0, -0.38);
  group.add(ridge);

  for (const sx of [-0.66, 0.66]) {
    const finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.24, 6),
      new THREE.MeshStandardMaterial({ color: '#B45309', roughness: 0.45, metalness: 0.4 })
    );
    finial.position.set(sx, 2.1, -0.38);
    group.add(finial);
  }

  // 2 swaying glowing hanging Pelita lanterns
  const lanterns: THREE.Group[] = [];
  for (const lx of [-0.52, 0.52]) {
    const lg = new THREE.Group();
    lg.position.set(lx, 1.2, 0.02);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.14, 5), darkWood);
    cord.position.y = -0.07;
    lg.add(cord);
    const glass = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshStandardMaterial({
        color: '#FEF08A',
        emissive: '#F59E0B',
        emissiveIntensity: 1.4,
        roughness: 0.2,
      })
    );
    glass.position.y = -0.17;
    lg.add(glass);
    lanterns.push(lg);
    group.add(lg);
  }

  const warmPoint = new THREE.PointLight('#FBBF24', 1.4, 3.6);
  warmPoint.position.set(0, 1.0, -0.05);
  group.add(warmPoint);

  // 5 Articulated Adat Figures
  const figureRefs: { fig: THREE.Group; rightArm: THREE.Group }[] = [];
  const figSpecs = [
    { x: 0.02, z: 0.88, robeColor: '#991B1B', sarongColor: '#1E293B', sashColor: '#FACC15', headwrapColor: '#B91C1C', height: 0.46, isMarinyo: true },
    { x: -0.48, z: 0.72, robeColor: '#1E3A5F', sarongColor: '#7C2D12', sashColor: '#F1F5F9', headwrapColor: '#1E3A5F', height: 0.48 },
    { x: 0.48, z: 0.72, robeColor: '#14532D', sarongColor: '#451A03', sashColor: '#FDE047', headwrapColor: '#7F1D1D', height: 0.48 },
    { x: -0.92, z: 0.36, robeColor: '#374151', sarongColor: '#78350F', sashColor: '#F59E0B', headwrapColor: '#991B1B', height: 0.44 },
    { x: 0.92, z: 0.36, robeColor: '#374151', sarongColor: '#78350F', sashColor: '#F59E0B', headwrapColor: '#991B1B', height: 0.44 },
  ];
  for (const sp of figSpecs) {
    const f = buildAdatFigure(sp);
    figureRefs.push(f);
    group.add(f.fig);
  }

  // Two curved ringed coconut palms framing Baileo
  const palmLeft = buildRealisticPalm(tex, 1.65, -0.22, 0.14, 8, true);
  palmLeft.palm.position.set(-1.32, 0.17, -0.35);
  group.add(palmLeft.palm);

  const palmRight = buildRealisticPalm(tex, 1.52, 0.25, 0.1, 7, false);
  palmRight.palm.position.set(1.36, 0.17, -0.48);
  group.add(palmRight.palm);

  // Tropical fern & hibiscus clusters
  group.add(buildFernClump(-1.12, 0.18, 0.72, 1.0, true));
  group.add(buildFernClump(1.14, 0.18, 0.75, 0.95, true));
  group.add(buildFernClump(-1.26, 0.18, 0.12, 0.85, false));
  group.add(buildFernClump(1.24, 0.18, 0.08, 0.9, false));

  // Expanding Tahuri Acoustic Sound Wave Rings
  const soundRings: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: '#F59E0B',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const rMesh = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.185, 36), rMat);
    rMesh.position.set(0.13, 0.72, 1.08);
    rMesh.rotation.x = -0.2;
    soundRings.push(rMesh);
    group.add(rMesh);
  }

  // Two animated circling white Maluku seabirds overhead
  const birds: THREE.Group[] = [];
  const birdMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 2; i++) {
    const bird = new THREE.Group();
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.07), birdMat);
    lw.position.x = -0.11;
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.07), birdMat);
    rw.position.x = 0.11;
    bird.add(lw, rw);
    bird.userData = { lw, rw, r: 1.15 + i * 0.35, h: 2.38 + i * 0.25, speed: 0.65 - i * 0.12, off: i * Math.PI };
    birds.push(bird);
    group.add(bird);
  }

  // Floating sunlit golden motes
  const motes: THREE.Mesh[] = [];
  const moteMat = new THREE.MeshBasicMaterial({ color: '#FEF08A', transparent: true, opacity: 0.65 });
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), moteMat);
    m.userData = { a: (i / 12) * Math.PI * 2, r: 0.6 + (i % 4) * 0.3, y: 0.55 + (i % 3) * 0.45 };
    motes.push(m);
    group.add(m);
  }

  return {
    group,
    update(t: number, _dt: number, isSpeaking: boolean) {
      palmLeft.crown.rotation.z = Math.sin(t * 1.1) * 0.055;
      palmRight.crown.rotation.z = Math.cos(t * 0.95) * 0.055;
      palmLeft.ribbons.forEach((rb) => {
        rb.rotation.x = rb.userData.baseRotX + Math.sin(t * 2.4 + rb.userData.phase) * 0.18;
      });

      lanterns.forEach((lg, idx) => {
        lg.rotation.z = Math.sin(t * 1.6 + idx * 1.4) * 0.07;
      });
      warmPoint.intensity = 1.3 + Math.sin(t * 4.5) * 0.16;

      figureRefs.forEach((fr, idx) => {
        fr.fig.rotation.z = Math.sin(t * 1.4 + idx * 1.2) * (idx === 0 && isSpeaking ? 0.07 : 0.025);
        if (idx === 0) {
          fr.rightArm.rotation.x = isSpeaking ? -1.48 + Math.sin(t * 4.5) * 0.08 : -1.2;
        }
      });

      soundRings.forEach((rm, idx) => {
        const mat = rm.material as THREE.MeshBasicMaterial;
        if (isSpeaking) {
          const p = (t * 1.25 + idx * 0.25) % 1;
          rm.scale.setScalar(0.55 + p * 4.4);
          mat.opacity = (1 - p) * 0.88;
        } else if (idx === 0) {
          const p = (t * 0.32) % 1;
          rm.scale.setScalar(0.55 + p * 2.0);
          mat.opacity = (1 - p) * 0.24;
        } else {
          mat.opacity = 0;
        }
      });

      birds.forEach((b) => {
        const d = b.userData;
        const a = t * d.speed + d.off;
        b.position.set(Math.cos(a) * d.r, d.h + Math.sin(t * 1.7 + d.off) * 0.08, Math.sin(a) * d.r);
        b.rotation.y = -a + Math.PI / 2;
        const flap = Math.sin(t * 5.8 + d.off) * 0.45;
        d.lw.rotation.z = flap;
        d.rw.rotation.z = -flap;
      });

      motes.forEach((m) => {
        const d = m.userData;
        const a = d.a + t * 0.22;
        m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 1.2 + d.a) * 0.14, Math.sin(a) * d.r);
      });
    },
  };
}

function buildJanurMiniature(tex: TexturePack): AnimatedRig {
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.92 });
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(1.68, 1.84, 0.18, 42),
    new THREE.MeshStandardMaterial({ color: '#4E3924', roughness: 0.95 })
  );
  soil.position.y = 0.09;
  soil.receiveShadow = true;
  group.add(soil);

  const grassTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.62, 1.66, 0.06, 42),
    new THREE.MeshStandardMaterial({ map: tex.grass, bumpMap: tex.grass, bumpScale: 0.02, roughness: 0.94 })
  );
  grassTop.position.y = 0.2;
  grassTop.receiveShadow = true;
  group.add(grassTop);

  // Hero curved Coconut Palm with prominent woven Janur Sasi sign
  const heroPalm = buildRealisticPalm(tex, 1.98, 0.22, -0.05, 9, true);
  heroPalm.palm.position.set(0, 0.22, 0);
  group.add(heroPalm.palm);

  // Multi-branch Clove Tree (Cengkih) with dense crimson flower buds
  const cloveTree = new THREE.Group();
  cloveTree.position.set(0.92, 0.22, 0.34);
  const barkMat = new THREE.MeshStandardMaterial({ map: tex.bark, roughness: 0.9 });
  const cTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.56, 10), barkMat);
  cTrunk.position.y = 0.28;
  cTrunk.castShadow = true;
  cloveTree.add(cTrunk);

  const foliageA = new THREE.MeshStandardMaterial({ color: '#14532D', roughness: 0.8 });
  const foliageB = new THREE.MeshStandardMaterial({ color: '#1F6B36', roughness: 0.78 });
  const budMat = new THREE.MeshStandardMaterial({ color: '#DC2626', roughness: 0.38 });
  const crownOffsets = [
    [0, 0.72, 0, 0.34],
    [-0.22, 0.62, 0.14, 0.24],
    [0.24, 0.6, -0.1, 0.23],
    [0.08, 0.88, 0.08, 0.22],
  ];
  for (let i = 0; i < crownOffsets.length; i++) {
    const [cx, cy, cz, cr] = crownOffsets[i];
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(cr, 1), i % 2 === 0 ? foliageA : foliageB);
    puff.position.set(cx, cy, cz);
    puff.castShadow = true;
    cloveTree.add(puff);
  }
  for (let b = 0; b < 18; b++) {
    const a = (b / 18) * Math.PI * 2;
    const rad = 0.26 + (b % 3) * 0.09;
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), budMat);
    bud.position.set(Math.cos(a) * rad, 0.58 + (b % 4) * 0.11, Math.sin(a) * rad);
    cloveTree.add(bud);
  }
  group.add(cloveTree);

  // Heroic split Nutmeg (Pala) displaying crimson Fuli lattice over glossy seed
  const palaPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.18, 16),
    new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.75 })
  );
  palaPedestal.position.set(-0.88, 0.31, 0.44);
  palaPedestal.castShadow = true;
  group.add(palaPedestal);

  const palaGroup = new THREE.Group();
  palaGroup.position.set(-0.88, 0.72, 0.44);
  const pericarpMat = new THREE.MeshStandardMaterial({
    color: '#E5AA3C',
    roughness: 0.58,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 18, 0, Math.PI * 1.48), pericarpMat);
  shell.castShadow = true;
  palaGroup.add(shell);

  const seed = new THREE.Mesh(
    new THREE.SphereGeometry(0.148, 20, 16),
    new THREE.MeshStandardMaterial({ color: '#3E2212', roughness: 0.28, metalness: 0.12 })
  );
  palaGroup.add(seed);

  const fuli = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.136, 0.022, 48, 8, 2, 3),
    new THREE.MeshStandardMaterial({ color: '#C81E1E', roughness: 0.42 })
  );
  palaGroup.add(fuli);
  group.add(palaGroup);

  // Volcanic rocks & tropical ferns
  const rPositions = [
    [-0.45, 0.26, -0.58, 0.22],
    [0.52, 0.24, -0.68, 0.18],
    [-1.12, 0.25, -0.22, 0.19],
  ];
  for (const [rx, ry, rz, rs] of rPositions) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 1), stoneMat);
    r.position.set(rx, ry, rz);
    r.scale.set(1.2, 0.7, 1);
    r.castShadow = true;
    group.add(r);
  }
  group.add(buildFernClump(-0.35, 0.22, 0.85, 1.05, true));
  group.add(buildFernClump(0.54, 0.22, 0.88, 0.92, true));
  group.add(buildFernClump(-1.24, 0.22, 0.12, 0.88, false));

  // Two animated fluttering Maluku Butterflies
  const butterflies: THREE.Group[] = [];
  const wingCols = ['#FACC15', '#38BDF8'];
  for (let i = 0; i < 2; i++) {
    const bf = new THREE.Group();
    const wm = new THREE.MeshStandardMaterial({ color: wingCols[i], roughness: 0.4, side: THREE.DoubleSide });
    const lw = new THREE.Mesh(new THREE.CircleGeometry(0.068, 6), wm);
    lw.position.x = -0.05;
    const rw = new THREE.Mesh(new THREE.CircleGeometry(0.068, 6), wm);
    rw.position.x = 0.05;
    bf.add(lw, rw);
    bf.userData = { lw, rw, off: i * Math.PI, r: 0.78 + i * 0.22, y: 1.1 + i * 0.28 };
    butterflies.push(bf);
    group.add(bf);
  }

  return {
    group,
    update(t: number) {
      heroPalm.crown.rotation.z = Math.sin(t * 1.15) * 0.055;
      heroPalm.crown.rotation.x = Math.cos(t * 0.82) * 0.04;
      heroPalm.ribbons.forEach((rb) => {
        rb.rotation.x = rb.userData.baseRotX + Math.sin(t * 2.8 + rb.userData.phase) * 0.24;
      });
      palaGroup.rotation.y = t * 0.7;
      palaGroup.position.y = 0.72 + Math.sin(t * 1.7) * 0.05;
      cloveTree.rotation.z = Math.sin(t * 1.05) * 0.025;
      butterflies.forEach((bf) => {
        const d = bf.userData;
        const a = t * 0.9 + d.off;
        bf.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 3.1 + d.off) * 0.14, Math.sin(a) * d.r);
        bf.rotation.y = -a + Math.PI / 2;
        const flap = Math.sin(t * 14 + d.off) * 0.95;
        d.lw.rotation.y = flap;
        d.rw.rotation.y = -flap;
      });
    },
  };
}

function buildLautMiniature(tex: TexturePack): AnimatedRig {
  const group = new THREE.Group();

  // Sandy coral seabed with gentle texture
  const sand = new THREE.Mesh(
    new THREE.CylinderGeometry(1.76, 1.9, 0.2, 48),
    new THREE.MeshStandardMaterial({ map: tex.sand, bumpMap: tex.sand, bumpScale: 0.02, roughness: 0.95 })
  );
  sand.position.y = 0.1;
  sand.receiveShadow = true;
  group.add(sand);

  // Animated underwater sunlight caustic layer resting on seabed
  const causticLayer = new THREE.Mesh(
    new THREE.CircleGeometry(1.7, 42),
    new THREE.MeshBasicMaterial({
      map: tex.caustic,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  causticLayer.rotation.x = -Math.PI / 2;
  causticLayer.position.y = 0.21;
  group.add(causticLayer);

  // Translucent seawater column
  const waterCol = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.72, 1.12, 48, 1, false),
    new THREE.MeshPhysicalMaterial({
      color: '#0891B2',
      roughness: 0.14,
      metalness: 0,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    })
  );
  waterCol.position.y = 0.76;
  group.add(waterCol);

  // Rippling translucent water surface cap
  const waterTop = new THREE.Mesh(
    new THREE.CircleGeometry(1.71, 48),
    new THREE.MeshPhysicalMaterial({
      map: tex.waterRipple,
      color: '#22D3EE',
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  waterTop.rotation.x = -Math.PI / 2;
  waterTop.position.y = 1.32;
  group.add(waterTop);

  // Reef rock terrace
  const rockMat = new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.92 });
  const mound = new THREE.Mesh(new THREE.SphereGeometry(0.7, 18, 14), rockMat);
  mound.scale.set(1.3, 0.44, 0.95);
  mound.position.set(-0.24, 0.26, -0.28);
  group.add(mound);

  // Brain corals
  const brainA = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.24, 2),
    new THREE.MeshStandardMaterial({ color: '#F59E0B', roughness: 0.85 })
  );
  brainA.position.set(-0.56, 0.44, -0.18);
  group.add(brainA);

  const brainB = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.18, 1),
    new THREE.MeshStandardMaterial({ color: '#10B981', roughness: 0.82 })
  );
  brainB.position.set(-0.18, 0.42, -0.62);
  group.add(brainB);

  // Multi-branch staghorn corals
  const stagMat = new THREE.MeshStandardMaterial({ color: '#FB7185', roughness: 0.6 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.048, 0.46, 8), stagMat);
    br.position.set(0.42 + Math.cos(a) * 0.16, 0.42, -0.32 + Math.sin(a) * 0.16);
    br.rotation.z = Math.cos(a) * 0.44;
    br.rotation.x = Math.sin(a) * 0.44;
    group.add(br);
  }

  // Swaying purple Gorgonian sea fan
  const seaFan = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 16, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: '#A855F7', roughness: 0.65, side: THREE.DoubleSide })
  );
  seaFan.position.set(0.75, 0.24, 0.22);
  seaFan.rotation.y = -0.5;
  group.add(seaFan);

  // Sea star & textured Teripang (sea cucumber)
  const star = new THREE.Group();
  star.position.set(-0.92, 0.22, 0.56);
  const starMat = new THREE.MeshStandardMaterial({ color: '#EA580C', roughness: 0.6 });
  for (let s = 0; s < 5; s++) {
    const arm = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 5), starMat);
    const a = (s / 5) * Math.PI * 2;
    arm.rotation.z = Math.PI / 2;
    arm.rotation.y = a;
    arm.position.set(Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08);
    star.add(arm);
  }
  group.add(star);

  const teripang = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.06, 0.3, 6, 12),
    new THREE.MeshStandardMaterial({ color: '#3F3F46', roughness: 0.88 })
  );
  teripang.rotation.z = Math.PI / 2;
  teripang.rotation.y = 0.6;
  teripang.position.set(0.68, 0.25, 0.72);
  group.add(teripang);

  // Swaying seagrass meadow
  const blades: THREE.Mesh[] = [];
  const grassMat = new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.78, side: THREE.DoubleSide });
  for (let i = 0; i < 16; i++) {
    const bl = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.5), grassMat);
    const a = (i / 16) * Math.PI * 2;
    bl.position.set(Math.cos(a) * (1.02 + (i % 2) * 0.18), 0.42, Math.sin(a) * (0.94 + (i % 2) * 0.16));
    bl.rotation.y = a;
    bl.userData = { p: i * 0.6 };
    blades.push(bl);
    group.add(bl);
  }

  // Hero rotating pearly conical Kerang Lola (Trochus niloticus)
  const lola = new THREE.Group();
  lola.position.set(-0.02, 0.64, 0.38);
  const pearlMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.18, metalness: 0.35 });
  const redStripeMat = new THREE.MeshStandardMaterial({ color: '#B91C1C', roughness: 0.38 });
  const lolaCone = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.38, 22), pearlMat);
  lola.add(lolaCone);
  for (let r = 0; r < 3; r++) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.2 - r * 0.055, 0.022, 8, 22), redStripeMat);
    band.rotation.x = Math.PI / 2;
    band.rotation.y = 0.24;
    band.position.y = -0.1 + r * 0.095;
    lola.add(band);
  }
  group.add(lola);

  // 8 animated schooling reef fish with wagging tails
  const fishes: THREE.Group[] = [];
  const fCols = ['#FACC15', '#38BDF8', '#FB7185', '#FDE047', '#34D399', '#F97316', '#E879F9', '#60A5FA'];
  for (let i = 0; i < 8; i++) {
    const fish = new THREE.Group();
    const fm = new THREE.MeshStandardMaterial({ color: fCols[i], roughness: 0.3, metalness: 0.15 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 8), fm);
    body.scale.set(1.55, 0.85, 0.42);
    fish.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.11, 4), fm);
    tail.rotation.z = Math.PI / 2;
    tail.position.x = -0.145;
    fish.add(tail);
    fish.userData = {
      tail,
      r: 0.65 + (i % 3) * 0.28,
      speed: 0.62 + (i % 4) * 0.16,
      off: (i / 8) * Math.PI * 2,
      y: 0.56 + (i % 3) * 0.2,
    };
    fishes.push(fish);
    group.add(fish);
  }

  // Rising air bubbles
  const bubbles: THREE.Mesh[] = [];
  const bubMat = new THREE.MeshPhysicalMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.65, roughness: 0.05 });
  for (let i = 0; i < 12; i++) {
    const bb = new THREE.Mesh(new THREE.SphereGeometry(0.02 + (i % 3) * 0.01, 8, 8), bubMat);
    bb.userData = { x: (Math.sin(i * 2.1) * 0.72), z: (Math.cos(i * 1.9) * 0.62), off: i / 12, sp: 0.26 + (i % 3) * 0.08 };
    bubbles.push(bb);
    group.add(bb);
  }

  // Detailed Traditional Maluku Sema-Sema Outrigger Canoe
  const canoe = new THREE.Group();
  canoe.position.set(0, 1.35, -0.08);
  const hullMat = new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.68 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.15, 0.24), hullMat);
  hull.castShadow = true;
  canoe.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 6), hullMat);
  bow.rotation.z = -Math.PI / 2;
  bow.position.x = 0.7;
  canoe.add(bow);
  const stern = bow.clone();
  stern.rotation.z = Math.PI / 2;
  stern.position.x = -0.7;
  canoe.add(stern);

  // Woven canopy awning
  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.42, 12, 1, true, 0, Math.PI),
    new THREE.MeshStandardMaterial({ map: tex.thatch, side: THREE.DoubleSide, roughness: 0.9 })
  );
  canopy.rotation.z = Math.PI / 2;
  canopy.position.set(-0.08, 0.12, 0);
  canoe.add(canopy);

  const bambooMat = new THREE.MeshStandardMaterial({ color: '#D6B86A', roughness: 0.72 });
  for (const sx of [-0.28, 0.28]) {
    const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.84, 6), bambooMat);
    cross.rotation.x = Math.PI / 2;
    cross.position.set(sx, 0.02, 0.28);
    canoe.add(cross);
  }
  const floatBar = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1.12, 8), bambooMat);
  floatBar.rotation.z = Math.PI / 2;
  floatBar.position.set(0, -0.01, 0.68);
  canoe.add(floatBar);
  group.add(canoe);

  return {
    group,
    update(t: number) {
      tex.caustic.offset.set(t * 0.06, Math.sin(t * 0.2) * 0.05);
      tex.waterRipple.offset.set(t * 0.08, t * 0.04);
      lola.rotation.y = t * 0.85;
      lola.position.y = 0.64 + Math.sin(t * 2) * 0.04;
      seaFan.rotation.z = Math.sin(t * 1.9) * 0.12;
      canoe.position.y = 1.35 + Math.sin(t * 1.5) * 0.04;
      canoe.rotation.z = Math.sin(t * 1.1) * 0.045;
      canoe.rotation.x = Math.cos(t * 0.9) * 0.035;
      blades.forEach((b) => {
        b.rotation.z = Math.sin(t * 2.1 + b.userData.p) * 0.15;
      });
      fishes.forEach((f) => {
        const d = f.userData;
        const a = t * d.speed + d.off;
        f.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 2.6 + d.off) * 0.045, Math.sin(a) * d.r);
        f.rotation.y = -a + Math.PI / 2;
        d.tail.rotation.y = Math.sin(t * 11 + d.off) * 0.45;
      });
      bubbles.forEach((bb) => {
        const d = bb.userData;
        const p = (t * d.sp + d.off) % 1;
        bb.position.set(d.x + Math.sin(t * 2 + d.off * 6) * 0.04, 0.24 + p * 1.04, d.z);
      });
    },
  };
}

function buildSungaiMiniature(tex: TexturePack): AnimatedRig {
  const group = new THREE.Group();

  const bankMat = new THREE.MeshStandardMaterial({ map: tex.grass, bumpMap: tex.grass, bumpScale: 0.02, roughness: 0.94 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.76, 1.9, 0.18, 48), bankMat);
  base.position.y = 0.09;
  base.receiveShadow = true;
  group.add(base);

  // Flowing emerald river channel with animated ripple texture
  const river = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.09, 3.35),
    new THREE.MeshPhysicalMaterial({
      map: tex.waterRipple,
      color: '#0D9488',
      roughness: 0.1,
      metalness: 0.06,
      transparent: true,
      opacity: 0.86,
    })
  );
  river.position.set(0, 0.18, 0);
  river.rotation.y = 0.22;
  group.add(river);

  // Woven Bamboo Footbridge arching over the river
  const bridge = new THREE.Group();
  bridge.position.set(0.02, 0.26, 0.05);
  bridge.rotation.y = 0.22;
  const bambooMat = new THREE.MeshStandardMaterial({ color: '#C6A358', roughness: 0.72 });
  for (let p = -5; p <= 5; p++) {
    const px = p * 0.115;
    const archY = Math.cos((p / 5) * Math.PI * 0.45) * 0.16;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.032, 0.44), bambooMat);
    plank.position.set(px, archY, 0);
    plank.castShadow = true;
    bridge.add(plank);
  }
  for (const sz of [-0.21, 0.21]) {
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 6), bambooMat);
    postL.position.set(-0.56, 0.14, sz);
    const postR = postL.clone();
    postR.position.x = 0.56;
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.24, 6), bambooMat);
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 0.31, sz);
    bridge.add(postL, postR, rail);
  }
  group.add(bridge);

  // Mossy volcanic boulders
  const stoneMat = new THREE.MeshStandardMaterial({ map: tex.stone, bumpMap: tex.stone, bumpScale: 0.03, roughness: 0.92 });
  const rCoords = [
    [-0.84, 0.28, -0.78, 0.32],
    [0.86, 0.26, -0.45, 0.28],
    [-0.74, 0.24, 0.76, 0.24],
    [0.72, 0.26, 0.86, 0.29],
    [0.52, 0.22, -1.04, 0.2],
  ];
  for (const [rx, ry, rz, rs] of rCoords) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 1), stoneMat);
    r.position.set(rx, ry, rz);
    r.scale.set(1.22, 0.72, 1);
    r.castShadow = true;
    group.add(r);
  }

  // Five tall realistic curved Sago palms
  const sagoPalms: ReturnType<typeof buildRealisticPalm>[] = [];
  const palmSpots = [
    [-1.15, -0.26, 1.56, 0.2, 0.08],
    [1.14, -0.14, 1.44, -0.2, 0.06],
    [-1.04, 0.8, 1.18, 0.16, -0.05],
    [1.06, 0.78, 1.26, -0.16, -0.06],
    [-0.88, -1.02, 1.32, 0.14, 0.12],
  ];
  for (const [px, pz, h, cx, cz] of palmSpots) {
    const p = buildRealisticPalm(tex, h, cx, cz, 7, false);
    p.palm.position.set(px, 0.18, pz);
    sagoPalms.push(p);
    group.add(p.palm);
  }

  // Streamside ferns & tropical ginger flowers
  group.add(buildFernClump(-0.62, 0.19, 0.56, 0.95, true));
  group.add(buildFernClump(0.68, 0.19, -0.58, 0.95, true));
  group.add(buildFernClump(-0.74, 0.19, -0.52, 0.85, false));
  group.add(buildFernClump(0.64, 0.19, 0.48, 0.85, false));

  // 8 animated gleaming freshwater fish swimming along river
  const fishList: THREE.Mesh[] = [];
  const fMat = new THREE.MeshStandardMaterial({ color: '#FDE047', roughness: 0.35, metalness: 0.2 });
  for (let i = 0; i < 8; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), fMat);
    f.scale.set(0.62, 0.72, 1.95);
    f.userData = { lane: ((i % 4) - 1.5) * 0.18, off: i / 8, sp: 0.28 + (i % 3) * 0.06 };
    fishList.push(f);
    group.add(f);
  }

  // 2 skimming iridescent dragonflies hovering over water
  const dFlies: THREE.Group[] = [];
  for (let i = 0; i < 2; i++) {
    const df = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.006, 0.16, 6),
      new THREE.MeshStandardMaterial({ color: '#06B6D4', metalness: 0.6, roughness: 0.25 })
    );
    body.rotation.x = Math.PI / 2;
    df.add(body);
    const wm = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.75, side: THREE.DoubleSide });
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.032), wm);
    lw.position.x = -0.07;
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.032), wm);
    rw.position.x = 0.07;
    df.add(lw, rw);
    df.userData = { lw, rw, off: i * Math.PI };
    dFlies.push(df);
    group.add(df);
  }

  return {
    group,
    update(t: number) {
      tex.waterRipple.offset.set(0, -t * 0.18);
      sagoPalms.forEach((p, idx) => {
        p.crown.rotation.z = Math.sin(t * 1.15 + idx) * 0.055;
        p.crown.rotation.x = Math.cos(t * 0.8 + idx) * 0.035;
      });
      fishList.forEach((f) => {
        const d = f.userData;
        const p = (((t * d.sp + d.off) % 1) * 2.8) - 1.4;
        f.position.set(d.lane + Math.sin(p * 2) * 0.05 + p * 0.22, 0.23, p);
      });
      dFlies.forEach((df) => {
        const d = df.userData;
        const a = t * 1.2 + d.off;
        df.position.set(Math.sin(a) * 0.42, 0.72 + Math.sin(t * 3.4 + d.off) * 0.1, Math.cos(a * 0.7) * 0.65);
        df.rotation.y = a;
        const fl = Math.sin(t * 28) * 0.4;
        d.lw.rotation.z = fl;
        d.rw.rotation.z = -fl;
      });
    },
  };
}

function buildRigById(id: ArSceneId, tex: TexturePack): AnimatedRig {
  switch (id) {
    case 'baileo':
      return buildBaileoMiniature(tex);
    case 'janur':
      return buildJanurMiniature(tex);
    case 'laut':
      return buildLautMiniature(tex);
    case 'sungai':
      return buildSungaiMiniature(tex);
  }
}

interface ArStudioViewProps {
  onOpenBookPage: (pageNum: number) => void;
}

export function ArStudioView({ onOpenBookPage }: ArStudioViewProps) {
  const [sceneId, setSceneId] = useState<ArSceneId>('baileo');
  const [viewMode, setViewMode] = useState<ViewMode>('desk');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [markerLocked, setMarkerLocked] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showArVsVr, setShowArVsVr] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isSpeakingRef = useRef(false);
  const scanScaleRef = useRef(1);
  const sceneIdRef = useRef<ArSceneId>('baileo');

  const apiRef = useRef<{
    setScene: (id: ArSceneId) => void;
    setViewMode: (m: ViewMode) => void;
    resetView: () => void;
    triggerPop: () => void;
  } | null>(null);

  const currentScene = AR_SCENES.find((s) => s.id === sceneId) || AR_SCENES[0];

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 560;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const softwareGl = isSoftwareWebGL(renderer.getContext());
    renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !softwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#EAE2D3');

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    const tex = createProceduralTextures();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0.25, 3.15, 4.95);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.72, 0);
    controls.enableDamping = !softwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.3;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;
    controls.update();

    const stopAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', stopAutoRotate);

    // Warm Maluku Morning Sun + Sky Bounce + Crisp Rim Light
    const hemi = new THREE.HemisphereLight('#FFF8EC', '#5E4E38', 0.92);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight('#FFF5DC', 2.25);
    sun.position.set(4.8, 7.6, 5.2);
    if (!softwareGl) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 22;
      const d = 4.6;
      sun.shadow.camera.left = -d;
      sun.shadow.camera.right = d;
      sun.shadow.camera.top = d;
      sun.shadow.camera.bottom = -d;
      sun.shadow.bias = -0.0004;
    }
    scene.add(sun);

    const rim = new THREE.DirectionalLight('#93C5FD', 0.78);
    rim.position.set(-4.8, 4.2, -5.0);
    scene.add(rim);

    // Virtual Wood Desk + Open Hardcover Printed Book Base
    const deskGroup = new THREE.Group();
    const deskPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshStandardMaterial({ map: tex.woodDesk, roughness: 0.78 })
    );
    deskPlane.rotation.x = -Math.PI / 2;
    deskPlane.position.y = -0.14;
    deskPlane.receiveShadow = true;
    deskGroup.add(deskPlane);

    const coverBoard = new THREE.Mesh(
      new THREE.BoxGeometry(5.84, 0.08, 4.14),
      new THREE.MeshStandardMaterial({ color: '#14532D', roughness: 0.65 })
    );
    coverBoard.position.y = -0.1;
    coverBoard.receiveShadow = true;
    deskGroup.add(coverBoard);

    const pageBlock = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.06, 3.94),
      new THREE.MeshStandardMaterial({ color: '#E8DFCC', roughness: 0.9 })
    );
    pageBlock.position.y = -0.03;
    deskGroup.add(pageBlock);

    let activePageTex = createBookPageTexture(AR_SCENES[0]);
    const pageTopMat = new THREE.MeshStandardMaterial({ map: activePageTex, roughness: 0.88 });
    const pageTop = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.94), pageTopMat);
    pageTop.rotation.x = -Math.PI / 2;
    pageTop.position.y = 0.002;
    pageTop.receiveShadow = true;
    deskGroup.add(pageTop);

    scene.add(deskGroup);

    const anchor = new THREE.Group();
    scene.add(anchor);

    let activeRig = buildRigById(sceneIdRef.current, tex);
    anchor.add(activeRig.group);

    function swapScene(nextId: ArSceneId) {
      sceneIdRef.current = nextId;
      anchor.remove(activeRig.group);
      activeRig.group.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
      activeRig = buildRigById(nextId, tex);
      anchor.add(activeRig.group);

      const spec = AR_SCENES.find((s) => s.id === nextId) || AR_SCENES[0];
      activePageTex.dispose();
      activePageTex = createBookPageTexture(spec);
      pageTopMat.map = activePageTex;
      pageTopMat.needsUpdate = true;

      scanScaleRef.current = 0.05;
    }

    function applyViewMode(mode: ViewMode) {
      if (mode === 'camera') {
        scene.background = null;
        deskGroup.visible = false;
        renderer.setClearAlpha(0);
      } else {
        scene.background = new THREE.Color('#EAE2D3');
        deskGroup.visible = true;
        renderer.setClearAlpha(1);
      }
    }

    apiRef.current = {
      setScene: swapScene,
      setViewMode: applyViewMode,
      resetView: () => {
        camera.position.set(0.25, 3.15, 4.95);
        controls.target.set(0, 0.72, 0);
        controls.autoRotate = true;
        controls.update();
      },
      triggerPop: () => {
        scanScaleRef.current = 0.05;
      },
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let alive = true;
    let elapsed = 0;

    const tick = () => {
      if (!alive) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      if (scanScaleRef.current < 1) {
        scanScaleRef.current = Math.min(1, scanScaleRef.current + dt * 2.5);
        const s = 1 - Math.pow(1 - scanScaleRef.current, 3);
        anchor.scale.setScalar(s);
      }

      activeRig.update(elapsed, dt, isSpeakingRef.current);
      controls.update();
      renderer.render(scene, camera);

      if (softwareGl) {
        rafId = window.setTimeout(() => {
          if (alive) rafId = requestAnimationFrame(tick);
        }, 32) as unknown as number;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      clearTimeout(rafId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', stopAutoRotate);
      controls.dispose();
      activePageTex.dispose();
      tex.dispose();
      envTex.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
      renderer.dispose();
      apiRef.current = null;
    };
  }, []);

  const stopAudio = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const handleSelectScene = (id: ArSceneId) => {
    setSceneId(id);
    stopAudio();
    apiRef.current?.setScene(id);
    setMarkerLocked(true);
    playChime('click');
  };

  const handleToggleCamera = async (next: ViewMode) => {
    setCameraError(null);
    if (next === 'desk') {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setViewMode('desk');
      apiRef.current?.setViewMode('desk');
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Perangkat ini tidak menyediakan akses kamera. Mode Meja Buku Virtual tetap aktif.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setViewMode('camera');
      apiRef.current?.setViewMode('camera');
      handleRunScan();
    } catch {
      setCameraError('Izin kamera belum diberikan atau tidak tersedia. Menampilkan mode Meja Buku Virtual.');
      setViewMode('desk');
      apiRef.current?.setViewMode('desk');
    }
  };

  const handleRunScan = () => {
    setIsScanning(true);
    setMarkerLocked(false);
    playChime('click');
    window.setTimeout(() => {
      setIsScanning(false);
      setMarkerLocked(true);
      apiRef.current?.triggerPop();
      playChime('good');
    }, 1500);
  };

  const handlePlayTitah = () => {
    if (isSpeaking) {
      stopAudio();
      return;
    }
    setIsSpeaking(true);
    playTahuriCall();

    window.setTimeout(() => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(currentScene.titahText);
        utter.lang = 'id-ID';
        utter.rate = 0.94;
        utter.pitch = 0.96;
        utter.onend = () => setIsSpeaking(false);
        utter.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utter);
      } else {
        globalThis.setTimeout(() => setIsSpeaking(false), 5500);
      }
    }, 900);
  };

  return (
    <div className="bg-[#FBF9F5] min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Compact Editorial Header */}
      <div className="border-b border-[#DDD6C7] bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-[11px] font-ui font-semibold uppercase tracking-[0.2em] text-[#78350F]">
              Realitas Tertambah (AR) • Laboratorium Digital Sasi
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
              {currentScene.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowArVsVr((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#1C1917]/25 bg-[#FBF9F5] hover:bg-white text-[#1C1917] text-xs font-ui font-semibold transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              Apa Beda AR vs VR?
            </button>
            <button
              onClick={() => onOpenBookPage(currentScene.bookPage)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#14532D] hover:bg-[#0F3F22] text-[#FBF9F5] text-xs font-ui font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Buka Marker Hal. {currentScene.bookPage}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable AR vs VR Explainer */}
      {showArVsVr && (
        <div className="border-b border-[#DDD6C7] bg-[#EFE9DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 relative">
            <button
              onClick={() => setShowArVsVr(false)}
              aria-label="Tutup penjelasan AR dan VR"
              className="absolute right-4 top-4 p-1.5 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pr-8">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1C1917] mb-1.5">
                  AR (Realitas Tertambah)
                </h2>
                <p className="font-serif text-sm text-[#44403C] leading-relaxed">
                  Mencampurkan objek 3D, animasi, dan suara digital ke atas dunia nyata secara langsung melalui layar smartphone atau tablet. Anda tetap melihat lingkungan dan buku fisik di sekitar Anda.
                </p>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#1C1917] mb-1.5">
                  VR (Virtual Reality)
                </h2>
                <p className="font-serif text-sm text-[#44403C] leading-relaxed">
                  Memasukkan pengguna sepenuhnya ke dunia maya menggunakan kacamata tertutup sehingga lingkungan nyata di sekitar tidak lagi terlihat.
                </p>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#14532D] mb-1.5">
                  3 Langkah Cara Kerja Proyek Ini
                </h2>
                <ol className="font-serif text-sm text-[#44403C] space-y-1">
                  <li><strong>1. Arahkan Kamera:</strong> Nyalakan mode kamera nyata atau meja buku virtual.</li>
                  <li><strong>2. Layar Memproses:</strong> Tekan Pindai Marker untuk mengenali kode halaman buku.</li>
                  <li><strong>3. Objek 3D Muncul:</strong> Miniatur hidup prosesi adat sasi berdiri lengkap dengan suara Titah Marinyo.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Unobstructed 3D AR Viewport */}
      <div className="relative flex-1 min-h-[560px] sm:min-h-[620px] overflow-hidden bg-[#EAE2D3]">
        <video
          ref={videoRef}
          playsInline
          muted
          autoPlay
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            viewMode === 'camera' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />

        <div ref={mountRef} className="absolute inset-0 w-full h-full" />

        {isScanning && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 border-2 border-[#F59E0B] bg-black/10">
              <div className="absolute left-0 right-0 h-1 bg-[#F59E0B] anim-ar-scan" />
              <div className="absolute -top-8 left-0 right-0 text-center">
                <span className="inline-block bg-[#1C1917] text-[#FBF9F5] px-3 py-1 text-xs font-ui font-semibold tracking-wider">
                  MEMINDAI {currentScene.markerCode}...
                </span>
              </div>
            </div>
          </div>
        )}

        {cameraError && (
          <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-sm z-20 bg-[#FEF2F2] border border-[#DC2626]/40 text-[#7F1D1D] px-4 py-2.5 text-xs font-ui shadow-md flex items-start justify-between gap-3">
            <span>{cameraError}</span>
            <button onClick={() => setCameraError(null)} className="shrink-0 cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="pointer-events-none absolute top-4 left-4 z-10 hidden sm:block">
          {!cameraError && (
            <div className="bg-[#1C1917]/85 text-[#FBF9F5] px-3.5 py-2 border border-white/15">
              <p className="text-[11px] font-ui font-semibold tracking-wider uppercase text-[#FCD34D]">
                {markerLocked ? `Marker Terkunci: ${currentScene.markerCode}` : 'Memproses Penanda...'}
              </p>
              <p className="text-[11px] font-ui text-[#E7E5E4]">
                Geser untuk memutar • Gulir untuk memperbesar • {currentScene.subtitleTag}
              </p>
            </div>
          )}
        </div>

        {/* Single Collapsible Bottom Dock — solid/rgba surface, NO backdrop-blur */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-5 z-20 w-[calc(100%-2rem)] max-w-4xl">
          <div className="bg-[#1C1917]/95 text-[#FBF9F5] border border-[#44403C] shadow-2xl">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <Layers className="w-4 h-4 text-[#FCD34D] shrink-0" />
                <span className="text-xs font-ui font-semibold truncate">
                  Panel Kendali AR • {currentScene.shortLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePlayTitah}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-ui font-semibold transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white'
                      : 'bg-[#D97706] hover:bg-[#B45309] text-white'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {isSpeaking ? 'Hentikan Titah' : 'Tahuri & Titah'}
                </button>
                <button
                  onClick={() => setDockOpen((o) => !o)}
                  aria-label="Tutup atau buka panel kendali"
                  className="p-1.5 hover:bg-white/10 text-[#E7E5E4] cursor-pointer"
                >
                  {dockOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {dockOpen && (
              <div className="p-3.5 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {AR_SCENES.map((spec) => {
                    const active = spec.id === sceneId;
                    return (
                      <button
                        key={spec.id}
                        onClick={() => handleSelectScene(spec.id)}
                        className={`text-left px-3 py-2 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F5F1E8] text-[#1C1917] border-[#FCD34D]'
                            : 'bg-white/5 text-[#E7E5E4] border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div className="text-[11px] font-ui font-bold truncate">{spec.shortLabel}</div>
                        <div
                          className={`text-[10px] font-ui ${
                            active ? 'text-[#57534E]' : 'text-[#A8A29E]'
                          }`}
                        >
                          Hal. {spec.bookPage} • {spec.markerCode}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleToggleCamera('desk')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-ui font-semibold border cursor-pointer transition-colors ${
                        viewMode === 'desk'
                          ? 'bg-[#14532D] border-[#22C55E]/40 text-white'
                          : 'bg-transparent border-white/20 text-[#D6D3D1] hover:bg-white/10'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Meja Buku Virtual
                    </button>
                    <button
                      onClick={() => handleToggleCamera('camera')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-ui font-semibold border cursor-pointer transition-colors ${
                        viewMode === 'camera'
                          ? 'bg-[#1E3A5F] border-[#60A5FA]/40 text-white'
                          : 'bg-transparent border-white/20 text-[#D6D3D1] hover:bg-white/10'
                      }`}
                    >
                      {viewMode === 'camera' ? (
                        <CameraOff className="w-3.5 h-3.5" />
                      ) : (
                        <Camera className="w-3.5 h-3.5" />
                      )}
                      {viewMode === 'camera' ? 'Kamera Aktif' : 'Arahkan Kamera'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRunScan}
                      disabled={isScanning}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-ui font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white border border-white/20 cursor-pointer"
                    >
                      <ScanLine className="w-3.5 h-3.5" />
                      {isScanning ? 'Memproses...' : 'Pindai Marker'}
                    </button>
                    <button
                      onClick={() => apiRef.current?.resetView()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-ui font-semibold bg-transparent hover:bg-white/10 text-[#D6D3D1] border border-white/15 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Sudut
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Narrative Caption Bar */}
      <div className="border-t border-[#DDD6C7] bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="font-display text-lg font-bold text-[#1C1917] mb-1">
              Narasi Objek 3D & Konteks Ekologis
            </h2>
            <p className="font-serif text-[15px] text-[#44403C] leading-relaxed">
              {currentScene.summary}
            </p>
          </div>
          <div className="bg-[#F5F1E8] border border-[#DDD6C7] p-4">
            <p className="text-[11px] font-ui font-semibold uppercase tracking-wider text-[#78350F] mb-1">
              Transkrip Titah Marinyo
            </p>
            <p className="font-serif italic text-sm text-[#292524] leading-relaxed">
              “{currentScene.titahText}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
