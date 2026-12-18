import { WaterRipple2DGraphic } from "./webgl"

interface HeroSectionProps {
  id?: string
}

export const HeroSection = ({ id }: HeroSectionProps) => {
  return (
    <section>
      {/* Template Comment */}
      <WaterRipple2DGraphic />
    </section>
  )
}
