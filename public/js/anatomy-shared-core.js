// =========================================================================
// Unified 3D Anatomy Shared Resource & Direct-Touch Motion Core
// Shared across: Main Atlas Engine (Skeletal/Muscular/Nervous/Integrated),
// Bone Extraction Studio, and Full 11-System Human Anatomy Atlas
// =========================================================================
(function () {
  'use strict';

  const _tmpOffset = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpRight = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpUp = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpNormalMat = typeof THREE !== 'undefined' ? new THREE.Matrix3() : null;
  const _tmpVecA = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpNormA = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;

  function clampTargetAndRadius(targetVec, radiusVal, minD, maxD, bounds) {
    const b = bounds || { x: 0.65, y: 1.15, z: 0.55 };
    targetVec.x = THREE.MathUtils.clamp(targetVec.x, -b.x, b.x);
    targetVec.y = THREE.MathUtils.clamp(targetVec.y, -b.y, b.y);
    targetVec.z = THREE.MathUtils.clamp(targetVec.z, -b.z, b.z);
    return THREE.MathUtils.clamp(radiusVal, minD, maxD);
  }

  // Unified 1:1 Pointer-Events Camera Controller (Mouse + Touch + Pinch + Pan)
  class DirectOrbitController {
    constructor(cam, domEl, opts) {
      const options = opts || {};
      this.camera = cam;
      this.domElement = domEl;
      this.onInteractStart = options.onInteractStart || null;
      this.onChange = options.onChange || null;
      this.onTap = options.onTap || null;
      this.onLatencySample = options.onLatencySample || null;

      this.target = options.target ? options.target.clone() : new THREE.Vector3(0, 0.04, 0);
      this.minDistance = options.minDistance !== undefined ? options.minDistance : 0.35;
      this.maxDistance = options.maxDistance !== undefined ? options.maxDistance : 5.5;
      this.minPolarAngle = options.minPolarAngle !== undefined ? options.minPolarAngle : 0.06;
      this.maxPolarAngle = options.maxPolarAngle !== undefined ? options.maxPolarAngle : Math.PI - 0.06;
      this.targetBounds = options.targetBounds || { x: 0.65, y: 1.15, z: 0.55 };
      this.rotScaleMultiplier = options.rotScaleMultiplier || 2.35;

      this.theta = 0;
      this.phi = Math.PI / 2;
      this.radius = 2.6;

      this.velTheta = 0;
      this.velPhi = 0;
      this.lastMoveTime = 0;
      this.activePointers = new Map();
      this.mode = 'none'; // 'none' | 'rotate' | 'pan' | 'pinch'
      this.prevSingle = { x: 0, y: 0 };
      this.tapCandidate = { active: false, pointerId: -1, startX: 0, startY: 0, startTime: 0, maxDist: 0 };
      this.prevPinchDist = 0;
      this.prevPinchMid = { x: 0, y: 0 };
      this.lastLatencyMs = 2;

      this.syncFromCamera();
      this._bindEvents();
    }

    syncFromCamera() {
      const offset = _tmpOffset || new THREE.Vector3();
      offset.copy(this.camera.position).sub(this.target);
      this.radius = clampTargetAndRadius(
        this.target,
        offset.length() || 2.6,
        this.minDistance,
        this.maxDistance,
        this.targetBounds
      );
      this.theta = Math.atan2(offset.x, offset.z);
      const cosPhi = THREE.MathUtils.clamp(offset.y / this.radius, -1, 1);
      this.phi = THREE.MathUtils.clamp(Math.acos(cosPhi), this.minPolarAngle, this.maxPolarAngle);
      this.applyCamera();
    }

    applyCamera() {
      const sinPhiRadius = this.radius * Math.sin(this.phi);
      this.camera.position.set(
        this.target.x + sinPhiRadius * Math.sin(this.theta),
        this.target.y + this.radius * Math.cos(this.phi),
        this.target.z + sinPhiRadius * Math.cos(this.theta)
      );
      this.camera.lookAt(this.target);
    }

    stopInertia() {
      this.velTheta = 0;
      this.velPhi = 0;
    }

    isDragging() {
      return this.activePointers.size > 0;
    }

    hasInertia() {
      return Math.abs(this.velTheta) > 0.004 || Math.abs(this.velPhi) > 0.004;
    }

    step(dt, autoRotate, autoRotateSpeed) {
      let moved = false;

      if (this.activePointers.size === 0) {
        if (this.hasInertia()) {
          this.theta += this.velTheta * dt;
          this.phi = THREE.MathUtils.clamp(
            this.phi + this.velPhi * dt,
            this.minPolarAngle,
            this.maxPolarAngle
          );
          const decay = Math.exp(-8.5 * dt);
          this.velTheta *= decay;
          this.velPhi *= decay;
          if (!this.hasInertia()) this.stopInertia();
          moved = true;
        } else if (autoRotate) {
          this.theta += (autoRotateSpeed || 0.65) * dt;
          moved = true;
        }
      }

      if (moved) {
        this.applyCamera();
      }
      return moved;
    }

    update() {
      // Compatibility hook for legacy callers expecting OrbitControls.update() after tweening target/position
      this.syncFromCamera();
      return false;
    }

    _getTwoPointers() {
      const iter = this.activePointers.values();
      return [iter.next().value, iter.next().value];
    }

    _panByPixels(dx, dy, viewportMinDim) {
      const panFactor = (this.radius * 1.15) / viewportMinDim;
      const right = _tmpRight || new THREE.Vector3();
      const up = _tmpUp || new THREE.Vector3();
      this.camera.matrixWorld.extractBasis(right, up, _tmpOffset || new THREE.Vector3());
      this.target.addScaledVector(right, -dx * panFactor);
      this.target.addScaledVector(up, dy * panFactor);
      clampTargetAndRadius(this.target, this.radius, this.minDistance, this.maxDistance, this.targetBounds);
    }

    _bindEvents() {
      const dom = this.domElement;
      dom.style.touchAction = 'none';

      this._onPointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0 && e.button !== 2 && e.pointerType === 'mouse') return;
        this.stopInertia();
        if (this.onInteractStart) this.onInteractStart(e);

        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (dom.setPointerCapture) {
          try { dom.setPointerCapture(e.pointerId); } catch (_) {}
        }

        if (this.activePointers.size === 1) {
          this.prevSingle.x = e.clientX;
          this.prevSingle.y = e.clientY;
          this.lastMoveTime = performance.now();
          this.mode = (e.pointerType === 'mouse' && (e.button === 2 || e.shiftKey)) ? 'pan' : 'rotate';
          this.tapCandidate = {
            active: e.button !== 2,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startTime: performance.now(),
            maxDist: 0
          };
        } else if (this.activePointers.size === 2) {
          this.mode = 'pinch';
          this.tapCandidate.active = false;
          const [p1, p2] = this._getTwoPointers();
          this.prevPinchDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          this.prevPinchMid.x = (p1.x + p2.x) * 0.5;
          this.prevPinchMid.y = (p1.y + p2.y) * 0.5;
        }
      };

      this._onPointerMove = (e) => {
        const entry = this.activePointers.get(e.pointerId);
        if (!entry) return;
        entry.x = e.clientX;
        entry.y = e.clientY;

        const now = performance.now();

        if (this.activePointers.size === 1) {
          const dx = e.clientX - this.prevSingle.x;
          const dy = e.clientY - this.prevSingle.y;
          this.prevSingle.x = e.clientX;
          this.prevSingle.y = e.clientY;

          if (this.tapCandidate.active && e.pointerId === this.tapCandidate.pointerId) {
            const distFromStart = Math.hypot(e.clientX - this.tapCandidate.startX, e.clientY - this.tapCandidate.startY);
            if (distFromStart > this.tapCandidate.maxDist) this.tapCandidate.maxDist = distFromStart;
          }

          if (dx === 0 && dy === 0) return;

          const minDim = Math.max(280, Math.min(dom.clientWidth || window.innerWidth, dom.clientHeight || window.innerHeight));

          if (this.mode === 'pan') {
            this._panByPixels(dx, dy, minDim);
            this.stopInertia();
          } else {
            const rotScale = (this.rotScaleMultiplier * Math.PI) / minDim;
            const dTheta = -dx * rotScale;
            const dPhi = -dy * rotScale;

            this.theta += dTheta;
            this.phi = THREE.MathUtils.clamp(this.phi + dPhi, this.minPolarAngle, this.maxPolarAngle);

            const dt = Math.max(0.004, Math.min(0.05, (now - this.lastMoveTime) / 1000));
            const instVelTheta = THREE.MathUtils.clamp(dTheta / dt, -14, 14);
            const instVelPhi = THREE.MathUtils.clamp(dPhi / dt, -10, 10);
            this.velTheta = this.velTheta * 0.35 + instVelTheta * 0.65;
            this.velPhi = this.velPhi * 0.35 + instVelPhi * 0.65;
            this.lastMoveTime = now;
          }

          this.applyCamera();
          if (this.onChange) this.onChange();
        } else if (this.activePointers.size >= 2) {
          this.stopInertia();
          const [p1, p2] = this._getTwoPointers();
          const currDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          const midX = (p1.x + p2.x) * 0.5;
          const midY = (p1.y + p2.y) * 0.5;

          const zoomRatio = this.prevPinchDist / currDist;
          this.radius = clampTargetAndRadius(this.target, this.radius * zoomRatio, this.minDistance, this.maxDistance, this.targetBounds);

          const mdx = midX - this.prevPinchMid.x;
          const mdy = midY - this.prevPinchMid.y;
          const minDim = Math.max(280, Math.min(dom.clientWidth || window.innerWidth, dom.clientHeight || window.innerHeight));
          this._panByPixels(mdx, mdy, minDim);

          this.prevPinchDist = currDist;
          this.prevPinchMid.x = midX;
          this.prevPinchMid.y = midY;

          this.applyCamera();
          if (this.onChange) this.onChange();
        }
      };

      const finishPointer = (e, isCancel) => {
        if (!this.activePointers.has(e.pointerId)) return;
        this.activePointers.delete(e.pointerId);
        if (dom.releasePointerCapture) {
          try { dom.releasePointerCapture(e.pointerId); } catch (_) {}
        }

        const now = performance.now();

        if (!isCancel && this.activePointers.size === 0 && this.tapCandidate.active && e.pointerId === this.tapCandidate.pointerId) {
          const tapDuration = now - this.tapCandidate.startTime;
          this.lastLatencyMs = Math.max(1, Math.round(tapDuration));
          if (this.onLatencySample) this.onLatencySample(this.lastLatencyMs);
          if (this.tapCandidate.maxDist <= 7 && tapDuration <= 380) {
            this.stopInertia();
            if (this.onTap) this.onTap(e);
            this.tapCandidate.active = false;
            return;
          }
        }
        this.tapCandidate.active = false;

        if (this.activePointers.size === 1) {
          const remaining = this.activePointers.values().next().value;
          this.prevSingle.x = remaining.x;
          this.prevSingle.y = remaining.y;
          this.mode = 'rotate';
          this.stopInertia();
        } else if (this.activePointers.size === 0) {
          this.mode = 'none';
          if (now - this.lastMoveTime > 55) {
            this.stopInertia();
          }
          if (this.onChange) this.onChange();
        }
      };

      this._onWheel = (e) => {
        e.preventDefault();
        this.stopInertia();
        if (this.onInteractStart) this.onInteractStart(e);
        const scale = e.deltaY > 0 ? 1.1 : 0.9;
        this.radius = clampTargetAndRadius(this.target, this.radius * scale, this.minDistance, this.maxDistance, this.targetBounds);
        this.applyCamera();
        if (this.onChange) this.onChange();
      };

      this._onContextMenu = (e) => e.preventDefault();

      this._onWindowBlur = () => {
        this.activePointers.clear();
        this.stopInertia();
        this.mode = 'none';
        this.tapCandidate.active = false;
      };

      dom.addEventListener('pointerdown', this._onPointerDown);
      dom.addEventListener('pointermove', this._onPointerMove);
      dom.addEventListener('pointerup', (e) => finishPointer(e, false));
      dom.addEventListener('pointercancel', (e) => finishPointer(e, true));
      dom.addEventListener('wheel', this._onWheel, { passive: false });
      dom.addEventListener('contextmenu', this._onContextMenu);
      window.addEventListener('blur', this._onWindowBlur);
    }

    dispose() {
      const dom = this.domElement;
      if (dom) {
        dom.removeEventListener('pointerdown', this._onPointerDown);
        dom.removeEventListener('pointermove', this._onPointerMove);
        dom.removeEventListener('wheel', this._onWheel);
        dom.removeEventListener('contextmenu', this._onContextMenu);
      }
      window.removeEventListener('blur', this._onWindowBlur);
    }
  }

  // Shared GLTF + DRACO Loader & Cross-Module GLB Cache
  let sharedGltfLoader = null;
  let sharedDracoLoader = null;
  const sharedGlbCache = new Map(); // url -> Promise<THREE.Group>
  const sharedMaterialPool = new Map();

  function getGltfLoader() {
    if (sharedGltfLoader) return sharedGltfLoader;
    if (typeof THREE === 'undefined' || !THREE.GLTFLoader) return null;
    sharedGltfLoader = new THREE.GLTFLoader();
    if (THREE.DRACOLoader) {
      sharedDracoLoader = new THREE.DRACOLoader();
      sharedDracoLoader.setDecoderPath('/libs/draco/gltf/');
      sharedGltfLoader.setDRACOLoader(sharedDracoLoader);
    }
    return sharedGltfLoader;
  }

  function loadGLBCached(url, onProgress) {
    if (sharedGlbCache.has(url)) return sharedGlbCache.get(url);
    const loader = getGltfLoader();
    if (!loader) return Promise.reject(new Error('GLTFLoader unavailable'));

    const p = new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => resolve(gltf.scene),
        (xhr) => {
          if (onProgress && xhr) onProgress(xhr);
        },
        (err) => {
          sharedGlbCache.delete(url);
          reject(err || new Error('Failed to load GLB: ' + url));
        }
      );
    });
    sharedGlbCache.set(url, p);
    return p;
  }

  function getPooledMaterial(opts) {
    const o = opts || {};
    const color = o.color !== undefined ? o.color : 0xe5dec9;
    const emissive = o.emissive !== undefined ? o.emissive : 0x000000;
    const emissiveIntensity = o.emissiveIntensity !== undefined ? o.emissiveIntensity : 0;
    const roughness = o.roughness !== undefined ? o.roughness : 0.5;
    const metalness = o.metalness !== undefined ? o.metalness : 0.04;
    const transparent = Boolean(o.transparent);
    const opacity = o.opacity !== undefined ? o.opacity : 1.0;
    const depthWrite = o.depthWrite !== undefined ? Boolean(o.depthWrite) : !transparent;
    const side = o.side !== undefined ? o.side : THREE.FrontSide;
    const polygonOffset = Boolean(o.polygonOffset);
    const wireframe = Boolean(o.wireframe);

    const key = [
      color,
      emissive,
      emissiveIntensity.toFixed(2),
      roughness.toFixed(2),
      metalness.toFixed(2),
      transparent ? 1 : 0,
      opacity.toFixed(2),
      depthWrite ? 1 : 0,
      side,
      polygonOffset ? 1 : 0,
      wireframe ? 1 : 0
    ].join('_');

    if (sharedMaterialPool.has(key)) return sharedMaterialPool.get(key);
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity,
      roughness,
      metalness,
      transparent,
      opacity,
      depthWrite,
      side,
      wireframe,
      polygonOffset,
      polygonOffsetFactor: polygonOffset ? -1 : 0,
      polygonOffsetUnits: polygonOffset ? -1 : 0
    });
    sharedMaterialPool.set(key, mat);
    return mat;
  }

  // Reverse triangle winding order (and optionally vertex normals) in-place
  function flipGeometryWinding(geo, flipNormals) {
    if (!geo) return;
    if (geo.index) {
      const idx = geo.index.array;
      for (let k = 0; k + 2 < idx.length; k += 3) {
        const tmp = idx[k + 1];
        idx[k + 1] = idx[k + 2];
        idx[k + 2] = tmp;
      }
      geo.index.needsUpdate = true;
    } else if (geo.attributes && geo.attributes.position) {
      const attrs = Object.values(geo.attributes);
      for (const attr of attrs) {
        if (!attr || !attr.array || !attr.itemSize) continue;
        const arr = attr.array;
        const itemSize = attr.itemSize;
        const count = attr.count;
        for (let t = 0; t + 2 < count; t += 3) {
          const b1 = (t + 1) * itemSize;
          const b2 = (t + 2) * itemSize;
          for (let c = 0; c < itemSize; c++) {
            const tmp = arr[b1 + c];
            arr[b1 + c] = arr[b2 + c];
            arr[b2 + c] = tmp;
          }
        }
        attr.needsUpdate = true;
      }
    }
    if (flipNormals && geo.attributes && geo.attributes.normal) {
      const nAttr = geo.attributes.normal;
      for (let i = 0; i < nAttr.count; i++) {
        nAttr.setXYZ(i, -nAttr.getX(i), -nAttr.getY(i), -nAttr.getZ(i));
      }
      nAttr.needsUpdate = true;
    }
  }

  // Centroid-shifted signed volume & open-boundary check so inverted (det > 0) and open meshes never backface-cull
  function computeSignedVolumeAndOpenFlag(posArr, idxArr, vOffset, vCount, iOffset, iCount) {
    if (!posArr || vCount < 3) return { signedVol: 0, isOpen: false };
    let cx = 0, cy = 0, cz = 0;
    const step = vCount > 6000 ? Math.max(1, Math.floor(vCount / 3000)) : 1;
    let sc = 0;
    for (let i = 0; i < vCount; i += step) {
      const p = (vOffset + i) * 3;
      cx += posArr[p]; cy += posArr[p + 1]; cz += posArr[p + 2]; sc++;
    }
    if (sc > 0) { cx /= sc; cy /= sc; cz /= sc; }

    let vol = 0;
    const triCount = idxArr ? Math.floor(iCount / 3) : Math.floor(vCount / 3);
    const edgeMap = triCount <= 18000 ? new Map() : null;
    for (let t = 0; t < triCount; t++) {
      const aI = idxArr ? idxArr[iOffset + t * 3] : (vOffset + t * 3);
      const bI = idxArr ? idxArr[iOffset + t * 3 + 1] : (vOffset + t * 3 + 1);
      const cI = idxArr ? idxArr[iOffset + t * 3 + 2] : (vOffset + t * 3 + 2);
      const a = aI * 3, b = bI * 3, c = cI * 3;
      const ax = posArr[a] - cx, ay = posArr[a + 1] - cy, az = posArr[a + 2] - cz;
      const bx = posArr[b] - cx, by = posArr[b + 1] - cy, bz = posArr[b + 2] - cz;
      const dx = posArr[c] - cx, dy = posArr[c + 1] - cy, dz = posArr[c + 2] - cz;
      vol += (ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx)) / 6;
      if (edgeMap) {
        let u = aI, v = bI, k = u < v ? u * 2097152 + v : v * 2097152 + u;
        edgeMap.set(k, (edgeMap.get(k) || 0) + 1);
        u = bI; v = cI; k = u < v ? u * 2097152 + v : v * 2097152 + u;
        edgeMap.set(k, (edgeMap.get(k) || 0) + 1);
        u = cI; v = aI; k = u < v ? u * 2097152 + v : v * 2097152 + u;
        edgeMap.set(k, (edgeMap.get(k) || 0) + 1);
      }
    }
    let isOpen = false;
    if (edgeMap) {
      for (const cnt of edgeMap.values()) { if (cnt === 1) { isOpen = true; break; } }
    }
    return { signedVol: vol, isOpen };
  }

  // Interleaved-safe BufferGeometry Merger (Bakes World Transforms, Corrects Mirrored & Inverted Winding, Detects Open Shells)
  function mergeMeshesToSingleGeometry(entries) {
    if (!entries || !entries.length) return new THREE.BufferGeometry();

    if (entries.length === 1) {
      const single = entries[0].srcMesh;
      const cloned = single.geometry.clone();
      const isMirrored = single.matrixWorld.determinant() < 0;
      cloned.applyMatrix4(single.matrixWorld);
      if (isMirrored) {
        flipGeometryWinding(cloned, false);
      }
      if (!cloned.attributes.normal) cloned.computeVertexNormals();
      const posArr = cloned.attributes.position ? cloned.attributes.position.array : null;
      const idxArr = cloned.index ? cloned.index.array : null;
      const check = computeSignedVolumeAndOpenFlag(
        posArr,
        idxArr,
        0,
        cloned.attributes.position ? cloned.attributes.position.count : 0,
        0,
        idxArr ? idxArr.length : 0
      );
      const shouldFlip = !check.isOpen && check.signedVol < -1e-8;
      if (shouldFlip) {
        flipGeometryWinding(cloned, true);
      }
      cloned.userData = Object.assign({}, cloned.userData, {
        hasOpenShell: check.isOpen,
        flippedInsideOut: shouldFlip
      });
      cloned.computeBoundingBox();
      cloned.computeBoundingSphere();
      return cloned;
    }

    const allIndexed = entries.every((e) => e.srcMesh.geometry && e.srcMesh.geometry.index);
    const allHaveUv = entries.every((e) => e.srcMesh.geometry && e.srcMesh.geometry.attributes && e.srcMesh.geometry.attributes.uv);
    let totalVerts = 0;
    let totalIndices = 0;

    const prepared = entries.map((e) => {
      const geo = e.srcMesh.geometry;
      const g = allIndexed ? geo : (geo.index ? geo.toNonIndexed() : geo);
      const pos = g.attributes.position;
      const norm = g.attributes.normal;
      const uv = allHaveUv ? g.attributes.uv : null;
      const isMirrored = e.srcMesh.matrixWorld.determinant() < 0;
      totalVerts += pos.count;
      if (allIndexed && g.index) totalIndices += g.index.count;
      return { g, pos, norm, uv, isMirrored, matWorld: e.srcMesh.matrixWorld, tempConverted: !allIndexed && Boolean(geo.index) };
    });

    const mergedPos = new Float32Array(totalVerts * 3);
    const mergedNorm = new Float32Array(totalVerts * 3);
    const mergedUv = allHaveUv ? new Float32Array(totalVerts * 2) : null;
    const mergedIdx = allIndexed ? (totalVerts > 65535 ? new Uint32Array(totalIndices) : new Uint16Array(totalIndices)) : null;

    const v = _tmpVecA || new THREE.Vector3();
    const n = _tmpNormA || new THREE.Vector3();
    const nMat = _tmpNormalMat || new THREE.Matrix3();

    let vCursor = 0;
    let iCursor = 0;
    let anyOpenShell = false;
    let flippedCount = 0;

    for (const p of prepared) {
      const count = p.pos.count;
      nMat.getNormalMatrix(p.matWorld);
      const posAttr = p.pos;
      const normAttr = p.norm;
      const uvAttr = p.uv;

      for (let i = 0; i < count; i++) {
        v.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)).applyMatrix4(p.matWorld);
        const dst3 = (vCursor + i) * 3;
        mergedPos[dst3] = v.x;
        mergedPos[dst3 + 1] = v.y;
        mergedPos[dst3 + 2] = v.z;

        if (normAttr) {
          n.set(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i)).applyMatrix3(nMat).normalize();
          mergedNorm[dst3] = n.x;
          mergedNorm[dst3 + 1] = n.y;
          mergedNorm[dst3 + 2] = n.z;
        }
        if (mergedUv && uvAttr) {
          const dst2 = (vCursor + i) * 2;
          mergedUv[dst2] = uvAttr.getX(i);
          mergedUv[dst2 + 1] = uvAttr.getY(i);
        }
      }

      if (allIndexed && p.g.index) {
        const idxAttr = p.g.index;
        const idxLen = idxAttr.count;
        if (p.isMirrored) {
          // Flip triangle winding (i0, i2, i1) so outward faces match normals and never backface-cull
          for (let k = 0; k + 2 < idxLen; k += 3) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
            mergedIdx[iCursor + k + 1] = idxAttr.getX(k + 2) + vCursor;
            mergedIdx[iCursor + k + 2] = idxAttr.getX(k + 1) + vCursor;
          }
          for (let k = Math.floor(idxLen / 3) * 3; k < idxLen; k++) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
          }
        } else {
          for (let k = 0; k < idxLen; k++) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
          }
        }
        const check = computeSignedVolumeAndOpenFlag(mergedPos, mergedIdx, vCursor, count, iCursor, idxLen);
        if (check.isOpen) anyOpenShell = true;
        if (!check.isOpen && check.signedVol < -1e-8) {
          flippedCount++;
          for (let k = 0; k + 2 < idxLen; k += 3) {
            const tmp = mergedIdx[iCursor + k + 1];
            mergedIdx[iCursor + k + 1] = mergedIdx[iCursor + k + 2];
            mergedIdx[iCursor + k + 2] = tmp;
          }
          for (let i = 0; i < count; i++) {
            const dst3 = (vCursor + i) * 3;
            mergedNorm[dst3] = -mergedNorm[dst3];
            mergedNorm[dst3 + 1] = -mergedNorm[dst3 + 1];
            mergedNorm[dst3 + 2] = -mergedNorm[dst3 + 2];
          }
        }
        iCursor += idxLen;
      } else {
        if (p.isMirrored) {
          // Non-indexed mirrored entry: swap vertex 1 and 2 of each triangle
          for (let t = 0; t + 2 < count; t += 3) {
            const a = (vCursor + t + 1) * 3;
            const b = (vCursor + t + 2) * 3;
            for (let c = 0; c < 3; c++) {
              const tp = mergedPos[a + c]; mergedPos[a + c] = mergedPos[b + c]; mergedPos[b + c] = tp;
              const tn = mergedNorm[a + c]; mergedNorm[a + c] = mergedNorm[b + c]; mergedNorm[b + c] = tn;
            }
            if (mergedUv) {
              const ua = (vCursor + t + 1) * 2;
              const ub = (vCursor + t + 2) * 2;
              for (let c = 0; c < 2; c++) {
                const tu = mergedUv[ua + c]; mergedUv[ua + c] = mergedUv[ub + c]; mergedUv[ub + c] = tu;
              }
            }
          }
        }
        const check = computeSignedVolumeAndOpenFlag(mergedPos, null, vCursor, count, 0, 0);
        if (!check.isOpen && check.signedVol < -1e-8) {
          flippedCount++;
          for (let t = 0; t + 2 < count; t += 3) {
            const a = (vCursor + t + 1) * 3;
            const b = (vCursor + t + 2) * 3;
            for (let c = 0; c < 3; c++) {
              const tp = mergedPos[a + c]; mergedPos[a + c] = mergedPos[b + c]; mergedPos[b + c] = tp;
              const tn = mergedNorm[a + c]; mergedNorm[a + c] = mergedNorm[b + c]; mergedNorm[b + c] = tn;
            }
            if (mergedUv) {
              const ua = (vCursor + t + 1) * 2;
              const ub = (vCursor + t + 2) * 2;
              for (let c = 0; c < 2; c++) {
                const tu = mergedUv[ua + c]; mergedUv[ua + c] = mergedUv[ub + c]; mergedUv[ub + c] = tu;
              }
            }
          }
          for (let i = 0; i < count; i++) {
            const dst3 = (vCursor + i) * 3;
            mergedNorm[dst3] = -mergedNorm[dst3];
            mergedNorm[dst3 + 1] = -mergedNorm[dst3 + 1];
            mergedNorm[dst3 + 2] = -mergedNorm[dst3 + 2];
          }
        }
      }

      if (p.tempConverted) p.g.dispose();
      vCursor += count;
    }

    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3));
    if (prepared.every((p) => Boolean(p.norm))) {
      merged.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3));
    } else {
      merged.computeVertexNormals();
    }
    if (mergedUv) {
      merged.setAttribute('uv', new THREE.BufferAttribute(mergedUv, 2));
    }
    if (mergedIdx) {
      merged.setIndex(new THREE.BufferAttribute(mergedIdx, 1));
    }
    merged.userData = Object.assign({}, merged.userData, {
      hasOpenShell: anyOpenShell,
      flippedInsideOutCount: flippedCount
    });
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    return merged;
  }

  function detectDeviceProfile(renderer) {
    const isTouchOrSmall =
      typeof window !== 'undefined' &&
      (Math.min(window.innerWidth, window.innerHeight) <= 1024 ||
        'ontouchstart' in window ||
        (navigator.maxTouchPoints || 0) > 0);
    const cores = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 4;
    const mem = (typeof navigator !== 'undefined' && navigator.deviceMemory) || 4;
    let isSoftwareGl = false;

    try {
      const gl = renderer ? renderer.getContext() : null;
      const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
      const rName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
      isSoftwareGl = /SwiftShader|llvmpipe|Software Rasterizer|softpipe/i.test(String(rName || ''));
    } catch (_) {
      isSoftwareGl = false;
    }

    let tier = 'high';
    let dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 1.75);

    if (isSoftwareGl || cores <= 2 || mem <= 2) {
      tier = 'fast';
      dpr = 1.0;
    } else if (isTouchOrSmall) {
      tier = 'balanced';
      dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 1.35);
    }

    return {
      isTouchOrSmall,
      isSoftwareGl,
      tier,
      dpr: Number(dpr.toFixed(2)),
      enableShadows: !isSoftwareGl && !isTouchOrSmall
    };
  }

  window.AnatomySharedCore = {
    DirectOrbitController,
    clampTargetAndRadius,
    getGltfLoader,
    loadGLBCached,
    sharedGlbCache,
    sharedMaterialPool,
    getPooledMaterial,
    mergeMeshesToSingleGeometry,
    detectDeviceProfile,
    getCacheStats: () => ({
      cachedGlbUrls: Array.from(sharedGlbCache.keys()),
      pooledMaterialsCount: sharedMaterialPool.size
    })
  };
})();
