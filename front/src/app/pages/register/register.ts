import { Component, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, min, minLength, required, validate, email} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { RegisterData, SentUser } from '../../models/model.register';

@Component({
  imports: [FormField, FormRoot, RouterLink],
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
    required(path.birthYear, { message: "Choisis ton année de naissance." });
    required(path.password, { message: 'Le mot de passe est obligatoire' });
    required(path.confirmPassword, { message: 'La confirmation du mot de passe est obligatoire' });
    maxLength(path.password, 255, { message: 'Le mot de passe ne doit pas dépasser 255 caractères.' });
    maxLength(path.confirmPassword, 255, { message: 'Le mot de pass ne doit pas dépasser 255 caractères.' });
    validate(path.acceptTerms, ({ value }) => value() ? undefined
      : { kind: 'termsNotAccepted', message: "Tu dois accepter les conditions générales d'utilisation." }
    );
  },
    { submission: { action: async () => this.send() } }
  );



  sent = signal<SentUser | null>(null);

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
   // On retire les mots de passe : on ne garde que les infos du profil
  const { password, confirmPassword, ...userWithoutPassword } = this.user();
  this.sent.set(userWithoutPassword);
    this.user.set({ username: '', email: '', password: '', confirmPassword: '', birthYear: '', acceptTerms: false });
    this.userForm().reset();
  }
}
