# IT Asset Manager

Prosta aplikacja typu CRUD do ewidencji sprzętu IT w firmie. Projekt realizowany w ramach laboratorium z Inżynierii Oprogramowania (zakres: Backend + Frontend + Baza Danych).

## 🛠 Technologie

- **Backend:** Node.js, NestJS
- **Baza danych:** PostgreSQL
- **ORM:** TypeORM
- **Konteneryzacja:** Docker, Docker Compose

## 📋 Założenia projektowe (Domena)

Aplikacja służy do rejestrowania zasobów firmowych (laptopów, monitorów itp.).

**Główne funkcjonalności (CRUD):**
1. **Dodawanie sprzętu:** Zapis nazwy, opisu, ceny i daty zakupu.
2. **Przeglądanie listy:** Wyświetlanie sprzętu z paginacją (stronicowanie).
3. **Edycja:** Możliwość poprawy danych o sprzęcie.
4. **Usuwanie:** Usunięcie rekordu z bazy.

## 🗄 Model Danych

Główna encja: **Asset** (Zasób)

| Pole | Typ | Opis |
| :--- | :--- | :--- |
| `id` | UUID | Unikalny identyfikator |
| `name` | String | Nazwa sprzętu (pole tekstowe) |
| `description` | String | Opis dodatkowy (pole tekstowe) |
| `value` | Decimal | Cena zakupu (pole liczbowe) |
| `purchaseDate` | Date | Data zakupu (pole daty) |
| `isActive` | Boolean | Status sprzętu |

## 🔌 API Endpoints

Aplikacja wystawia REST API na porcie `3000`:

### Zasoby (Assets)
- `GET /assets` – Pobiera listę wszystkich sprzętów (obsługuje parametry `?limit=20&offset=0`).
- `GET /assets/:id` – Pobiera szczegóły jednego urządzenia.
- `POST /assets` – Tworzy nowe urządzenie.
  - Body: `{ "name": "...", "value": 100, "purchaseDate": "..." }`
- `PATCH /assets/:id` – Aktualizuje dane urządzenia.
- `DELETE /assets/:id` – Usuwa urządzenie.

## 🚀 Uruchomienie projektu (Docker)

Wymagany jest zainstalowany Docker i Docker Compose.

1. **Uruchomienie środowiska:**
   W głównym folderze projektu wpisz:
   ```bash
   docker-compose up -d
