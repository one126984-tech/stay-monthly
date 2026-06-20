/**
 * ZooS Auth System (localStorage 기반)
 */

const AUTH_KEY = 'zoos_auth';

const auth = {
  login(token, user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user, timestamp: Date.now() }));
    this.updateUI();
  },

  logout() {
    localStorage.removeItem(AUTH_KEY);
    this.updateUI();
    window.location.reload();
  },

  isLoggedIn() {
    const data = localStorage.getItem(AUTH_KEY);
    if (!data) return false;
    try {
      const parsed = JSON.parse(data);
      if (Date.now() - parsed.timestamp > 7 * 24 * 60 * 60 * 1000) {
        localStorage.removeItem(AUTH_KEY);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  },

  getUser() {
    const data = localStorage.getItem(AUTH_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data).user;
    } catch {
      return null;
    }
  },

  requireAuth(callback) {
    if (this.isLoggedIn()) {
      callback();
    } else {
      openModal('login');
    }
  },

  updateUI() {
    const user = this.getUser();
    const headerActions = document.getElementById('header-actions');
    
    if (headerActions) {
      if (user) {
        headerActions.innerHTML = `
          <a href="./register.html" class="btn-header btn-header-outline">방 올리기</a>
          <button class="btn-header btn-header-primary" onclick="if(confirm('로그아웃하시겠습니까?')) auth.logout();">${user.name}님 (로그아웃)</button>
        `;
      } else {
        headerActions.innerHTML = `
          <a href="#" class="btn-header btn-header-outline" onclick="auth.requireAuth(() => { window.location.href = './register.html'; }); return false;">방 올리기</a>
          <a href="#" class="btn-header btn-header-primary" onclick="openModal('login'); return false;">로그인</a>
        `;
      }
    }
  }
};

window.auth = auth;
