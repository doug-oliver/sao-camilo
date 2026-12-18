import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { MathUtils, Box3, Vector3 } from "three";

// Altura da coluna na cena. Teste 8, 10, 12 para ficar maior.
const ALTURA = 4.8;

// Tons multiplicados sobre as texturas do modelo para dar cor de osso.
// Valores menores escurecem; mais amarelo/laranja deixa o osso mais "quente".
const TONS = {
  OssoCortical_PBR: "#dcc7a0",
  DiscoIntervertebral_PBR: "#cfbfa8",
};
// Reflexo da luz de estúdio. Abaixo de 1 a cor do osso aparece mais; acima, fica mais branca.
const REFLEXO = 0.65;

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Spine({ progress }) {
  const group = useRef();
  const arrasto = useRef({ ativo: false, x: 0, offset: 0, vel: 0 });
  const { scene } = useGLTF("/models/coluna.glb");

  const { escala, centro } = useMemo(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return;
      const tom = TONS[o.material?.name];
      if (tom) {
        o.material.color.set(tom);
        o.material.envMapIntensity = REFLEXO;
      }
    });
    scene.updateMatrixWorld(true);
    const caixa = new Box3();
    scene.traverse((o) => {
      if (o.isMesh && o.visible) caixa.union(new Box3().setFromObject(o));
    });
    const tamanho = caixa.getSize(new Vector3());
    return {
      escala: ALTURA / Math.max(tamanho.y, 0.0001),
      centro: caixa.getCenter(new Vector3()),
    };
  }, [scene]);

  // Arrastar com o mouse (so mouse, para nao atrapalhar a rolagem no celular)
  useEffect(() => {
    const a = arrasto.current;
    const baixo = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("a, button, input, textarea, label")) return;
      a.ativo = true;
      a.x = e.clientX;
      a.vel = 0;
      document.body.classList.add("arrastando");
    };
    const mover = (e) => {
      if (!a.ativo) return;
      const dx = e.clientX - a.x;
      a.x = e.clientX;
      a.vel = dx * 0.008;
      a.offset += a.vel;
    };
    const soltar = () => {
      a.ativo = false;
      document.body.classList.remove("arrastando");
    };
    window.addEventListener("pointerdown", baixo);
    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    return () => {
      window.removeEventListener("pointerdown", baixo);
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
    };
  }, []);

  useFrame((_, delta) => {
    const a = arrasto.current;
    if (!a.ativo && !reduced) {
      a.offset += a.vel; // inercia depois de soltar
      a.vel *= 0.94;
    }
    const voltas = reduced ? 0.5 : 3;
    const alvo = progress.current * Math.PI * 2 * voltas + a.offset;
    group.current.rotation.y = MathUtils.damp(
      group.current.rotation.y,
      alvo,
      a.ativo ? 14 : 4,
      delta
    );
  });

  return (
    <group ref={group} scale={escala}>
      <primitive object={scene} position={[-centro.x, -centro.y, -centro.z]} />
    </group>
  );
}

useGLTF.preload("/models/coluna.glb");