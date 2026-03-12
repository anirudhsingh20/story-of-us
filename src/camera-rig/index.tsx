import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import gsap from "gsap";

export default function CameraRig() {

  const { camera } = useThree();

  useEffect(() => {
    gsap.to(camera.position, {
      scrollTrigger: {
        trigger: ".section2",
        start: "top center",
        scrub: true
      },
      z: 2
    });
  }, []);

  return null;
}