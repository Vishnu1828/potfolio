"use client";

import { type Ref, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  BoxGeometry,
  Color,
  DirectionalLight,
  type Group,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  Vector3,
} from "three";
import { layoutText } from "./glyphs";
import { playImpact, startEngine, stopEngine, updateEngine } from "@/features/sound/sound";
import { crateTexture, floorTexture, tileTexture } from "./textures";

/* ------------------------------------------------------------------------ */
/* Palette and layout                                                        */
/* ------------------------------------------------------------------------ */

interface Palette {
  accent: string;
  navy: string;
  deep: string;
  light: string;
  line: string;
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
  return {
    accent: read("--accent", "#ff6123"),
    navy: read("--bg", "#172a3f"),
    deep: read("--bg-deep", "#0f1e2e"),
    light: read("--fg", "#fafaf9"),
    line: read("--line-strong", "#36557a"),
  };
}

const PLAZA_RADIUS = 24;
const WORLD_RADIUS = 46;
const CAR_RADIUS = 1.15;
const LETTER_SIZE = 0.78;
const LETTER_ROW_Z = 11;
const LETTER_GAP = 1.5;
const NAME = "VISHNU R";

const TREES: Array<[number, number, number]> = [
  [-27, -14, 1.2],
  [-31, 2, 1],
  [-22, -26, 1.4],
  [26, -20, 1.3],
  [31, -4, 1],
  [8, -31, 1.5],
  [-8, -33, 1.1],
  [22, 20, 0.9],
  [-24, 19, 1],
];

const LAMPS: Array<[number, number]> = [
  [-11, 5],
  [13, 3],
  [1, -17],
];

type PropKind = "cone" | "crate";

interface Prop {
  kind: PropKind;
  x: number;
  z: number;
  vx: number;
  vz: number;
  rotation: number;
  spin: number;
  /** 0 = upright, 1 = knocked over (cones only). */
  tip: number;
  radius: number;
  mass: number;
}

function initialProps(): Prop[] {
  const cone = (x: number, z: number): Prop => ({
    kind: "cone",
    x,
    z,
    vx: 0,
    vz: 0,
    rotation: 0,
    spin: 0,
    tip: 0,
    radius: 0.4,
    mass: 0.5,
  });
  const crate = (x: number, z: number, rotation: number): Prop => ({
    kind: "crate",
    x,
    z,
    vx: 0,
    vz: 0,
    rotation,
    spin: 0,
    tip: 0,
    radius: 0.75,
    mass: 1.6,
  });
  return [
    cone(3, 6.5),
    cone(5, 6.5),
    cone(7, 6.5),
    cone(9, 6.5),
    cone(-5, -15),
    cone(-7, -14),
    crate(-17.5, -3, 0.2),
    crate(-18.6, -1.6, -0.3),
    crate(-17.2, -0.6, 0.6),
    crate(18, -9, 0.1),
    crate(19.4, -8, 0.5),
  ];
}

/** Kinds in placement order; the simulation keeps the live state. */
const PROP_KINDS: PropKind[] = initialProps().map((prop) => prop.kind);

/** Figure-eight the car follows while nobody is driving. */
function pathPoint(u: number): [number, number] {
  return [14 * Math.sin(u), -4 + 7.5 * Math.sin(2 * u)];
}

function wrapAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

/* ------------------------------------------------------------------------ */
/* Static scenery                                                            */
/* ------------------------------------------------------------------------ */

