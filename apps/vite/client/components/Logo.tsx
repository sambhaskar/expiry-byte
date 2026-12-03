import { Link } from "react-router-dom"
import { assetPath } from "../lib/assetPath"

// The Experibyte logo (public/logo.png, same file as the live site). Widths follow the live site per breakpoint.
const widths = {
  header: "w-[112px] min-[381px]:w-[135px] min-[541px]:w-[150px] min-[901px]:w-[130px] min-[1241px]:w-[170px]",
  // On the blue footer the logo is shown in white, as on the live site.
  footer: "w-[125px] min-[381px]:w-[140px] min-[901px]:w-[150px] brightness-0 invert",
}

export function Logo({ placement = "header" }: { placement?: keyof typeof widths }) {
  return (
    <Link to="/" className="flex items-center" aria-label="Experibyte home">
      <img src={assetPath("logo.png")} alt="Experibyte" width={1744} height={448} className={`block h-auto object-contain ${widths[placement]}`} />
    </Link>
  )
}
