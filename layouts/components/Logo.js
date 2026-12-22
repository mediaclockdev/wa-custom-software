import ImageFallback from "@components/ImageFallback";
import config from "@config/config.json";
import Link from "next/link";

const Logo = ({ src, className }) => {
  // destructuring items from config object
  const { logo, logo_width, logo_height, logo_text, business_name } = config.site;

  return (
    <Link href="/" className={`navbar-brand block ${className || ""}`}>
      {src || logo ? (
        <ImageFallback
          width={logo_width.replace("px", "") * 2}
          height={logo_height.replace("px", "") * 2}
          src={src ? src : logo}
          alt={business_name}
          // Load straight away, but leave high priority to the page's hero image
          loading="eager"
          sizes={`${logo_width.replace("px", "")}px`}
          style={{
            height: "auto",
            width: logo_width.replace("px", "") + "px",
          }}
          className="max-w-[130px] sm:max-w-none"
        />
      ) : logo_text ? (
        logo_text
      ) : (
        business_name
      )}
    </Link>
  );
};

export default Logo;
