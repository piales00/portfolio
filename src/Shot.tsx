export function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="shot">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}