function Ground({ palette }: { palette: Palette }) {
  const floor = useMemo(() => {
    const texture = floorTexture(palette.deep, palette.line);
    texture.repeat.set(60, 60);
    return texture;
  }, [palette]);
  const tiles = useMemo(() => {
    const texture = tileTexture("#e9692f", "#a8401a");
    texture.repeat.set(10, 10);
    return texture;
  }, []);

  useEffect(
    () => () => {
      floor.dispose();
      tiles.dispose();
    },
    [floor, tiles],
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[240, 240]} />
        <meshStandardMaterial map={floor} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[PLAZA_RADIUS, 96]} />
        <meshStandardMaterial map={tiles} roughness={0.85} />
      </mesh>
      {/* Glowing rim around the plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[PLAZA_RADIUS, PLAZA_RADIUS + 0.35, 128]} />
        <meshBasicMaterial color={palette.accent} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[PLAZA_RADIUS + 0.35, PLAZA_RADIUS + 2.4, 128]} />
        <meshBasicMaterial color={palette.accent} transparent opacity={0.12} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** The name, built from cubes in one instanced draw call. */
function Letters({ palette }: { palette: Palette }) {
  const ref = useRef<InstancedMesh>(null);
  const { blocks } = useMemo(() => layoutText(NAME, LETTER_SIZE, LETTER_GAP), []);
  const geometry = useMemo(() => new BoxGeometry(LETTER_SIZE * 0.96, 1.25, LETTER_SIZE * 0.96), []);
  const material = useMemo(
    () => new MeshStandardMaterial({ color: palette.light, roughness: 0.45, metalness: 0.05 }),
    [palette],
  );

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new Object3D();
    const navy = new Color(palette.navy);
    const light = new Color(palette.light);
    blocks.forEach((block, index) => {
      dummy.position.set(block.x, 0.625, LETTER_ROW_Z + block.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      // The surname initial is navy so it stands apart from the first name.
      mesh.setColorAt(index, block.letter === NAME.length - 1 ? navy : light);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [blocks, palette]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <instancedMesh ref={ref} args={[geometry, material, blocks.length]} castShadow receiveShadow />;
}

function Tree({ x, z, scale }: { x: number; z: number; scale: number }) {
  const shades = ["#ff6123", "#ff8a4c", "#e8501a", "#ffb48a"];
  const pick = (offset: number) => shades[Math.abs(Math.round(x * 3 + z * 5 + offset)) % shades.length];
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.32, 2.4, 7]} />
        <meshStandardMaterial color="#4a2f22" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 3.2, 0]} castShadow>
        <icosahedronGeometry args={[1.9, 0]} />
        <meshStandardMaterial color={pick(0)} roughness={0.8} flatShading />
      </mesh>
      <mesh position={[1.1, 2.6, 0.4]} castShadow>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color={pick(1)} roughness={0.8} flatShading />
      </mesh>
      <mesh position={[-0.9, 4.2, -0.3]} castShadow>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial color={pick(2)} roughness={0.8} flatShading />
      </mesh>
    </group>
  );
}

function Lamp({ x, z, palette }: { x: number; z: number; palette: Palette }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.6]} />
        <meshStandardMaterial color={palette.deep} roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.7, 0]} castShadow>
        <boxGeometry args={[0.22, 3, 0.22]} />
        <meshStandardMaterial color={palette.navy} roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 3.45, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshBasicMaterial color="#ffc48a" toneMapped={false} />
      </mesh>
      <mesh position={[0, 3.85, 0]} castShadow>
        <boxGeometry args={[0.78, 0.18, 0.78]} />
        <meshStandardMaterial color={palette.deep} roughness={0.6} />
      </mesh>
      <pointLight position={[0, 3.4, 0]} color="#ffae6b" intensity={22} distance={10} decay={1.6} />
    </group>
  );
}

/* ------------------------------------------------------------------------ */
/* Car                                                                       */
/* ------------------------------------------------------------------------ */

function Car({ palette, ref }: { palette: Palette; ref: Ref<Group> }) {
  // Wheels are found by name after mount (see Scene): "tyre" spins, "steer" turns.
  const wheel = (key: string, x: number, z: number, front: boolean) => (
    <group key={key} name={front ? "steer" : undefined} position={[x, 0.46, z]}>
      <mesh name="tyre" rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.4, 18]} />
        <meshStandardMaterial color="#17181c" roughness={0.85} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.03 : -0.03, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.42, 12]} />
        <meshStandardMaterial color={palette.accent} roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );

  return (
    <group ref={ref}>
      {/* Skirt and chassis */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.05, 0.3, 3.7]} />
        <meshStandardMaterial color={palette.deep} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow>
        <boxGeometry args={[1.95, 0.55, 3.5]} />
        <meshStandardMaterial color={palette.light} roughness={0.3} metalness={0.15} />
      </mesh>
      {/* Racing stripes along the body */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, 1.165, 0]}>
          <boxGeometry args={[0.24, 0.02, 3.52]} />
          <meshStandardMaterial color={palette.accent} roughness={0.35} />
        </mesh>
      ))}
      {/* Side flash */}
      {[-0.98, 0.98].map((x) => (
        <mesh key={x} position={[x, 0.86, 0]}>
          <boxGeometry args={[0.02, 0.16, 3.2]} />
          <meshStandardMaterial color={palette.accent} roughness={0.35} />
        </mesh>
      ))}
      {/* Cabin glass and roof */}
      <mesh position={[0, 1.48, -0.35]} castShadow>
        <boxGeometry args={[1.7, 0.66, 1.75]} />
        <meshStandardMaterial color="#0b1520" roughness={0.08} metalness={0.7} />
      </mesh>
      <mesh position={[0, 1.86, -0.35]} castShadow>
        <boxGeometry args={[1.8, 0.12, 1.85]} />
        <meshStandardMaterial color={palette.accent} roughness={0.32} metalness={0.25} />
      </mesh>
      {/* Roof light bar */}
      <mesh position={[0, 2.0, 0.25]}>
        <boxGeometry args={[1.3, 0.12, 0.22]} />
        <meshBasicMaterial color="#fff1c9" toneMapped={false} />
      </mesh>
      {/* Bumpers */}
      <mesh position={[0, 0.62, 1.86]} castShadow>
        <boxGeometry args={[2.1, 0.32, 0.26]} />
        <meshStandardMaterial color={palette.deep} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.62, -1.86]} castShadow>
        <boxGeometry args={[2.1, 0.32, 0.26]} />
        <meshStandardMaterial color={palette.deep} roughness={0.5} />
      </mesh>
      {/* Head and tail lights */}
      {[-0.62, 0.62].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.92, 1.76]}>
            <boxGeometry args={[0.42, 0.18, 0.04]} />
            <meshBasicMaterial color="#fff6dc" toneMapped={false} />
          </mesh>
          <mesh position={[x, 0.92, -1.76]}>
            <boxGeometry args={[0.42, 0.16, 0.04]} />
            <meshBasicMaterial color="#ff3b1f" toneMapped={false} />
          </mesh>
        </group>
      ))}
      {wheel("fl", -1.06, 1.2, true)}
      {wheel("fr", 1.06, 1.2, true)}
      {wheel("rl", -1.06, -1.2, false)}
      {wheel("rr", 1.06, -1.2, false)}
    </group>
  );
}

