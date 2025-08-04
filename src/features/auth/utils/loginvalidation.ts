// ✅ Phone number must be 10 digits
export function validatePhone(phone: string): boolean {
    return /^\d{10}$/.test(phone.trim());
  }
  
  // ✅ Password must be at least 6 characters
  export function validatePassword(password: string): boolean {
    return password.trim().length >= 6;
  }
  
  // ✅ First name must be at least 2 characters, letters only
  export function validateFirstName(name: string): boolean {
    return /^[A-Za-z]{2,}$/.test(name.trim());
  }
  
  // ✅ Last name must be at least 2 characters, letters only
  export function validateLastName(name: string): boolean {
    return /^[A-Za-z]{2,}$/.test(name.trim());
  }
  
  // ✅ Agreement checkbox must be checked
  export function validateAgreement(agree: boolean): boolean {
    return agree === true;
  }
  
  // ✅ Optional: Email validation (if used in future)
  export function validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
  }
  
  // ✅ Centralized field-specific error helpers (recommended)
  
  // --- LOGIN + REGISTER SHARED ---
  export function getPhoneError(phone: string): string {
    if (!phone.trim()) return 'Phone number is required.';
    if (!validatePhone(phone)) return 'Phone number must be 10 digits.';
    return '';
  }
  
  export function getPasswordError(password: string): string {
    if (!password.trim()) return 'Password is required.';
    if (!validatePassword(password)) return 'Password must be at least 6 characters.';
    return '';
  }
  
  // --- REGISTER ONLY ---
  export function getFirstNameError(name: string): string {
    if (!name.trim()) return 'First name is required.';
    if (!validateFirstName(name)) return 'First name must be at least 2 letters.';
    return '';
  }
  
  export function getLastNameError(name: string): string {
    if (!name.trim()) return 'Last name is required.';
    if (!validateLastName(name)) return 'Last name must be at least 2 letters.';
    return '';
  }
  
  export function getAgreementError(agree: boolean): string {
    return validateAgreement(agree) ? '' : 'You must agree to the terms.';
  }
  
  export function getEmailError(email: string): string {
    if (!email.trim()) return 'Email is required.';
    if (!validateEmail(email)) return 'Invalid email address.';
    return '';
  }
  
  // --- LOGIN VALIDATION ---
  export interface LoginValidationResult {
    isValid: boolean;
    phoneError: string;
    passwordError: string;
  }

  export function validateLoginForm(phone: string, password: string): LoginValidationResult {
    const phoneError = getPhoneError(phone);
    const passwordError = getPasswordError(password);
    
    return {
      isValid: !phoneError && !passwordError,
      phoneError,
      passwordError
    };
  }
  