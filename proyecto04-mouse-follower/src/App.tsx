import { useEffect, useState } from "react";

const FollowMouse = () => {
  const [enable, setEnable] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    console.log("useEffect Hook ");
    const handleMove = (event: PointerEvent) => {
      const { clientX, clientY } = event;
      console.log("handleMove ,", clientX, clientY);
      setPosition({ x: clientX, y: clientY });
    };
    if (enable) {
      window.addEventListener("pointermove", handleMove);
    }

    return () => {
      // cleanup method
      console.log("cleanup");
      window.removeEventListener("pointermove", handleMove);
    };
  }, [enable]);
  return (
    <>
      <div
        style={{
          position: "absolute",
          backgroundColor: "rgba(0,0,0,0.5)",
          border: "1px solid #fff",
          borderRadius: "50%",
          opacity: 0.8,
          pointerEvents: "none",
          left: -15,
          top: -15,
          width: 30,
          height: 30,
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      />
      <button
        onClick={() => {
          setEnable(!enable);
        }}
      >
        {enable ? "Desactivar" : "Activar"} seguir puntero
      </button>
    </>
  );
};

function App() {
  return (
    <main>
      <FollowMouse />
    </main>
  );
}

export default App;