function PropMesh({ kind, palette, crateMap, refCallback }: {
  kind: PropKind;
  palette: Palette;
  crateMap: ReturnType<typeof crateTexture>;
  refCallback: (group: Group | null) => void;
}) {
  if (kind === "crate") {
    return (
      <group ref={refCallback}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshStandardMaterial map={crateMap} roughness={0.85} />
        </mesh>
      </group>
    );
  }
  return (
    <group ref={refCallback}>
      <mesh position={[0, 0.05, 0]} castShadow>
        <boxGeometry args={[0.72, 0.1, 0.72]} />
        <meshStandardMaterial color={palette.deep} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <coneGeometry args={[0.32, 0.9, 16]} />
        <meshStandardMaterial color={palette.accent} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.16, 16]} />
        <meshStandardMaterial color={palette.light} roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------------ */
/* Simulation                                                                */
/* ------------------------------------------------------------------------ */

const DRIVE_KEYS: Record<string, "up" | "down" | "left" | "right"> = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};

/** Fixed camera positions used to render still images of the world (view 1 is the frozen follow camera). */
const STILL_VIEWS: Record<number, { position: [number, number, number]; target: [number, number, number] }> = {
  2: { position: [0, 30, 38], target: [0, 0, 4] },
  3: { position: [-26, 7, 20], target: [2, 1, 2] },
  4: { position: [24, 18, -26], target: [0, 0, 0] },
};

interface SceneProps {
  driving: boolean;
  onExit: () => void;
  /** Horizontal offset that pushes the car to the right of the frame. */
  shift: number;
  view: number | null;
  shadowSize: number;
}

