// "0480 080 232" -> "tel:+61480080232". International format also works for callers overseas.
export const telHref = (phone = "") =>
  `tel:${phone.replace(/[^\d+]/g, "").replace(/^0/, "+61")}`;
