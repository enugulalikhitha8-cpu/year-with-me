import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { AuthLayout } from './AuthLayout.jsx';
import { TinyHeart } from '../common/Decorations.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      email:
        !email.trim() || !EMAIL_RE.test(email.trim())
          ? 'Please enter a valid email address.'
          : '',
      password: !password ? 'Please enter your password.' : '',
    };
    setFieldErrors(nextErrors);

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
      await login({ email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Turn back to where you left off in your story."
      footerSlot={
        <>
          New to A Year With Me?{' '}
          <Link
            to="/register"
            className="font-medium text-[#651D32] underline decoration-[#F4C9D4] decoration-2 underline-offset-4 hover:text-[#842D49]"
          >
            Create your account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} method="POST" noValidate aria-label="Sign in to your diary">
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
          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-[#39232B] mb-1.5"
            >
              Email address <span className="text-[#842D49]" aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="login-email"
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
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
              placeholder="you@example.com"
              className="diary-input"
            />
            {fieldErrors.email && (
              <p id="login-email-error" className="mt-1.5 text-xs text-[#842D49]" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-[#39232B] mb-1.5"
            >
              Password <span className="text-[#842D49]" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <input
                ref={passwordRef}
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                enterKeyHint="done"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
                placeholder="Enter your password"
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
            {fieldErrors.password && (
              <p id="login-password-error" className="mt-1.5 text-xs text-[#842D49]" role="alert">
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
            <span>{submitting ? 'Opening your diary…' : 'Open My Diary'}</span>
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
