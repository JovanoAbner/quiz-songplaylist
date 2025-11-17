"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const STORAGE_KEY = "profile_info_v1";

type Profile = {
  name: string;
  nim: string;
  topic: string;
};

const DEFAULT_PROFILE: Profile = {
  name: "Jovano Abner",
  nim: "535240200",
  topic: "Music playlist app",
};

export default function Home() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Profile;
        setProfile((p) => ({ ...p, ...parsed }));
      } else {
        // Jika belum ada data, simpan DEFAULT_PROFILE agar tetap persist
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROFILE));
        setProfile(DEFAULT_PROFILE);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Profile is loaded from localStorage on mount. Saving and resetting
  // from the UI has been removed per request.

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }} className="py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-lg" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-5">
                <div className="mb-4" style={{ textAlign: 'center' }}>
                  <h1 style={{ fontSize: '2.5rem', color: '#1db954', marginBottom: '1rem' }}>♪</h1>
                  <h2 className="mb-2">Music Playlist</h2>
                  <p style={{ color: '#b3b3b3' }}>Jovano Abner</p>
                </div>

                <div className="mb-4 p-3" style={{ backgroundColor: '#0f0f0f', borderRadius: '8px', border: '1px solid #282828' }}>
                  <div className="mb-3">
                    <label className="form-label">Nama</label>
                    <div className="form-control-plaintext">{profile.name}</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">NIM</label>
                    <div className="form-control-plaintext">{profile.nim}</div>
                  </div>

                  <div className="mb-0">
                    <label className="form-label">Topik Project</label>
                    <div className="form-control-plaintext">{profile.topic}</div>
                  </div>
                </div>

                <p style={{ color: '#b3b3b3', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  Aplikasi musik yang memungkinkan Anda menambah, melihat detail, dan menghapus lagu dari playlist pribadi Anda. Semua data tersimpan secara lokal.
                </p>

                <div className="d-grid gap-2">
                  <Link href="/playlist" passHref legacyBehavior>
                    <Button variant="success" size="lg" style={{ fontWeight: '600', padding: '0.75rem', fontSize: '1rem' }} className="w-100">
                      ▶ Buka Playlist
                    </Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}
