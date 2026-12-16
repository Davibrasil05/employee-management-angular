import { Component, ElementRef, computed, effect, input, output, viewChild } from '@angular/core';
import { LucideX } from '@lucide/angular';
import { User } from '../../models/user.schema';
import { maskCardNumber } from '../../utils/card-mask';

interface DetailSection {
  title: string;
  items: { label: string; value: string }[];
}

// API returns dates like "1996-5-30", which Safari can't parse with new Date()
function formatBirthDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
}

@Component({
  selector: 'app-user-detail-modal',
  imports: [LucideX],
  templateUrl: './user-detail-modal.html',
})
export class UserDetailModal {
  user = input<User | null>(null);
  closed = output<void>();

  private dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  protected sections = computed<DetailSection[]>(() => {
    const u = this.user();
    if (!u) return [];

    return [
      {
        title: 'Dados pessoais',
        items: [
          { label: 'Nome', value: u.firstName },
          { label: 'Sobrenome', value: u.lastName },
          { label: 'Nome de solteira', value: u.maidenName || '-' },
          { label: 'Nome de usuário', value: u.username },
          { label: 'Data de nascimento', value: formatBirthDate(u.birthDate) },
          { label: 'Idade', value: `${u.age} anos` },
          { label: 'Sexo', value: u.gender === 'male' ? 'Masculino' : 'Feminino' },
          { label: 'Tipo sanguíneo', value: u.bloodGroup },
          { label: 'Altura', value: `${u.height} cm` },
          { label: 'Peso', value: `${u.weight} kg` },
          { label: 'Cor dos olhos', value: u.eyeColor },
        ],
      },
      {
        title: 'Contato',
        items: [
          { label: 'Email', value: u.email },
          { label: 'Telefone', value: u.phone },
        ],
      },
      {
        title: 'Endereço',
        items: [
          { label: 'Rua', value: u.address.address },
          { label: 'Cidade', value: u.address.city },
          { label: 'Estado', value: u.address.state },
          { label: 'CEP', value: u.address.postalCode },
          { label: 'País', value: u.address.country },
        ],
      },
      {
        title: 'Empresa',
        items: [
          { label: 'Nome', value: u.company.name },
          { label: 'Departamento', value: u.company.department },
          { label: 'Cargo', value: u.company.title },
          {
            label: 'Endereço',
            value: `${u.company.address.address}, ${u.company.address.city} - ${u.company.address.state}`,
          },
        ],
      },
      {
        title: 'Dados bancários',
        items: [
          { label: 'Bandeira', value: u.bank.cardType },
          { label: 'Cartão', value: maskCardNumber(u.bank.cardNumber) },
          { label: 'Validade', value: u.bank.cardExpire },
        ],
      },
    ];
  });

  constructor() {
    effect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (!dialog) return;

      if (this.user() && !dialog.open) dialog.showModal();
      if (!this.user() && dialog.open) dialog.close();
    });
  }

  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected onBackdropClick(event: MouseEvent): void {
    // Clicks on the content hit inner elements; only a click on the dialog itself is the backdrop
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
