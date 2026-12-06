// Uploaded images (S3) are absolute URLs. Passing them through Next's image
// optimizer makes the server fetch them, which fails when S3 resolves to an
// address Next treats as private (e.g. NAT64 networks) and needs the host in
// remotePatterns. Let the browser load them directly instead.
export function isRemoteImage(src: unknown): boolean {
  return typeof src === "string" && /^https?:\/\//i.test(src);
}
