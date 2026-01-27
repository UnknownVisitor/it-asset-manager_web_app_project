// frontend/src/App.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Table, Spinner, Alert, Badge, Button, Stack, Modal, Form, Navbar } from 'react-bootstrap';
import { Login } from './Login'; // <--- Importujemy komponent logowania

// --- TYPY ---
interface Asset {
  id: string;
  name: string;
  value: number;
  purchaseDate: string;
  isActive: boolean;
}

const INITIAL_FORM_STATE = { name: '', value: '', purchaseDate: '', isActive: true };

function App() {
  // --- STANY AUTENTYKACJI (NOWE) ---
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  // --- STANY APLIKACJI ---
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [offset, setOffset] = useState(0);
  const LIMIT = 5;

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  // --- EFEKT AUTENTYKACJI (NOWE) ---
  // To zarządza tokenem. Jak jest token -> doklej go do Axiosa. Jak nie ma -> wyczyść.
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
      fetchAssets(); // Pobierz dane dopiero jak mamy token
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
      setAssets([]); // Wyczyść dane z pamięci po wylogowaniu
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // --- API ---
  const fetchAssets = async () => {
    if (!token) return; // Nie pobieraj, jak nie jesteś zalogowany
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3000/assets?limit=${LIMIT}&offset=${offset}`);
      setAssets(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Nie udało się połączyć z serwerem API.');
      setLoading(false);
    }
  };

  // Odświeżanie przy paginacji (działa tylko jak jest token)
  useEffect(() => {
    if (token) fetchAssets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offset]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Czy na pewno chcesz usunąć ten element?')) return;
    try {
      await axios.delete(`http://localhost:3000/assets/${id}`);
      fetchAssets();
    } catch { alert('Błąd usuwania.'); }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.value || !formData.purchaseDate) {
      alert("Uzupełnij wszystkie pola!"); return;
    }
    try {
      const payload = { ...formData, value: Number(formData.value) };
      if (editingId) await axios.patch(`http://localhost:3000/assets/${editingId}`, payload);
      else await axios.post('http://localhost:3000/assets', payload);
      
      closeModal();
      fetchAssets();
    } catch { 
      alert('Błąd zapisu!'); 
    }
  };

  const handleLogout = () => {
    setToken(null);
    setOffset(0);
  };

  // --- HANDLERY ---
  const closeModal = () => { setShowModal(false); setEditingId(null); setFormData(INITIAL_FORM_STATE); };
  const openAdd = () => { setEditingId(null); setFormData(INITIAL_FORM_STATE); setShowModal(true); };
  
  const openEdit = (asset: Asset) => {
    setEditingId(asset.id);
    setFormData({
      name: asset.name,
      value: asset.value.toString(),
      purchaseDate: asset.purchaseDate ? new Date(asset.purchaseDate).toISOString().split('T')[0] : '',
      isActive: asset.isActive
    });
    setShowModal(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleInput = (e: React.ChangeEvent<any>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStatus = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, isActive: e.target.value === 'true' });
  };

  // --- WARUNEK LOGOWANIA (STRAŻNIK) ---
  if (!token) {
    return <Login onLoginSuccess={(t) => setToken(t)} />;
  }

  // --- GŁÓWNA APLIKACJA ---
  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4 border-bottom border-secondary">
        <Container>
          <Navbar.Brand className="fw-bold">💻 IT Asset Manager</Navbar.Brand>
          
          <Stack direction="horizontal" gap={2}>
            {/* Przycisk Wyloguj (NOWY) */}
            <Button variant="outline-danger" size="sm" onClick={handleLogout}>
              Wyloguj
            </Button>
            <div className="vr text-white" />
            <Button variant="outline-light" size="sm" onClick={fetchAssets} disabled={loading}>
              {loading ? '⏳' : 'Odśwież'}
            </Button>
            <Button variant="success" size="sm" onClick={openAdd} className="fw-bold px-3">
              Nowy Sprzęt
            </Button>
          </Stack>
        </Container>
      </Navbar>

      <Container>
        {error && <Alert variant="danger">{error}</Alert>}
        
        {loading ? (
          <div className="text-center mt-5"><Spinner animation="border" variant="light" /></div>
        ) : (
          <>
            {/* --- TABELA --- */}
            {assets.length === 0 ? (
               <div className="text-center p-5 text-muted">Brak sprzętu w bazie. Dodaj coś!</div>
            ) : (
              <Table striped bordered hover variant="dark" responsive className="shadow-sm align-middle">
                <thead className="table-secondary">
                  <tr>
                    <th>Nazwa</th>
                    <th className="text-end">Cena</th>
                    <th className="text-center">Data Zakupu</th>
                    <th className="text-center">Status</th>
                    <th className="text-center">Akcje</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.id}>
                      <td className="fw-bold text-white">{asset.name}</td>
                      <td className="text-end text-warning font-monospace">
                        {Number(asset.value).toFixed(2)} PLN
                      </td>
                      <td className="text-center text-white">
                        {new Date(asset.purchaseDate).toLocaleDateString()}
                      </td>
                      <td className="text-center">
                        {asset.isActive ? <Badge bg="success" pill>Aktywny</Badge> : <Badge bg="secondary" pill>Zutylizowany</Badge>}
                      </td>
                      <td className="text-center">
                        <Stack direction="horizontal" gap={2} className="justify-content-center">
                          <Button size="sm" variant="outline-info" onClick={() => openEdit(asset)}>✏️</Button>
                          <Button size="sm" variant="outline-danger" onClick={() => handleDelete(asset.id)}>🗑️</Button>
                        </Stack>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}

            <div className="d-flex justify-content-between align-items-center mt-4">
              <Button variant="outline-secondary" onClick={() => offset >= LIMIT && setOffset(offset - LIMIT)} disabled={offset === 0}>
                &larr; Poprzednia
              </Button>
              <span className="text-white small">Strona: {Math.floor(offset / LIMIT) + 1}</span>
              <Button variant="outline-secondary" onClick={() => setOffset(offset + LIMIT)} disabled={assets.length < LIMIT}>
                Następna &rarr;
              </Button>
            </div>
          </>
        )}

        {/* --- MODAL --- */}
        <Modal show={showModal} onHide={closeModal} backdrop="static" centered>
          <Modal.Header closeButton className="bg-dark text-white border-secondary">
            <Modal.Title>{editingId ? '✏️ Edytuj sprzęt' : '➕ Dodaj nowy sprzęt'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="bg-dark text-white">
            <Form>
              <Form.Group className="mb-3">
                <Form.Label className="text-muted small">NAZWA</Form.Label>
                <Form.Control 
                  type="text" name="name" 
                  value={formData.name || ''} onChange={handleInput} 
                  className="bg-secondary text-white border-0" autoFocus
                />
              </Form.Group>
              <div className="row">
                <div className="col-6">
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted small">WARTOŚĆ (PLN)</Form.Label>
                    <Form.Control 
                      type="number" name="value" 
                      value={formData.value || ''} onChange={handleInput} 
                      className="bg-secondary text-white border-0"
                    />
                  </Form.Group>
                </div>
                <div className="col-6">
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted small">DATA</Form.Label>
                    <Form.Control 
                      type="date" name="purchaseDate" 
                      value={formData.purchaseDate || ''} onChange={handleInput} 
                      className="bg-secondary text-white border-0"
                    />
                  </Form.Group>
                </div>
              </div>
              <Form.Group className="mb-3">
                <Form.Label className="text-muted small">STATUS</Form.Label>
                <Form.Select 
                  name="isActive" value={formData.isActive.toString()} onChange={handleStatus}
                  className="bg-secondary text-white border-0"
                >
                  <option value="true">🟢 Aktywny</option>
                  <option value="false">⚪ Nieaktywny</option>
                </Form.Select>
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer className="bg-dark border-secondary">
            <Button variant="link" className="text-muted" onClick={closeModal}>Anuluj</Button>
            <Button variant="primary" onClick={handleSave}>{editingId ? 'Zapisz' : 'Dodaj'}</Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
}

export default App;