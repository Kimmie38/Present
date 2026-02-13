export default function FloatingStickers() {
  return (
    <>
      <div className="fixed top-10 left-5 text-4xl opacity-60 floating-sticker pointer-events-none">
        💐
      </div>
      <div className="fixed top-32 right-8 text-5xl opacity-50 floating-sticker pointer-events-none" style={{ animationDelay: "1s" }}>
        🧸
      </div>
      <div className="fixed bottom-32 left-10 text-4xl opacity-60 floating-sticker pointer-events-none" style={{ animationDelay: "2s" }}>
        🌸
      </div>
    </>
  );
}
