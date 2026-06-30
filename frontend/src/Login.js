import { useState } from 'react';

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      onLogin({ email, name: 'Lahari' });
    } else {
      onLogin({ email, name });
    }
  };

  const styles = {
    page: {
      margin: 0,
      minHeight: '100vh',
      fontFamily: "'Inter', system-ui, sans-serif",
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      backgroundImage: `url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '20px'
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.75), rgba(59, 130, 246, 0.75))',
      backdropFilter: 'blur(8px)',
      zIndex: 0
    },
    container: {
      position: 'relative',
      zIndex: 1,
      width: '100%',
      maxWidth: '450px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '32px',
      padding: '45px 40px',
      boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.3)',
      border: '1px solid rgba(255, 255, 255, 1)',
      backdropFilter: 'blur(20px)'
    },
    logo: {
      textAlign: 'center',
      marginBottom: '35px'
    },
    logoText: {
      fontSize: '3rem',
      fontWeight: '900',
      background: 'linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0,
      letterSpacing: '-2px'
    },
    logoSubtext: {
      color: '#64748b',
      fontSize: '1rem',
      marginTop: '8px',
      fontWeight: '600'
    },
    tabContainer: {
      display: 'flex',
      background: '#f1f5f9',
      borderRadius: '14px',
      padding: '6px',
      marginBottom: '30px'
    },
    tab: {
      flex: 1,
      padding: '14px',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: 'transparent',
      color: '#64748b'
    },
    tabActive: {
      background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(236, 72, 153, 0.4)'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '18px'
    },
    inputGroup: {
      position: 'relative'
    },
    input: {
      width: '100%',
      padding: '18px 20px 18px 50px',
      background: '#f8fafc',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '16px',
      fontWeight: '500',
      color: '#0f172a',
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    icon: {
      position: 'absolute',
      left: '18px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '1.3rem'
    },
    button: {
      padding: '18px',
      background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
      border: 'none',
      borderRadius: '14px',
      color: 'white',
      fontSize: '17px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: '10px',
      boxShadow: '0 10px 25px -5px rgba(236, 72, 153, 0.5)'
    },
    divider: {
      textAlign: 'center',
      margin: '25px 0',
      position: 'relative',
      color: '#94a3b8',
      fontWeight: '600'
    },
    dividerLine: {
      position: 'absolute',
      top: '50%',
      left: 0,
      right: 0,
      height: '1px',
      background: '#e2e8f0',
      zIndex: 0
    },
    dividerText: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '0 15px',
      position: 'relative',
      zIndex: 1
    },
    socialBtn: {
      width: '100%',
      padding: '16px',
      background: '#fff',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '16px',
      fontWeight: '700',
      color: '#334155',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px'
    },
    footer: {
      textAlign: 'center',
      marginTop: '25px',
      color: '#64748b',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.logo}>
            <h1 style={styles.logoText}>🍴 NutriTrack</h1>
            <p style={styles.logoSubtext}>Track. Transform. Thrive.</p>
          </div>

          <div style={styles.tabContainer}>
            <button
              style={{...styles.tab,...(isLogin? styles.tabActive : {})}}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              style={{...styles.tab,...(!isLogin? styles.tabActive : {})}}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form style={styles.form} onSubmit={handleSubmit}>
            {!isLogin && (
              <div style={styles.inputGroup}>
                <span style={styles.icon}>👤</span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>
            )}

            <div style={styles.inputGroup}>
              <span style={styles.icon}>📧</span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <span style={styles.icon}>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <button type="submit" style={styles.button}>
              {isLogin? '🚀 Login to Dashboard' : '✨ Create Account'}
            </button>
          </form>

          <div style={styles.divider}>
            <div style={styles.dividerLine}></div>
            <span style={styles.dividerText}>OR</span>
          </div>

          <button style={styles.socialBtn}>
            <span style={{fontSize: '1.3rem'}}>🔍</span>
            Continue with Google
          </button>

          <div style={styles.footer}>
            {isLogin? "Don't have an account? " : "Already have an account? "}
            <span
              style={{color: '#ec4899', fontWeight: '700', cursor: 'pointer'}}
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin? 'Sign Up' : 'Login'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;