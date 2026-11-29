#!/bin/zsh
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
BUILD_DIR="$PROJECT_DIR/build"
ICONSET_DIR="/tmp/yuno2_electron.iconset"

mkdir -p "$BUILD_DIR"
rm -rf "$ICONSET_DIR"
mkdir -p "$ICONSET_DIR"

cat << 'EOF' > /tmp/gen_yuno_electron_icon.swift
import Cocoa

let size = CGFloat(1024)
let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: Int(size),
    pixelsHigh: Int(size),
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: 0,
    bitsPerPixel: 0
)!

NSGraphicsContext.saveGraphicsState()
let ctx = NSGraphicsContext(bitmapImageRep: rep)!
NSGraphicsContext.current = ctx

// Pure white Apple squircle background
let rect = CGRect(x: 44, y: 44, width: size - 88, height: size - 88)
let bgPath = NSBezierPath(roundedRect: rect, xRadius: 210, yRadius: 210)
NSColor.white.setFill()
bgPath.fill()

// Subtle light border
NSColor(red: 229/255, green: 229/255, blue: 234/255, alpha: 1).setStroke()
bgPath.lineWidth = 10
bgPath.stroke()

// Soft Apple gray dial
let dial = NSBezierPath(ovalIn: CGRect(x: 192, y: 192, width: 640, height: 640))
NSColor(red: 245/255, green: 245/255, blue: 247/255, alpha: 1).setFill()
dial.fill()
NSColor(red: 0/255, green: 113/255, blue: 227/255, alpha: 1).setStroke()
dial.lineWidth = 26
dial.stroke()

// Inner dashed ring
let innerRing = NSBezierPath(ovalIn: CGRect(x: 292, y: 292, width: 440, height: 440))
NSColor(red: 209/255, green: 209/255, blue: 214/255, alpha: 1).setStroke()
innerRing.lineWidth = 12
innerRing.setLineDash([20, 18], count: 2, phase: 0)
innerRing.stroke()

// Bottom half of compass needle (Apple Blue)
let southNeedle = NSBezierPath()
southNeedle.move(to: CGPoint(x: 512, y: 246))
southNeedle.line(to: CGPoint(x: 598, y: 512))
southNeedle.line(to: CGPoint(x: 426, y: 512))
southNeedle.close()
NSColor(red: 0/255, green: 113/255, blue: 227/255, alpha: 1).setFill()
southNeedle.fill()

// Top half of compass needle (Apple Orange)
let northNeedle = NSBezierPath()
northNeedle.move(to: CGPoint(x: 512, y: 778))
northNeedle.line(to: CGPoint(x: 598, y: 512))
northNeedle.line(to: CGPoint(x: 426, y: 512))
northNeedle.close()
NSColor(red: 255/255, green: 107/255, blue: 0/255, alpha: 1).setFill()
northNeedle.fill()

// Center pivot
let centerDot = NSBezierPath(ovalIn: CGRect(x: 468, y: 468, width: 88, height: 88))
NSColor.white.setFill()
centerDot.fill()
NSColor(red: 29/255, green: 29/255, blue: 31/255, alpha: 1).setStroke()
centerDot.lineWidth = 16
centerDot.stroke()

NSGraphicsContext.restoreGraphicsState()

let pngData = rep.representation(using: .png, properties: [:])!
try pngData.write(to: URL(fileURLWithPath: "/tmp/yuno2_electron_1024.png"))
EOF

swift /tmp/gen_yuno_electron_icon.swift
cp /tmp/yuno2_electron_1024.png "$BUILD_DIR/icon.png"

for sz in 16 32 128 256 512; do
  sips -z $sz $sz /tmp/yuno2_electron_1024.png --out "$ICONSET_DIR/icon_${sz}x${sz}.png" >/dev/null
  double=$((sz * 2))
  sips -z $double $double /tmp/yuno2_electron_1024.png --out "$ICONSET_DIR/icon_${sz}x${sz}@2x.png" >/dev/null
done

iconutil -c icns "$ICONSET_DIR" -o "$BUILD_DIR/icon.icns"
rm -rf "$ICONSET_DIR" /tmp/gen_yuno_electron_icon.swift /tmp/yuno2_electron_1024.png

echo "Generated $BUILD_DIR/icon.icns and $BUILD_DIR/icon.png"
