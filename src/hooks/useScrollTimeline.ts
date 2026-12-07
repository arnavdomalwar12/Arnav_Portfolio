/* eslint-disable react-hooks/immutability */
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePathname } from "next/navigation";

const WAYPOINTS = {
  "/": { position: new THREE.Vector3(0, 2, 8), lookAt: new THREE.Vector3(0, 0, 0) },
  "/about": { position: new THREE.Vector3(12, 0, 12), lookAt: new THREE.Vector3(12, -2, 0) },
  "/work": { position: new THREE.Vector3(12, -14, 10), lookAt: new THREE.Vector3(12, -18, 0) },
  "/experience": { position: new THREE.Vector3(0, -10, 15), lookAt: new THREE.Vector3(0, -10, 0) },
  "/resume": { position: new THREE.Vector3(-6, -4, 12), lookAt: new THREE.Vector3(-4, -5, 0) },
};

// Create a persistent target object that camera smooth damps to
const targetLookAt = new THREE.Vector3(0, 0, 0);

export function CameraRig() {
  const { camera } = useThree();
  const pathname = usePathname();
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [pathname]);

  useFrame((_, delta) => {
    // Determine the target waypoint based on current route
    let targetPath = pathname;
    if (pathname.startsWith("/work")) targetPath = "/work";
    const wp = WAYPOINTS[targetPath as keyof typeof WAYPOINTS] || WAYPOINTS["/"];

    // Subtle scroll-driven 3D camera parallax (vertical descent + depth drift)
    const p = scrollProgressRef.current;
    const scrollOffsetX = Math.sin(p * Math.PI) * 1.1;
    const scrollOffsetY = -p * 3.2;
    const scrollOffsetZ = -p * 1.4;

    const dampSpeed = 3.0;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, wp.position.x + scrollOffsetX, dampSpeed, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, wp.position.y + scrollOffsetY, dampSpeed, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, wp.position.z + scrollOffsetZ, dampSpeed, delta);

    // Smoothly damp the lookAt target with subtle scroll tilt
    targetLookAt.x = THREE.MathUtils.damp(targetLookAt.x, wp.lookAt.x, dampSpeed, delta);
    targetLookAt.y = THREE.MathUtils.damp(targetLookAt.y, wp.lookAt.y + scrollOffsetY * 0.65, dampSpeed, delta);
    targetLookAt.z = THREE.MathUtils.damp(targetLookAt.z, wp.lookAt.z, dampSpeed, delta);

    camera.lookAt(targetLookAt);
  });

  return null;
}
