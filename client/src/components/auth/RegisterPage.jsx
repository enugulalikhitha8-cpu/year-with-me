import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { AuthLayout } from './AuthLayout.jsx';
import { TinyHeart } from '../common/Decorations.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please share your name.';
      if (trimmed.length > 80) return 'Name must be 80 characters or fewer.';
      return '';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_RE.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    }
    if (field === 'password') {
      if (!value) return 'Please create a password.';
      if (value.length < 8) return 'Password must be at least 8 characters long.';
      return '';
    }
    return '';
  };

  const handleBlur = (field, value) => {
    if (!value) return;
    const msg = validateField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      password: validateField('password', password),
    };
    setFieldErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message);
      if (err.errors && Object.keys(err.errors).length > 0) {
        setFieldErrors((prev) => ({ ...prev, ...err.errors }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Begin your personal diary and keep every chapter safe."
      footerSlot={
        <>
          Already have a journal here?{' '}
          <Link
            to="/login"
            className="font-medium text-[#651D32] underline decoration-[#F4C9D4] decoration-2 underline-offset-4 hover:text-[#842D49]"
          >
            Login to your diary
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} method="POST" noValidate aria-label="Create your account">
        {serverError && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-5 flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-[#FFF1F4] border border-[#842D49]/35 text-[#651D32] text-sm"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#842D49]" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="register-name"
              className="block text-sm font-medium text-[#39232B] mb-1.5"
            >
              Your name <span className="text-[#842D49]" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              maxLength={80}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
              }}
              onBlur={() => handleBlur('name', name)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'register-name-error' : undefined}
              placeholder="e.g. Likhitha"
              className="diary-input"
            />
            {fieldErrors.name && (
              <p id="register-name-error" className="mt-1.5 text-xs text-[#842D49]" role="alert">
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="register-email"
              className="block text-sm font-medium text-[#39232B] mb-1.5"
            >
              Email address <span className="text-[#842D49]" aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="register-email"
              name="email"
              type="email"
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              enterKeyHint="next"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              onBlur={() => handleBlur('email', email)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
              placeholder="you@example.com"
              className="diary-input"
            />
            {fieldErrors.email && (
              <p id="register-email-error" className="mt-1.5 text-xs text-[#842D49]" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="register-password"
              className="block text-sm font-medium text-[#39232B] mb-1.5"
            >
              Password <span className="text-[#842D49]" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <input
                ref={passwordRef}
                id="register-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                enterKeyHint="done"
                required
                minLength={8}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                onBlur={() => handleBlur('password', password)}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password
                    ? 'register-password-constraints register-password-error'
                    : 'register-password-constraints'
                }
                placeholder="At least 8 characters"
                className="diary-input pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <p id="register-password-constraints" className="mt-1.5 text-xs text-[#B77A8C]">
              Use 8 or more characters to keep your journal private.
            </p>
            {fieldErrors.password && (
              <p id="register-password-error" className="mt-1 text-xs text-[#842D49]" role="alert">
                {fieldErrors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-burgundy w-full mt-2"
          >
            <TinyHeart className="w-4 h-4" color="#FBE5EA" />
            <span>{submitting ? 'Preparing your diary…' : 'Create Your Account'}</span>
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
