/** Peaking biquads and optional Butterworth high-pass at the Lab engine's 48 kHz. */
export function createEqResponse(bands: readonly { frequency: number; gain: number; q?: number }[], highPassHz = 0) {
  const radians = Math.PI / 24000;
  const peaks = bands.map(({ frequency, gain, q = 1 }) => {
    const w = frequency * radians;
    const a = 10 ** (gain / 40);
    const alpha = Math.sin(w) / (2 * q);
    return { center: Math.cos(w), numerator: alpha * a, denominator: alpha / a };
  });
  const cutoff = Math.cos(highPassHz * radians);
  const damping = Math.sin(highPassHz * radians) * Math.SQRT1_2;
  // Divide numerator and denominator by 2 z^-1 on the unit circle.
  // The real part of both peak polynomials becomes cos(w) - cos(w0).
  return (hz: number) => {
    const c = Math.cos(hz * radians);
    const s = Math.sin(hz * radians);
    let power = 1;
    if (highPassHz > 0) {
      power = ((1 + cutoff) * (c - 1) / 2) ** 2 / ((c - cutoff) ** 2 + (s * damping) ** 2);
    }
    for (const peak of peaks) {
      const real = (c - peak.center) ** 2;
      power *= (real + (s * peak.numerator) ** 2) / (real + (s * peak.denominator) ** 2);
    }
    return 10 * Math.log10(Math.max(power, 1e-20));
  };
}
