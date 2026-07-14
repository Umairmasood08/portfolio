import { useCursorGlow } from '../hooks/useCursorGlow';

export default function CursorGlow() {
  const { position, isVisible } = useCursorGlow();

  return (
    <div
      className="cursor-glow"
      style={{
        left: position.x,
        top: position.y,
        opacity: isVisible ? 1 : 0,
      }}
      aria-hidden="true"
    />
  );
}
