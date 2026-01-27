import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt'; // Do generowania tokenów
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AssetsModule } from './assets/assets.module';
import { AuthController } from './auth/auth.controller'; // Kontroler logowania
import { AuthService } from './auth/auth.service'; // Logika logowania
import { User } from './users/user.entity'; // Tabela użytkowników

@Module({
  imports: [
    // 1. Zmienne środowiskowe (.env)
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. Konfiguracja Bazy Danych
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        // Ważne: fallback na 'localhost' dla pracy bez dockera
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'user'),
        password: config.get<string>('DB_PASSWORD', 'password123'),
        database: config.get<string>('DB_NAME', 'inventory_db'),
        // Automatyczne ładowanie wszystkich encji (Asset, User)
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // Automatyczne tworzenie tabel
      }),
      inject: [ConfigService],
    }),

    // 3. Rejestracja encji User w głównym module (potrzebne dla AuthService)
    TypeOrmModule.forFeature([User]),

    // 4. Konfiguracja JWT (Tokenów bezpieczeństwa)
    JwtModule.register({
      secret: 'TAJNY_KLUCZ_123', // W prawdziwym projekcie daj to do .env!
      signOptions: { expiresIn: '1h' }, // Token wygaśnie po godzinie
    }),

    // 5. Twój moduł sprzętu
    AssetsModule,
  ],
  controllers: [
    AppController,
    AuthController, // Dodany kontroler do obsługi /auth/login
  ],
  providers: [
    AppService,
    AuthService, // Dodany serwis z logiką hashowania i sprawdzania haseł
  ],
})
export class AppModule {}