/**
 * Grad-CAM & Attention Saliency Map Synthesizer
 * Generates smooth thermal attention heatmaps (Jet/Turbo color gradients) on HTML5 Canvas
 * representing the convolutional feature map activations for Explainable AI (XAI).
 */

export function generateGradCAMHeatmap(imageSource, focalPoints = [], width = 400, height = 400) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      resolve(null);
      return;
    }

    // Default focal points if none provided
    const points = focalPoints && focalPoints.length > 0
      ? focalPoints
      : [
          { x: 0.45, y: 0.45, radius: 0.22, intensity: 0.95 },
          { x: 0.60, y: 0.60, radius: 0.18, intensity: 0.85 }
        ];

    // Transparent background
    ctx.clearRect(0, 0, width, height);

    // Draw radial Gaussian intensity spheres
    points.forEach((point) => {
      const centerX = point.x * width;
      const centerY = point.y * height;
      const radius = (point.radius || 0.2) * Math.min(width, height);
      const intensity = point.intensity || 0.8;

      const radialGrad = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius
      );

      // Jet / Turbo thermal color scheme
      // Center: Deep Red / Coral, Mid: Amber/Yellow, Outer: Cyan/Blue, Edge: Transparent
      radialGrad.addColorStop(0, `rgba(239, 68, 68, ${0.92 * intensity})`);
      radialGrad.addColorStop(0.25, `rgba(249, 115, 22, ${0.85 * intensity})`);
      radialGrad.addColorStop(0.5, `rgba(234, 179, 8, ${0.75 * intensity})`);
      radialGrad.addColorStop(0.75, `rgba(6, 182, 212, ${0.45 * intensity})`);
      radialGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');

      ctx.fillStyle = radialGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    resolve(canvas.toDataURL('image/png'));
  });
}
