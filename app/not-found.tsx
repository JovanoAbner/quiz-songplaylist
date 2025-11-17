"use client";

import Link from "next/link";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div style={{ textAlign: "center" }}>
              {/* Large 404 */}
              <div style={{ marginBottom: "2rem" }}>
                <div
                  style={{
                    fontSize: "8rem",
                    fontWeight: "900",
                    background: "linear-gradient(135deg, #1db954 0%, #1ed760 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    marginBottom: "0",
                    lineHeight: "1",
                  }}
                >
                  404
                </div>
              </div>

              {/* Title */}
              <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1rem", color: "#fff" }}>
                🎵 Lagu Tidak Ditemukan!
              </h1>

              {/* Subtitle */}
              <p style={{ fontSize: "1.2rem", color: "#b3b3b3", marginBottom: "2rem", lineHeight: "1.6" }}>
                Halaman yang Anda cari tidak ada atau telah dihapus. Seperti lagu yang hilang dari playlist, halaman ini tidak dapat ditemukan.
              </p>

              {/* Decorative music notes */}
              <div style={{ marginBottom: "2rem", fontSize: "3rem" }}>
                <span style={{ animation: "bounce 1s infinite", display: "inline-block" }}>♪</span>
                <span style={{ animation: "bounce 1s infinite 0.2s", display: "inline-block", margin: "0 1rem" }}>♫</span>
                <span style={{ animation: "bounce 1s infinite 0.4s", display: "inline-block" }}>♪</span>
              </div>

              {/* Error message */}
              <div style={{
                background: "rgba(255, 193, 7, 0.1)",
                border: "1px solid rgba(255, 193, 7, 0.3)",
                borderRadius: "8px",
                padding: "1.5rem",
                marginBottom: "2rem",
              }}>
                <p style={{ marginBottom: "0", color: "#ffc107" }}>
                  ⚠️ Status: Halaman tidak ditemukan (404)
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/playlist" passHref legacyBehavior>
                  <Button
                    variant="success"
                    size="lg"
                    style={{
                      borderRadius: "8px",
                      fontWeight: "600",
                      padding: "0.75rem 2rem",
                    }}
                  >
                    ♫ Kembali ke Playlist
                  </Button>
                </Link>
                <Link href="/" passHref legacyBehavior>
                  <Button
                    variant="outline-light"
                    size="lg"
                    style={{
                      borderRadius: "8px",
                      fontWeight: "600",
                      padding: "0.75rem 2rem",
                    }}
                  >
                    🏠 Ke Beranda
                  </Button>
                </Link>
              </div>

              {/* Additional Info */}
              <div style={{ marginTop: "3rem", padding: "1.5rem", backgroundColor: "rgba(29, 185, 84, 0.1)", borderRadius: "8px" }}>
                <p style={{ color: "#b3b3b3", marginBottom: "0.5rem" }}>
                  💡 Saran:
                </p>
                <ul style={{ color: "#b3b3b3", textAlign: "left", margin: "0" }}>
                  <li>Periksa kembali URL yang Anda masukkan</li>
                  <li>Klik link di navigasi untuk halaman yang valid</li>
                  <li>Jelajahi halaman lain di aplikasi Music Playlist</li>
                </ul>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* CSS Animation */}
      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </main>
  );
}
