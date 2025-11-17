"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

type Item = {
  id: string;
  title: string;
  artist?: string | null;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export default function PlaylistDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params?.id) ? params.id[0] : params.id;

  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItem() {
      try {
        const res = await fetch(`/api/playlist/${id}`);
        if (!res.ok) {
          setItem(null);
        } else {
          const data = await res.json();
          setItem(data);
        }
      } catch (err) {
        setItem(null);
      } finally {
        setLoading(false);
      }
    }

    if (id) loadItem();
  }, [id]);

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '2rem' }}>
      <header style={{ background: 'linear-gradient(135deg, #1db954 0%, #1aa34a 100%)', color: '#000', padding: '2rem 0', marginBottom: '2rem' }}>
        <Container>
          <Button 
            variant="dark" 
            size="sm"
            onClick={() => router.back()}
            style={{ borderColor: '#1db954', fontWeight: '600', marginBottom: '1rem' }}
          >
            ← Kembali ke Playlist
          </Button>
        </Container>
      </header>

      <Container>
        <Row className="justify-content-center">
          <Col lg={6}>
            {loading && (
              <Card className="shadow-lg" style={{ borderRadius: '12px', textAlign: 'center', padding: '3rem 2rem' }}>
                <h5>Memuat detail lagu...</h5>
              </Card>
            )}

            {!loading && !item && (
              <Card className="shadow-lg" style={{ borderRadius: '12px', textAlign: 'center', padding: '3rem 2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <h5 style={{ color: '#b3b3b3' }}>Lagu Tidak Ditemukan</h5>
                <p style={{ color: '#b3b3b3' }}>Item tidak ditemukan di database.</p>
              </Card>
            )}

            {!loading && item && (
              <Card className="shadow-lg" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ background: 'linear-gradient(135deg, #1db954 0%, #1aa34a 100%)', padding: '2rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>♫</div>
                  <h2 style={{ color: '#000', marginBottom: '0.5rem', fontWeight: 'bold' }}>{item.title}</h2>
                  {item.artist && (
                    <p style={{ color: '#000', opacity: 0.9, marginBottom: '0' }}>{item.artist}</p>
                  )}
                </div>
                <Card.Body className="p-4">
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h6 style={{ color: '#1db954', fontWeight: 'bold', marginBottom: '0.5rem' }}>📝 Deskripsi</h6>
                    {item.description ? (
                      <p style={{ color: '#b3b3b3', lineHeight: '1.6' }}>{item.description}</p>
                    ) : (
                      <p style={{ color: '#b3b3b3', fontStyle: 'italic' }}>Tidak ada deskripsi untuk lagu ini.</p>
                    )}
                  </div>

                  <div style={{ borderTop: '1px solid #282828', paddingTop: '1rem' }}>
                    <h6 style={{ color: '#1db954', fontWeight: 'bold', marginBottom: '0.5rem' }}>ℹ️ Informasi</h6>
                    <div style={{ fontSize: '0.9rem' }}>
                      {item.artist && (
                        <p style={{ color: '#b3b3b3', marginBottom: '0.5rem' }}>
                          <strong>Artist:</strong> {item.artist}
                        </p>
                      )}
                      <p style={{ color: '#b3b3b3', marginBottom: '0' }}>
                        <strong>ID:</strong> <code style={{ color: '#1db954', fontSize: '0.85rem' }}>{item.id}</code>
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </main>
  );
}
