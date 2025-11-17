import PlaylistManager from "../components/PlaylistManager";
import Link from "next/link";
import { Button } from "react-bootstrap";

export const metadata = {
  title: "Playlist - Music playlist app",
};

export default function PlaylistPage() {
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '2rem' }}>
      <header style={{ background: 'linear-gradient(135deg, #1db954 0%, #1aa34a 100%)', color: '#000', padding: '2rem 0', marginBottom: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '1rem', paddingRight: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>♪ Music Playlist</h1>
            <p style={{ marginBottom: '0', opacity: 0.9 }}>Kelola playlist musik Anda — tambah, lihat, dan hapus lagu.</p>
          </div>
          <Link href="/explore" passHref legacyBehavior>
            <Button variant="dark" style={{ fontWeight: '600' }}>
              🔍 Jelajahi Musik
            </Button>
          </Link>
        </div>
      </header>

      <PlaylistManager />
    </div>
  );
}
