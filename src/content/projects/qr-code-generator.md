---
title: QR Code Generator
summary: A web app for making QR codes with custom colours and sizes, a dark mode, and one-click Base64 copy.
domain: Web
stack: [JavaScript, HTML, CSS]
order: 4
links:
  repo: https://github.com/razwanabdullah/qr-code-generator
image:
  src: /projects/qr-code-generator.jpg
  alt: The QR Code Generator in light and dark mode, showing a QR code for razwanabdullah.github.io with download and Base64 copy buttons
  caption: Light and dark mode side by side. The QR code here links to this website.
snippet:
  file: script.js
  code: |
    const qrCode = new QRCode(qrContainer, {
      text: qrText,
      width: qrSize,
      height: qrSize,
      colorDark: qrColor,
      correctLevel: QRCode.CorrectLevel.H
    });
---

## What it does

Type text or a URL and get a QR code, with your choice of colours and size. It has a dark mode and copies the image as Base64 in one click.
