import { Component, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, min, minLength, required, validate, email, pattern } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { RegisterData } from '../../models/model.register';
import { Button } from '../../components/button/button';

@Component({
  imports: [FormField, FormRoot, RouterLink, Button],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {


  protected readonly years = this.buildYears();

  private buildYears(): number[] {
    const currentYear = new Date().getFullYear();
    const years: number[] = [];
    for (let year = currentYear; year >= 1900; year--) {
      years.push(year);
    }
    return years;
  }
  user = signal<RegisterData>({ username: '', email: '', password: '', confirmPassword: '', birthYear: '', acceptTerms: false })

  userForm = form(this.user, (path) => {
    required(path.username, { message: 'Le pseudo est obligatoire.' });
    maxLength(path.username, 32, { message: 'Le pseudo ne doit pas dépasser 32 caractères.' });
    required(path.email, { message: "L'email est obligatoire." });
    email(path.email, { message: "L'email n'est pas valide." });
    required(path.birthYear, { message: "L'année de naissance est obligatoire." });
    required(path.password, { message: 'Le mot de passe est obligatoire.' });
    minLength(path.password, 16, { message: 'Le mot de passe doit contenir au moins 16 caractères.' });
    maxLength(path.password, 255, { message: 'Le mot de passe ne doit pas dépasser 255 caractères.' });
    pattern(path.password, /[A-Z]/, { message: 'Le mot de passe doit contenir au moins une majuscule.' });
    pattern(path.password, /[a-z]/, { message: 'Le mot de passe doit contenir au moins une minuscule.' });
    pattern(path.password, /[0-9]/, { message: 'Le mot de passe doit contenir au moins un chiffre.' });
    pattern(path.password, /[^A-Za-z0-9]/, { message: 'Le mot de passe doit contenir au moins un caractère spécial.' });
    required(path.confirmPassword, { message: 'La confirmation du mot de passe est obligatoire.' });
    minLength(path.confirmPassword, 16, { message: 'La confirmation du mot de passedoit contenir au moins 16 caractères.' });
    maxLength(path.confirmPassword, 255, { message: 'La confirmation du mot de passe ne doit pas dépasser 255 caractères.' });
    pattern(path.confirmPassword, /[A-Z]/, { message: 'La confirmation du mot de passe doit contenir au moins une majuscule.' });
    pattern(path.confirmPassword, /[a-z]/, { message: 'La confirmation du mot de passe doit contenir au moins une minuscule.' });
    pattern(path.confirmPassword, /[0-9]/, { message: 'La confirmation du mot de passe doit contenir au moins un chiffre.' });
    pattern(path.confirmPassword, /[^A-Za-z0-9]/, { message: 'La confirmation du mot de passe doit contenir au moins un caractère spécial.' });
    validate(path.acceptTerms, ({ value }) => value() ? undefined
      : { kind: 'termsNotAccepted', message: "Tu dois accepter les conditions générales d'utilisation." }
    );
  },
    { submission: { action: async () => this.send() } }
  );


  // Œil : mot de passe et confirmation masqués au départ
  protected readonly isPasswordHidden = signal(true);
  protected readonly isConfirmPasswordHidden = signal(true);

  protected togglePassword(): void {
    this.isPasswordHidden.update((isHidden) => !isHidden);
  }

  protected toggleConfirmPassword(): void {
    this.isConfirmPasswordHidden.update((isHidden) => !isHidden);
  }

  async send(): Promise<void> {
    // Appel à l'API pour enregistrer l'utilisateur
    this.user.set({ username: '', email: '', password: '', confirmPassword: '', birthYear: '', acceptTerms: false });
    this.userForm().reset();
  }
}
