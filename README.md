# 💻 IT Asset Manager

Kompletny system typu CRUD do ewidencji sprzętu IT w firmie. Projekt realizowany w ramach laboratorium z Inżynierii Oprogramowania, obejmujący **Backend (NestJS)**, **Frontend (React)** oraz **Bazę Danych (PostgreSQL)** uruchamiane w kontenerach Docker.

## 🛠 Technologie

### Backend
- **Framework:** NestJS (Node.js)
- **Baza danych:** PostgreSQL 15
- **ORM:** TypeORM
- **Autentykacja:** JWT (JSON Web Token), Passport, Bcrypt
- **Walidacja:** class-validator (DTO)

### Frontend
- **Framework:** React (Vite)
- **Język:** TypeScript
- **Komunikacja:** Axios
- **UI:** Bootstrap (React-Bootstrap) - Dark Mode

### Infrastruktura
- **Konteneryzacja:** Docker, Docker Compose
- **Narzędzia:** Adminer (zarządzanie bazą przez WWW)

## 📋 Funkcjonalności

Aplikacja umożliwia zarządzanie cyklem życia zasobów sprzętowych oraz kontrolę dostępu użytkowników.

1.  **Autentykacja i Bezpieczeństwo:**
    - Rejestracja i logowanie użytkowników.
    - Zabezpieczenie widoków (Frontend) i endpointów (Backend) tokenem JWT.
    - Hashowanie haseł w bazie danych (bcrypt).
2.  **Zarządzanie Zasobami (CRUD):**
    - **Dodawanie:** Formularz z walidacją danych (cena > 0, wymagana nazwa).
    - **Przeglądanie:** Tabela z paginacją (stronicowanie po stronie serwera).
    - **Edycja:** Modyfikacja danych w oknie modalnym.
    - **Usuwanie:** Usuwanie rekordów z potwierdzeniem.
3.  **Interfejs Użytkownika:**
    - Responsywny design (RWD).
    - Obsługa błędów i stanów ładowania (spinners).
    - Automatyczne wylogowanie po wygaśnięciu tokena.

## 🚀 Uruchomienie projektu

Wymagany jest zainstalowany **Docker Desktop**.

1.  **Pobranie i uruchomienie:**
    W głównym folderze projektu wpisz w terminalu:
    ```bash
    docker-compose up -d --build
    ```

2.  **Dostęp do aplikacji:**
    Po około 30 sekundach (gdy kontenery się uruchomią), usługi są dostępne pod adresami:

    | Usługa | Adres URL | Opis |
    | :--- | :--- | :--- |
    | **Frontend** | [http://localhost:5173](http://localhost:5173) | Główna aplikacja (UI) |
    | **Backend API** | [http://localhost:3000/assets](http://localhost:3000/assets) | Surowe dane JSON |
    | **Adminer** | [http://localhost:8080](http://localhost:8080) | Podgląd bazy danych |

    > **Domyślne dane do Adminera:**
    > - Serwer: `db`
    > - Użytkownik: `user`
    > - Hasło: `password123`
    > - Baza: `inventory_db`

## 🗄 Model Danych

### Encja: Asset (Zasób)
| Pole | Typ | Opis |
| :--- | :--- | :--- |
| `id` | Number | Unikalny identyfikator (Auto-Increment) |
| `name` | String | Nazwa sprzętu |
| `value` | Decimal(10,2) | Wartość zakupu (PLN) |
| `purchaseDate` | Date | Data zakupu |
| `isActive` | Boolean | Status (Aktywny / Zutylizowany) |

### Encja: User (Użytkownik)
| Pole | Typ | Opis |
| :--- | :--- | :--- |
| `id` | Number | ID użytkownika |
| `username` | String | Unikalny login (Unique) |
| `password` | String | Zahashowane hasło (niejawne) |

## 🔌 API Endpoints

Aplikacja wystawia REST API na porcie `3000`.

### 🔐 Autentykacja (Publiczne)
- `POST /auth/register` – Rejestracja nowego użytkownika.
  - Body: `{ "username": "admin", "password": "123" }`
- `POST /auth/login` – Logowanie (zwraca `access_token`).

### 📦 Zasoby (Chronione - Wymagany Bearer Token)
Wszystkie poniższe zapytania wymagają nagłówka `Authorization: Bearer <token>`.

- `GET /assets` – Pobiera listę (obsługuje parametry `?limit=5&offset=0`).
- `POST /assets` – Tworzy nowy zasób.
- `PATCH /assets/:id` – Aktualizuje zasób.
- `DELETE /assets/:id` – Usuwa zasób.

## 📂 Struktura Projektu

```text
.
├── backend/            # Kod źródłowy API (NestJS + TypeORM)
├── frontend/           # Kod źródłowy interfejsu (React + Vite)
├── docker-compose.yml  # Konfiguracja orkiestracji kontenerów
└── README.md           # Dokumentacja projektu
