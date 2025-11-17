"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";

type Track = {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  trackPrice?: number;
  releaseDate?: string;
};

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError("");
    setHasSearched(true);

    try {
      // iTunes Search API
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          searchQuery
        )}&media=music&limit=20`
      );

      if (!response.ok) throw new Error("Failed to fetch from iTunes API");

      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        // Filter untuk hanya menampilkan track (bukan album atau artist)
        const tracksData = data.results.filter((item: any) => item.kind === "song");
        setTracks(tracksData);
        
        if (tracksData.length === 0) {
          setError("Tidak ada lagu yang ditemukan. Coba cari dengan query berbeda.");
        }
      } else {
        setError("Tidak ada hasil yang ditemukan untuk pencarian Anda.");
        setTracks([]);
      }
    } catch (err) {
      console.error("Error searching iTunes:", err);
      setError("Terjadi kesalahan saat mencari. Silakan coba lagi.");
      setTracks([]);
    } finally {
      setIsLoading(false);
    }
  }

  function addToPlaylist(track: Track) {
    const item = {
      title: track.trackName,
      artist: track.artistName,
      description: `Album: ${track.collectionName || "Unknown"} | Harga: $${(track.trackPrice || 0).toFixed(2)}`,
    };

    // Simpan ke localStorage dengan key khusus untuk di-process oleh PlaylistManager
    const newItemData = {
      title: item.title,
      artist: item.artist,
      description: item.description,
    };

    // Trigger POST ke API
    fetch("/api/playlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItemData),
    })
      .then((res) => res.json())
      .then(() => {
        alert(`✓ "${track.trackName}" ditambahkan ke playlist!`);
      })
      .catch(() => {
        alert("Gagal menambahkan ke playlist");
      });
  }

  return (
    <main style={{ minHeight: "100vh", paddingTop: "2rem", paddingBottom: "2rem" }}>
      <Container>
        <Row className="mb-5">
          <Col md={12}>
            <div className="mb-4" style={{ textAlign: "center" }}>
              <h1 style={{ fontSize: "2.5rem", color: "#1db954", marginBottom: "1rem" }}>
                🎵 Jelajahi Musik
              </h1>
              <p style={{ color: "#b3b3b3", fontSize: "1.1rem" }}>
                Cari lagu favorit Anda dari iTunes dan tambahkan ke playlist
              </p>
            </div>

            <Card className="shadow-lg" style={{ borderRadius: "12px", marginBottom: "2rem" }}>
              <Card.Body className="p-4">
                <Form onSubmit={handleSearch}>
                  <Form.Group className="mb-0">
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Form.Control
                        placeholder="Cari lagu, artist, atau album..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        disabled={isLoading}
                        style={{
                          borderRadius: "8px",
                          padding: "0.75rem",
                          fontSize: "1rem",
                        }}
                      />
                      <Button
                        variant="success"
                        type="submit"
                        disabled={isLoading}
                        style={{
                          borderRadius: "8px",
                          fontWeight: "600",
                          padding: "0 2rem",
                        }}
                      >
                        {isLoading ? (
                          <>
                            <Spinner animation="border" size="sm" className="me-2" />
                            Mencari...
                          </>
                        ) : (
                          "🔍 Cari"
                        )}
                      </Button>
                    </div>
                  </Form.Group>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Error Messages */}
        {error && (
          <Row className="mb-4">
            <Col md={12}>
              <Alert variant="warning" style={{ borderRadius: "8px" }}>
                {error}
              </Alert>
            </Col>
          </Row>
        )}

        {/* Search Results */}
        {hasSearched && !isLoading && tracks.length === 0 && !error && (
          <Row>
            <Col md={12}>
              <Alert variant="info" style={{ borderRadius: "8px", textAlign: "center", padding: "2rem" }}>
                Tidak ada lagu yang ditemukan. Coba cari dengan kata kunci yang berbeda.
              </Alert>
            </Col>
          </Row>
        )}

        {tracks.length > 0 && (
          <Row>
            <Col md={12}>
              <h3 style={{ color: "#1db954", marginBottom: "1.5rem", fontWeight: "bold" }}>
                📋 Hasil Pencarian ({tracks.length} lagu)
              </h3>
            </Col>
            {tracks.map((track) => (
              <Col md={6} lg={4} key={track.trackId} className="mb-4">
                <Card
                  className="shadow-sm h-100"
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 8px 16px rgba(29, 185, 84, 0.3)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {track.artworkUrl100 && (
                    <div
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        height: "180px",
                        background: "#0f0f0f",
                      }}
                    >
                      <img
                        src={track.artworkUrl100}
                        alt={track.trackName}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  )}
                  <Card.Body>
                    <Card.Title style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                      {track.trackName}
                    </Card.Title>
                    <Card.Text style={{ color: "#b3b3b3", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                      👤 {track.artistName}
                    </Card.Text>
                    {track.collectionName && (
                      <Card.Text style={{ color: "#b3b3b3", fontSize: "0.85rem", marginBottom: "0.5rem" }}>
                        💿 {track.collectionName}
                      </Card.Text>
                    )}
                    {track.trackPrice !== undefined && (
                      <Card.Text style={{ color: "#1db954", fontSize: "0.85rem", marginBottom: "1rem", fontWeight: "600" }}>
                        💰 ${(track.trackPrice || 0).toFixed(2)}
                      </Card.Text>
                    )}
                    {track.previewUrl && (
                      <div className="mb-3">
                        <audio
                          controls
                          style={{
                            width: "100%",
                            height: "32px",
                            borderRadius: "6px",
                          }}
                        >
                          <source src={track.previewUrl} type="audio/mpeg" />
                          Browser Anda tidak mendukung audio player.
                        </audio>
                      </div>
                    )}
                    <Button
                      variant="success"
                      onClick={() => addToPlaylist(track)}
                      className="w-100"
                      style={{
                        borderRadius: "6px",
                        fontWeight: "600",
                      }}
                    >
                      ➕ Tambah ke Playlist
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}

        {/* Back Link */}
        <Row className="mt-5">
          <Col md={12}>
            <Link href="/playlist" passHref legacyBehavior>
              <Button variant="outline-secondary" style={{ borderRadius: "8px" }}>
                ← Kembali ke Playlist
              </Button>
            </Link>
          </Col>
        </Row>
      </Container>
    </main>
  );
}
