import { QRCodeSVG } from "qrcode.react";

/** Scannable QR code. `value` must be an absolute URL. */
export function Qr({
  value,
  className,
  title = "QR code for the demo artisan profile",
}: {
  value: string;
  className?: string;
  title?: string;
}) {
  return (
    <QRCodeSVG
      value={value}
      level="M"
      marginSize={2}
      fgColor="#071F45"
      bgColor="#ffffff"
      title={title}
      className={className}
      style={{ width: "100%", height: "auto" }}
    />
  );
}