function Scene({ driving, onExit, shift, view, shadowSize }: SceneProps) {
  const palette = useMemo(() => readPalette(), []);
  const { camera, scene } = useThree();

  const body = useRef<Group>(null);
  const propGroups = useRef<Array<Group | null>>([]);
  const light = useRef<DirectionalLight>(null);
  const keys = useRef(new Set<string>());
  const lastImpact = useRef(0);

  const props = useRef<Prop[]>(initialProps());
  const car = useRef({ x: 4, z: -2, heading: 0.6, speed: 0, steer: 0, spin: 0, path: 0.3 });
  const letterBoxes = useMemo(() => layoutText(NAME, LETTER_SIZE, LETTER_GAP).letters, []);
  const crateMap = useMemo(() => crateTexture("#c26a35", "#6b3519"), []);

  const scratch = useMemo(
    () => ({ target: new Vector3(), desired: new Vector3(), right: new Vector3(), up: new Vector3(0, 1, 0) }),
    [],
  );

  useEffect(() => () => crateMap.dispose(), [crateMap]);


  // The light's target must be in the scene for the light to follow the car.
  useEffect(() => {
    const directional = light.current;
    if (!directional) return;
    scene.add(directional.target);
    return () => {
      scene.remove(directional.target);
    };
  }, [scene]);

  // Keyboard driving, only while the visitor has taken the wheel.
  useEffect(() => {
    const pressed = keys.current;
    if (!driving) {
      pressed.clear();
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onExit();
        return;
      }
      const action = DRIVE_KEYS[event.code];
      if (!action && event.code !== "Space") return;
      event.preventDefault();
      if (action) pressed.add(action);
      if (event.code === "Space") pressed.add("brake");
    }
    function onKeyUp(event: KeyboardEvent) {
      const action = DRIVE_KEYS[event.code];
      if (action) pressed.delete(action);
      if (event.code === "Space") pressed.delete("brake");
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    startEngine();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      pressed.clear();
      stopEngine();
    };
  }, [driving, onExit]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const now = performance.now() / 1000;
    const state = car.current;
    const pressed = keys.current;

    /* ---- input ---- */
    let throttle = 0;
    let steerInput = 0;
    if (driving) {
      throttle = (pressed.has("up") ? 1 : 0) - (pressed.has("down") ? 1 : 0);
      steerInput = (pressed.has("left") ? 1 : 0) - (pressed.has("right") ? 1 : 0);
    } else if (view === null) {
      // Autopilot: chase a point a little further along the figure-eight.
      state.path += dt * 0.16;
      const [tx, tz] = pathPoint(state.path + 0.42);
      const desired = Math.atan2(tx - state.x, tz - state.z);
      const difference = wrapAngle(desired - state.heading);
      steerInput = Math.max(-1, Math.min(1, difference * 2.4));
      throttle = 0.62 - Math.min(Math.abs(difference), 0.8) * 0.5;
    }

    /* ---- car dynamics (simple bicycle model) ---- */
    state.steer += (steerInput * 0.55 - state.steer) * Math.min(1, dt * 9);
    state.speed += throttle * (throttle * state.speed < 0 ? 30 : 17) * dt;
    if (pressed.has("brake")) state.speed *= 1 - Math.min(1, dt * 6);
    state.speed *= 1 - Math.min(1, dt * 1.25);
    state.speed = Math.max(-8, Math.min(17, state.speed));
    state.heading += (state.speed * Math.tan(state.steer) * dt) / 2.4;
    state.x += Math.sin(state.heading) * state.speed * dt;
    state.z += Math.cos(state.heading) * state.speed * dt;

    // World edge
    const distance = Math.hypot(state.x, state.z);
    if (distance > WORLD_RADIUS) {
      state.x *= WORLD_RADIUS / distance;
      state.z *= WORLD_RADIUS / distance;
      state.speed *= 0.4;
    }

    // Letters are solid
    for (const box of letterBoxes) {
      const minX = box.minX - CAR_RADIUS;
      const maxX = box.maxX + CAR_RADIUS;
      const minZ = LETTER_ROW_Z + box.minZ - CAR_RADIUS;
      const maxZ = LETTER_ROW_Z + box.maxZ + CAR_RADIUS;
      if (state.x > minX && state.x < maxX && state.z > minZ && state.z < maxZ) {
        const pushes = [state.x - minX, maxX - state.x, state.z - minZ, maxZ - state.z];
        const smallest = Math.min(...pushes);
        if (smallest === pushes[0]) state.x = minX;
        else if (smallest === pushes[1]) state.x = maxX;
        else if (smallest === pushes[2]) state.z = minZ;
        else state.z = maxZ;
        if (driving && Math.abs(state.speed) > 3 && now - lastImpact.current > 0.25) {
          lastImpact.current = now;
          playImpact(Math.abs(state.speed) * 0.5);
        }
        state.speed *= -0.25;
      }
    }

    /* ---- props: knocked by the car, then slide to a stop ---- */
    for (const prop of props.current) {
      const dx = prop.x - state.x;
      const dz = prop.z - state.z;
      const separation = Math.hypot(dx, dz) || 0.0001;
      const minimum = CAR_RADIUS + prop.radius;
      if (separation < minimum) {
        const nx = dx / separation;
        const nz = dz / separation;
        const strength = (Math.abs(state.speed) * 0.95 + 1.8) / prop.mass;
        prop.x = state.x + nx * minimum;
        prop.z = state.z + nz * minimum;
        prop.vx += nx * strength;
        prop.vz += nz * strength;
        prop.spin += (Math.random() - 0.5) * strength * 1.6;
        if (prop.kind === "cone" && strength > 4) prop.tip = 1;
        if (driving && strength > 2.5 && now - lastImpact.current > 0.15) {
          lastImpact.current = now;
          playImpact(strength);
        }
        state.speed *= prop.kind === "crate" ? 0.7 : 0.92;
      }
      prop.x += prop.vx * dt;
      prop.z += prop.vz * dt;
      const friction = 1 - Math.min(1, dt * 2.6);
      prop.vx *= friction;
      prop.vz *= friction;
      prop.rotation += prop.spin * dt;
      prop.spin *= friction;
      const reach = Math.hypot(prop.x, prop.z);
      if (reach > WORLD_RADIUS) {
        prop.x *= WORLD_RADIUS / reach;
        prop.z *= WORLD_RADIUS / reach;
        prop.vx *= -0.3;
        prop.vz *= -0.3;
      }
    }

    if (driving) updateEngine(Math.min(Math.abs(state.speed) / 17, 1), Math.abs(throttle));

    /* ---- write to the scene graph ---- */
    const group = body.current;
    if (group) {
      group.position.set(state.x, 0, state.z);
      group.rotation.y = state.heading;
      // A little body roll in corners.
      group.rotation.z = -state.steer * Math.min(Math.abs(state.speed) / 17, 1) * 0.08;
      // Spin the tyres and turn the front wheels (a few dozen nodes, cheap).
      state.spin += (state.speed * dt) / 0.46;
      group.traverse((object) => {
        if (object.name === "tyre") object.rotation.x = state.spin;
        else if (object.name === "steer") object.rotation.y = state.steer;
      });
    }

    props.current.forEach((prop, index) => {
      const holder = propGroups.current[index];
      if (!holder) return;
      holder.position.set(prop.x, 0, prop.z);
      holder.rotation.y = prop.rotation;
      if (prop.kind === "cone") {
        holder.rotation.z += ((prop.tip ? Math.PI / 2 : 0) - holder.rotation.z) * Math.min(1, dt * 10);
        holder.position.y = prop.tip ? 0.3 : 0;
      }
    });

    /* ---- camera ---- */
    const still = view !== null ? STILL_VIEWS[view] : undefined;
    if (still) {
      camera.position.set(...still.position);
      camera.lookAt(...still.target);
    } else {
      scratch.desired.set(state.x + 11, 15, state.z + 14);
      camera.position.lerp(scratch.desired, Math.min(1, dt * 3));
      // Look slightly left of the car so it sits right of the content card.
      scratch.right.set(14, 0, -11).normalize();
      scratch.target.set(state.x, 0.8, state.z).addScaledVector(scratch.right, -shift);
      camera.lookAt(scratch.target);
    }

    /* ---- sun follows the car so shadows stay sharp ---- */
    const sun = light.current;
    if (sun) {
      sun.position.set(state.x - 14, 26, state.z + 10);
      sun.target.position.set(state.x, 0, state.z);
      sun.target.updateMatrixWorld();
    }
  });

  return (
    <>
      <color attach="background" args={[palette.deep]} />
      <fog attach="fog" args={[palette.deep, 42, 115]} />
      <hemisphereLight args={["#ffe2d0", palette.deep, 0.9]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        ref={light}
        color="#fff1e4"
        intensity={2.4}
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />

      <Ground palette={palette} />
      <Letters palette={palette} />
      {TREES.map(([x, z, scale]) => (
        <Tree key={`${x}-${z}`} x={x} z={z} scale={scale} />
      ))}
      {LAMPS.map(([x, z]) => (
        <Lamp key={`${x}-${z}`} x={x} z={z} palette={palette} />
      ))}
      {PROP_KINDS.map((kind, index) => (
        <PropMesh
          key={index}
          kind={kind}
          palette={palette}
          crateMap={crateMap}
          refCallback={(group) => {
            propGroups.current[index] = group;
          }}
        />
      ))}
      <Car palette={palette} ref={body} />
    </>
  );
}

/* ------------------------------------------------------------------------ */
/* Canvas                                                                    */
/* ------------------------------------------------------------------------ */

export interface WorldProps {
  driving: boolean;
  onExit: () => void;
  /** Rendering stops while false (world scrolled out of view). */
  active: boolean;
  shift?: number;
  /** Fixed camera for still renders; null follows the car. */
  view?: number | null;
  quality?: "high" | "low";
}

/** The drivable world. Loaded lazily by HeroWorld. */
export default function World({ driving, onExit, active, shift = 5.5, view = null, quality = "high" }: WorldProps) {
  return (
    <Canvas
      shadows
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [15, 15, 12], fov: 36, near: 0.5, far: 160 }}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: view !== null }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
    >
      <Scene
        driving={driving}
        onExit={onExit}
        shift={shift}
        view={view}
        shadowSize={quality === "high" ? 2048 : 1024}
      />
    </Canvas>
  );
}
