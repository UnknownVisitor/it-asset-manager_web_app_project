// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  // Rejestracja (tylko żebyś mógł sobie stworzyć usera)
  async register(username: string, pass: string) {
    const hashedPassword = await bcrypt.hash(pass, 10); // Solenie i hashowanie
    const user = this.usersRepository.create({ username, password: hashedPassword });
    return this.usersRepository.save(user);
  }

  // Logowanie
  async login(username: string, pass: string) {
    const user = await this.usersRepository.findOne({ where: { username } });
    
    // Sprawdzamy czy user istnieje i czy hasło pasuje do hasha
    if (!user || !(await bcrypt.compare(pass, user.password))) {
      throw new UnauthorizedException('Błędne dane logowania');
    }

    // Jeśli ok, generujemy token
    const payload = { sub: user.id, username: user.username };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}