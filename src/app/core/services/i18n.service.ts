import { Injectable, signal } from '@angular/core';

export type SupportedLocale = 'en' | 'hi' | 'mr';

const TRANSLATIONS: Record<SupportedLocale, Record<string, string>> = {
  en: {
    'app.title': 'Enterprise Workforce Management Platform',
    'nav.dashboard': 'Dashboard',
    'nav.employees': 'Employees',
    'nav.departments': 'Departments',
    'nav.projects': 'Projects',
    'nav.tasks': 'Tasks',
    'nav.attendance': 'Attendance',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    'auth.login': 'Sign In',
    'auth.logout': 'Sign Out',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.search': 'Search',
    'common.loading': 'Loading...',
  },
  hi: {
    'app.title': 'एंटरप्राइज़ वर्कफोर्स प्रबंधन प्लेटफ़ॉर्म',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.employees': 'कर्मचारी',
    'nav.departments': 'विभाग',
    'nav.projects': 'परियोजनाएं',
    'nav.tasks': 'कार्य',
    'nav.attendance': 'उपस्थिति',
    'nav.reports': 'रिपोर्ट',
    'nav.settings': 'सेटिंग्स',
    'auth.login': 'साइन इन',
    'auth.logout': 'साइन आउट',
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.search': 'खोजें',
    'common.loading': 'लोड हो रहा है...',
  },
  mr: {
    'app.title': 'एंटरप्राइज वर्कफोर्स व्यवस्थापन प्लॅटफॉर्म',
    'nav.dashboard': 'डॅशबोर्ड',
    'nav.employees': 'कर्मचारी',
    'nav.departments': 'विभाग',
    'nav.projects': 'प्रकल्प',
    'nav.tasks': 'कार्ये',
    'nav.attendance': 'हजेरी',
    'nav.reports': 'अहवाल',
    'nav.settings': 'सेटिंग्ज',
    'auth.login': 'साइन इन',
    'auth.logout': 'साइन आउट',
    'common.save': 'जतन करा',
    'common.cancel': 'रद्द करा',
    'common.search': 'शोध',
    'common.loading': 'लोड होत आहे...',
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly _locale = signal<SupportedLocale>(
    (typeof localStorage !== 'undefined'
      ? (localStorage.getItem('ewmp_locale') as SupportedLocale)
      : null) ?? 'en',
  );

  readonly locale = this._locale.asReadonly();

  setLocale(locale: SupportedLocale): void {
    this._locale.set(locale);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('ewmp_locale', locale);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }

  translate(key: string, params?: Record<string, string>): string {
    let text = TRANSLATIONS[this._locale()][key] ?? TRANSLATIONS.en[key] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{{${k}}}`, v);
      });
    }
    return text;
  }

  instant(key: string): string {
    return this.translate(key);
  }
}
