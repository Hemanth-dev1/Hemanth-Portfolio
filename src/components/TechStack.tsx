import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

type TechMaterial = {
  name: string;
  color: string;
};

const techMaterialsConfig: TechMaterial[] = [
  { name: "React", color: "#61dafb" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "JavaScript", color: "#f7df1e" },
  { name: "Angular", color: "#dd0031" },
  { name: "Spring Boot", color: "#6db33f" },
  { name: "Spring Security", color: "#8bc34a" },
  { name: "Dialogflow CX", color: "#4285f4" },
  { name: "Vertex AI", color: "#8e24aa" },
  { name: "GCP", color: "#0f9d58" },
  { name: "Gemini", color: "#8ab4f8" },
  { name: "LangGraph", color: "#1c3c3c" },
  { name: "ROS", color: "#22314e" },
  { name: "Java", color: "#e76f00" },
  { name: "Python", color: "#3776ab" },
  { name: "C++", color: "#00599c" },
  { name: "MySQL", color: "#00758f" },
  { name: "GitHub Actions", color: "#24292f" },
  { name: "Swagger", color: "#85ea2d" },
];

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const materials = useMemo(() => {
    return techMaterialsConfig.map(
      (tech) =>
        new THREE.MeshPhysicalMaterial({
          color: tech.color,
          emissive: tech.color,
          emissiveIntensity: 0.3,
          metalness: 0.4,
          roughness: 0.9,
          clearcoat: 0.15,
        })
    );
  }, []);

  const badgeGroups = [
    {
      title: "Frontend",
      items: ["React", "Angular", "TypeScript", "JavaScript"],
    },
    {
      title: "Backend & APIs",
      items: [
        "Spring Boot",
        "Spring Security",
        "REST APIs",
        "JWT",
        "Swagger / OpenAPI",
        "MySQL",
        "Maven",
      ],
    },
    {
      title: "Conversational & Agentic AI (GCP)",
      items: [
        "Dialogflow CX",
        "Agent Studio / CCAI",
        "Vertex AI",
        "Gemini",
        "LangGraph",
        "LangChain (LCEL)",
        "ChromaDB / RAG",
        "FastAPI",
        "Cloud Run",
        "Firestore",
        "BigQuery",
        "Python Webhooks",
      ],
    },
    {
      title: "Robotics & Embedded",
      items: ["ROS", "C++", "Python", "Qt/QML", "PyQt", "TCP/UDP"],
    },
    {
      title: "DevOps & Tools",
      items: [
        "Git",
        "GitHub",
        "CI/CD",
        "GitHub Actions",
        "Postman",
        "VS Code",
        "IntelliJ IDEA",
        "dfcx-scrapi",
      ],
    },
    {
      title: "Exploring (Cloud)",
      items: ["AWS", "Azure", "Docker", "Kubernetes"],
    },
  ];

  return (
    <div className="techstack">
      <h2>My Tech Stack</h2>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[Math.floor(Math.random() * materials.length)]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>

      <div className="techstack-badges">
        {badgeGroups.map((group) => (
          <div key={group.title} className="techstack-badge-group">
            <h3>{group.title}</h3>
            <div className="techstack-badge-list">
              {group.items.map((item) => (
                <span key={item} className="techstack-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
