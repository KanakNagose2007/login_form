import { useState, useRef, useEffect } from 'react'
import { FaEnvelope, FaLock, FaGoogle, FaGithub, FaArrowLeft } from 'react-icons/fa'
import './App.css'

function App() {
  const [view, setView] = useState('login') // 'login' or 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [alertMessage, setAlertMessage] = useState({ type: '', text: '' })
  
  // Subtle 3D mouse tracking effect
  const panelRef = useRef(null)

  useEffect(() => {
    let ticking = false;
    
    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!panelRef.current) return;
          const { left, top, width, height } = panelRef.current.getBoundingClientRect();
          const cx = left + width / 2;
          const cy = top + height / 2;
          
          const maxRotation = 4;
          const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (width / 2)));
          const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (height / 2)));
          
          panelRef.current.style.transform = `perspective(1000px) rotateX(${-dy * maxRotation}deg) rotateY(${dx * maxRotation}deg) translateY(-2px)`;
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseLeave = () => {
      if (panelRef.current) {
        panelRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)`;
        panelRef.current.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
      }
    };

    const handleMouseEnter = () => {
      if (panelRef.current) {
        panelRef.current.style.transition = 'transform 0.1s ease-out';
      }
    };
    
    const container = document.querySelector('.login-container');
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mouseenter', handleMouseEnter);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mouseenter', handleMouseEnter);
      }
    }
  }, []);

  const validateEmail = () => {
    if (!email) {
      setErrors({ email: 'Email address is required' });
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setErrors({ email: 'Please enter a valid email address' });
      return false;
    }
    setErrors({});
    return true;
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAlertMessage({ type: '', text: '' });
    
    let isValid = validateEmail();
    if (!password) {
      setErrors(prev => ({...prev, password: 'Password is required'}));
      isValid = false;
    } else if (password.length < 6) {
      setErrors(prev => ({...prev, password: 'Password must be at least 6 characters'}));
      isValid = false;
    }
    
    if (isValid) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setAlertMessage({ type: 'success', text: 'Successfully signed in!' });
      }, 1500);
    }
  }

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setAlertMessage({ type: '', text: '' });

    if (validateEmail()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setAlertMessage({ type: 'success', text: 'Password reset link sent to your email!' });
        setTimeout(() => {
          setView('login');
          setAlertMessage({ type: '', text: '' });
        }, 3000);
      }, 1500);
    }
  }

  const handleSocialClick = (provider) => {
    setAlertMessage({ type: 'info', text: `Redirecting to ${provider} connection...` });
    setTimeout(() => setAlertMessage({ type: '', text: '' }), 3000);
  }

  return (
    <div className="login-container">
      <div className="glass-panel" ref={panelRef}>
        <div className="header">
          <div className="logo-placeholder">
             <div className="logo-shape"></div>
             <span>Acme Corp</span>
          </div>
          {view === 'login' ? (
            <>
              <h1>Log in to your account</h1>
              <p>Welcome back! Please enter your details.</p>
            </>
          ) : (
            <>
              <h1>Reset your password</h1>
              <p>Enter your email and we'll send you a recovery link.</p>
            </>
          )}
        </div>
        
        {view === 'login' ? (
          <form onSubmit={handleLoginSubmit} noValidate>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  id="email"
                  value={email}
                  onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({...errors, email: null});
                  }}
                  placeholder="Enter your email"
                  autoComplete="off"
                  className={errors.email ? 'input-error' : ''}
                />
              </div>
              {errors.email && <div className="error-message">
                {errors.email}
              </div>}
            </div>
            
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <FaLock className="input-icon" />
                <input 
                  type="password" 
                  id="password"
                  value={password}
                  onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({...errors, password: null});
                  }}
                  placeholder="••••••••"
                  className={errors.password ? 'input-error' : ''}
                />
              </div>
              {errors.password && <div className="error-message">
                 {errors.password}
              </div>}
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="checkmark"></span>
                Remember for 30 days
              </label>
              <a 
                href="#" 
                className="forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  setView('forgot');
                  setErrors({});
                  setAlertMessage({ type: '', text: '' });
                }}
              >
                Forgot password?
              </a>
            </div>
            
            <button 
              type="submit" 
              className="login-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Authenticating...' : 'Sign in'}
            </button>
            
            {alertMessage.text && alertMessage.type === 'success' && (
              <div className="alert-message success">
                 {alertMessage.text}
              </div>
            )}
            
            {alertMessage.text && alertMessage.type === 'info' && (
              <div className="alert-message info">
                 {alertMessage.text}
              </div>
            )}

            <div className="social-login">
              <button 
                type="button" 
                className="social-btn"
                onClick={() => handleSocialClick('Google')}
              >
                <FaGoogle className="social-btn-icon" />
                <span>Sign in with Google</span>
              </button>
              <button 
                type="button" 
                className="social-btn"
                onClick={() => handleSocialClick('GitHub')}
              >
                <FaGithub className="social-btn-icon" />
                <span>Sign in with GitHub</span>
              </button>
            </div>
            
            <div className="signup-prompt">
              Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); handleSocialClick('Signup'); }}>Sign up</a>
            </div>
          </form>
        ) : (
          <form onSubmit={handleForgotSubmit} noValidate>
            <div className="input-group">
              <label htmlFor="reset-email">Email</label>
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  id="reset-email"
                  value={email}
                  onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({...errors, email: null});
                  }}
                  placeholder="Enter your email"
                  autoComplete="off"
                  className={errors.email ? 'input-error' : ''}
                />
              </div>
              {errors.email && <div className="error-message">
                {errors.email}
              </div>}
            </div>

            <button 
              type="submit" 
              className="login-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending Link...' : 'Send Reset Link'}
            </button>

            {alertMessage.text && alertMessage.type === 'success' && (
              <div className="alert-message success">
                 {alertMessage.text}
              </div>
            )}

            <button 
              type="button"
              className="back-btn" 
              onClick={() => {
                setView('login');
                setErrors({});
                setAlertMessage({ type: '', text: '' });
              }}
            >
              <FaArrowLeft /> Back to log in
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default App
