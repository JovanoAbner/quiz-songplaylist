"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Row, Col, Card, Form, Button, Alert, Modal } from "react-bootstrap";

type Item = {
  id: string;
  title: string;
  artist?: string | null;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export default function PlaylistManager() {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [description, setDescription] = useState("");
  
  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editArtist, setEditArtist] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Load items on mount
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      setIsLoaded(false);
      const response = await fetch("/api/playlist");
      if (!response.ok) throw new Error("Failed to fetch items");
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching items:", error);
      setItems([]);
    } finally {
      setIsLoaded(true);
    }
  }

  async function addItem(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await fetch("/api/playlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          artist: artist.trim() || null,
          description: description.trim() || null,
        }),
      });
      
      if (!response.ok) throw new Error("Failed to create item");
      const newItem = await response.json();
      setItems((s) => [newItem, ...s]);
      setTitle("");
      setArtist("");
      setDescription("");
    } catch (error) {
      console.error("Error adding item:", error);
      alert("Gagal menambah item");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("Hapus item ini?")) return;
    
    try {
      const response = await fetch(`/api/playlist/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete item");
      setItems((s) => s.filter((it) => it.id !== id));
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Gagal menghapus item");
    }
  }

  function openEditModal(item: Item) {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditArtist(item.artist || "");
    setEditDescription(item.description || "");
    setShowEditModal(true);
  }

  async function updateItem() {
    if (!editingItem || !editTitle.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(`/api/playlist/${editingItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          artist: editArtist.trim() || null,
          description: editDescription.trim() || null,
        }),
      });
      
      if (!response.ok) throw new Error("Failed to update item");
      const updatedItem = await response.json();
      setItems((s) => s.map((it) => (it.id === editingItem.id ? updatedItem : it)));
      setShowEditModal(false);
      setEditingItem(null);
    } catch (error) {
      console.error("Error updating item:", error);
      alert("Gagal memperbarui item");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Container fluid className="py-4">
        <Row className="g-4">
          {/* Form Section */}
          <Col lg={4}>
            <Card className="shadow-lg" style={{ position: 'sticky', top: '20px', borderRadius: '12px' }}>
              <Card.Body>
                <Card.Title style={{ color: '#1db954', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                  ➕ Tambah Lagu
                </Card.Title>
                <Form onSubmit={addItem}>
                  <Form.Group className="mb-3">
                    <Form.Label>Judul Lagu</Form.Label>
                    <Form.Control
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Masukkan judul lagu"
                      style={{ borderRadius: '6px' }}
                      disabled={isLoading}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Artist</Form.Label>
                    <Form.Control
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      placeholder="Nama artist (opsional)"
                      style={{ borderRadius: '6px' }}
                      disabled={isLoading}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Deskripsi / Catatan</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tambah catatan tentang lagu ini..."
                      style={{ borderRadius: '6px' }}
                      disabled={isLoading}
                    />
                  </Form.Group>
                  <div className="d-grid">
                    <Button 
                      variant="success" 
                      type="submit" 
                      style={{ borderRadius: '6px', fontWeight: '600', padding: '0.65rem' }}
                      disabled={isLoading}
                    >
                      {isLoading ? "Menyimpan..." : "Tambah ke Playlist"}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Playlist List Section */}
          <Col lg={8}>
            <div className="mb-4">
              <h4 style={{ color: '#1db954', fontWeight: 'bold', fontSize: '1.4rem' }}>
                ♫ Playlist Saya
              </h4>
              <div style={{ width: '60px', height: '3px', background: '#1db954', borderRadius: '2px', marginTop: '0.5rem' }}></div>
            </div>

            {!isLoaded && (
              <Alert variant="secondary" style={{ borderRadius: '8px', textAlign: 'center', padding: '2rem' }}>
                <p style={{ marginBottom: '0' }}>⏳ Memuat playlist...</p>
              </Alert>
            )}
            {isLoaded && items.length === 0 && (
              <Alert variant="info" style={{ borderRadius: '8px', textAlign: 'center', padding: '2rem' }}>
                <p style={{ marginBottom: '0', fontSize: '1.1rem' }}>🎵 Playlist Anda kosong. Mulai tambahkan lagu!</p>
              </Alert>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
              {items.map((it, idx) => (
                <div key={it.id}>
                  <Card className="shadow-sm" style={{ borderRadius: '8px', overflow: 'hidden', transition: 'all 0.3s ease', cursor: 'pointer' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 8px 16px rgba(29, 185, 84, 0.3)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <Card.Body className="p-3">
                      <div className="d-flex justify-content-between align-items-start">
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                            <span style={{ color: '#1db954', fontWeight: 'bold', fontSize: '0.9rem', minWidth: '24px' }}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <h5 style={{ fontSize: '1.1rem', marginBottom: '0' }}>
                              <Link href={`/playlist/${it.id}`} style={{ color: '#1db954', fontWeight: '600', transition: 'color 0.2s', textDecoration: 'none' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#1ed760'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#1db954'}
                              >
                                {it.title}
                              </Link>
                            </h5>
                          </div>
                          {it.artist && (
                            <div style={{ color: '#b3b3b3', fontSize: '0.9rem', marginLeft: '2rem' }}>
                              👤 {it.artist}
                            </div>
                          )}
                          {it.description && (
                            <p style={{ marginTop: '0.5rem', marginBottom: '0', color: '#b3b3b3', fontSize: '0.85rem', marginLeft: '2rem', marginRight: '1rem' }}>
                              {it.description}
                            </p>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => openEditModal(it)}
                            aria-label={`Edit ${it.title}`}
                            style={{ borderRadius: '4px', fontSize: '0.85rem' }}
                          >
                            ✏️ Edit
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => deleteItem(it.id)}
                            aria-label={`Delete ${it.title}`}
                            style={{ borderRadius: '4px', fontSize: '0.85rem' }}
                          >
                            🗑️ Hapus
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Lagu</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Judul Lagu</Form.Label>
              <Form.Control
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Masukkan judul lagu"
                disabled={isLoading}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Artist</Form.Label>
              <Form.Control
                value={editArtist}
                onChange={(e) => setEditArtist(e.target.value)}
                placeholder="Nama artist (opsional)"
                disabled={isLoading}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Deskripsi / Catatan</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Tambah catatan tentang lagu ini..."
                disabled={isLoading}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" onClick={updateItem} disabled={isLoading}>
            {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
