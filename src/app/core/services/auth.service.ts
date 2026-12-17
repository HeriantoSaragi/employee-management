import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {  
    private readonly validUsername = 'admin';
    private readonly validPassword = 'admin123';

    readonly isLoggedIn = signal(sessionStorage.getItem('SESSION_KEY') === 'true');

    login(username: string, password: string): boolean {
        if (username === this.validUsername && password === this.validPassword) {
            sessionStorage.setItem('SESSION_KEY', 'true');
            this.isLoggedIn.set(true);
            return true;
        }
        return false;
    }

    logout(): void {
        sessionStorage.removeItem('SESSION_KEY');
        this.isLoggedIn.set(false);
    }   
}