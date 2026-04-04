import { Component, inject, OnInit } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-switch-language',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './switch-language.component.html',
  styleUrl: './switch-language.component.scss'
})
export class SwitchLanguageComponent implements OnInit {
  private translateService = inject(TranslateService);
  currentLang: string = 'nl';

  ngOnInit() {
    this.currentLang = this.translateService.currentLang || localStorage.getItem('preferredLang') || 'nl';
  }

  switchLanguage(language: string) {
    this.translateService.use(language);
    this.currentLang = language;
    localStorage.setItem('preferredLang', language);
  }
}
