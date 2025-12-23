const LS_KEYS = {
  USERS: 'cinema_users',
  MOVIES: 'cinema_movies',
  SESSIONS: 'cinema_sessions',
  BOOKINGS: 'cinema_bookings',
  CURRENT_USER: 'cinema_current_user',
  LANG: 'cinema_lang',
};

const I18N = {
  en: {
    'nav.movies': 'Movies',
    'nav.profile': 'Profile',
    'nav.stats': 'Statistics',
    'auth.login_register': 'Login / Register',
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.logout': 'Logout',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.full_name': 'Full Name',
    'auth.confirm_password': 'Confirm Password',
    'auth.phone': 'Phone Number',
    'home.welcome_title': 'Welcome to Atlas cinema',
    'home.welcome_desc': 'Book tickets for the latest films',
    'home.browse_movies': 'Browse Movies',
    'movies.now_showing': 'Now Showing',
    'movies.browse_desc': 'Browse movies by category, rating and showtimes.',
    'movies.category': 'Category',
    'movies.rating': 'Rating',
    'movies.all': 'All',
    'movies.sessions': 'Sessions',
    'movies.quick_book': 'Quick Book',
    'movies.quick_book_sold_out': "We're sorry, all seats are taken. Try another day.",
    'booking.no_session': 'No session selected',
    'booking.session_not_found': 'Session not found',
    'booking.seat_map': 'Seat Map',
    'booking.confirm': 'Confirm Booking',
    'booking.confirmed': 'Booking confirmed: ',
    'profile.your_profile': 'Your Profile',
    'profile.your_bookings': 'Your Bookings',
    'admin.panel': 'Admin Panel',
    'admin.add_movie': 'Add Movie',
    'admin.add_session': 'Add Session',
    'admin.goto': 'To admin panel',

    'home.feature_ui_title': 'Modern interface',
    'home.feature_ui_desc': 'Responsive layout and clear navigation for quick browsing of movies and sessions.',
    'home.feature_booking_title': 'Seat booking',
    'home.feature_booking_desc': 'Fast booking with a seat map and availability checks for the selected session.',
    'home.feature_admin_title': 'Admin panel',
    'home.feature_admin_desc': 'Add movies with posters and EN/UA localization, and manage sessions in the database.',
  },
  uk: {
    'nav.movies': 'Фільми',
    'nav.profile': 'Профіль',
    'nav.stats': 'Статистика',
    'auth.login_register': 'Увійти / Реєстрація',
    'auth.login': 'Увійти',
    'auth.register': 'Реєстрація',
    'auth.logout': 'Вийти',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.full_name': "Ім'я та прізвище",
    'auth.confirm_password': 'Підтвердити пароль',
    'auth.phone': 'Номер телефону',
    'home.welcome_title': 'Ласкаво просимо до Atlas cinema',
    'home.welcome_desc': 'Бронюйте квитки на найкращі фільми',
    'home.browse_movies': 'Переглянути фільми',
    'movies.now_showing': 'Зараз у прокаті',
    'movies.browse_desc': 'Переглядайте фільми за жанром, рейтингом та сеансами.',
    'movies.category': 'Жанр',
    'movies.rating': 'Вікова категорія',
    'movies.all': 'Усі',
    'movies.sessions': 'Сеанси',
    'movies.quick_book': 'Швидке бронювання',
    'movies.quick_book_sold_out': 'Нам прикро але всі місця зайняті спробуйте іншого дня',
    'booking.no_session': 'Сеанс не вибрано',
    'booking.session_not_found': 'Сеанс не знайдено',
    'booking.seat_map': 'Карта місць',
    'booking.confirm': 'Підтвердити бронювання',
    'booking.confirmed': 'Бронювання підтверджено: ',
    'profile.your_profile': 'Ваш профіль',
    'profile.your_bookings': 'Ваші бронювання',
    'admin.panel': 'Адмін панель',
    'admin.add_movie': 'Додати фільм',
    'admin.add_session': 'Додати сеанс',
    'admin.goto': 'До адмін панелі',

    'home.feature_ui_title': 'Сучасний інтерфейс',
    'home.feature_ui_desc': 'Адаптивна верстка та зручна навігація для швидкого вибору фільмів і сеансів.',
    'home.feature_booking_title': 'Бронювання місць',
    'home.feature_booking_desc': 'Швидке бронювання з картою місць та перевіркою зайнятих місць у вибраному сеансі.',
    'home.feature_admin_title': 'Адмін‑панель',
    'home.feature_admin_desc': 'Додавання фільмів з постером та локалізацією (EN/UA), а також керування сеансами в базі даних.',
  },
};

const CATEGORY_I18N = {
  uk: {
    Drama: 'Драма',
    Crime: 'Кримінал',
    Action: 'Бойовик',
    Fantasy: 'Фентезі',
    'Sci-Fi': 'Наукова фантастика',
    Thriller: 'Трилер',
    Animation: 'Анімація',
    Romance: 'Романтика',
    Comedy: 'Комедія',
    Adventure: 'Пригоди',
  },
};


const MOVIE_I18N = {
  1: {
    uk: {
      title: 'Втеча з Шоушенка',
      description: 'Тюремна драма про надію та дружбу.',
    },
  },
  2: {
    uk: {
      title: 'Хрещений батько',
      description: "Сага про мафіозну родину та боротьбу за владу.",
    },
  },
  3: {
    uk: {
      title: 'Темний лицар',
      description: 'Супергеройський кримінальний трилер.',
    },
  },
  4: {
    uk: {
      title: 'Кримінальне чтиво',
      description: 'Переплетені кримінальні історії.',
    },
  },
  5: {
    uk: {
      title: 'Володар перснів: Братство персня',
      description: 'Початок епічної фантастичної подорожі.',
    },
  },
  6: {
    uk: {
      title: 'Початок',
      description: 'Пограбування у світі снів та підсвідомості.',
    },
  },
  7: {
    uk: {
      title: 'Форрест Ґамп',
      description: 'Історія життя, що охоплює десятиліття.',
    },
  },
  8: {
    uk: {
      title: 'Матриця',
      description: 'Кібербойовик про реальність, яку можна зламати.',
    },
  },
  9: {
    uk: {
      title: 'Інтерстеллар',
      description: "Космічна експедиція та сімейні зв'язки.",
    },
  },
  10: {
    uk: {
      title: 'Паразити',
      description: 'Соціальна сатира з напругою та несподіванками.',
    },
  },
  11: {
    uk: {
      title: 'Джокер',
      description: 'Історія походження трагічного коміка.',
    },
  },
  12: {
    uk: {
      title: 'Віднесені привидами',
      description: 'Магічна історія дорослішання у світі духів.',
    },
  },
  13: {
    uk: {
      title: 'Король Лев',
      description: 'Сімейна музична пригода в савані.',
    },
  },
  14: {
    uk: {
      title: 'Титанік',
      description: 'Епічна романтична історія на борту приреченого корабля.',
    },
  },
  15: {
    uk: {
      title: 'Гладіатор',
      description: 'Історія помсти, честі та видовища у Стародавньому Римі.',
    },
  },
  16: {
    uk: {
      title: 'Назад у майбутнє',
      description: 'Пригода з подорожами у часі.',
    },
  },
};

function translateCategory(category) {
  const lang = getLang();
  if (lang !== 'uk') return category || '';
  const map = CATEGORY_I18N.uk || {};
  return map[category] || category || '';
}

function localizeMovie(movie) {
  const lang = getLang();
  if (!movie) return movie;
  if (lang === 'en') return movie;
  const id = Number(movie.id);
  const tr = (MOVIE_I18N[id] && MOVIE_I18N[id][lang]) || null;
  return {
    ...movie,
    title: movie.title_uk || tr?.title || movie.title,
    description: movie.description_uk || tr?.description || movie.description,
    category: translateCategory(movie.category),
  };
}

function getLang() {
  const saved = localStorage.getItem(LS_KEYS.LANG);
  if (saved === 'uk' || saved === 'en') return saved;
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('uk') ? 'uk' : 'en';
}

function setLang(lang) {
  const next = lang === 'uk' ? 'uk' : 'en';
  localStorage.setItem(LS_KEYS.LANG, next);
  applyI18n();

  try { renderHeaderAuth(); } catch (e) { }

  try { renderMoviesList(); } catch (e) { }
  try { renderProfilePage(); } catch (e) { }
  try { initSessionsPage(); } catch (e) { }
}

function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
}

function applyI18n(root = document) {
  const lang = getLang();
  document.documentElement.lang = lang;
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    el.textContent = t(key);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!key) return;
    el.setAttribute('placeholder', t(key));
  });
}

const SEED_KEYS = {
  BOOKINGS_VERSION: 'cinema_seed_bookings_version',
  MOVIES_UK_VERSION: 'cinema_seed_movies_uk_version',
};

const BOOKINGS_SEED_VERSION = 'admin_300_v1';
const MOVIES_UK_SEED_VERSION = 'movies_uk_v1';

function getDefaultPosterForIndex(idx = 0, movieId) {
  const numFromId = Number(movieId);


  const number = Number.isFinite(numFromId) && numFromId > 0 ? numFromId : idx + 1;
  return `assets/images/film${number}.jpg`;
}

const SAMPLE_MOVIES = [
  {
    id: 1,
    title: 'The Shawshank Redemption',
    category: 'Drama',
    description: 'Prison drama about hope and friendship.',
    duration_minutes: 142,
    rating: 'R',
    poster_url: 'assets/images/film1.jpg',
  },
  {
    id: 2,
    title: 'The Godfather',
    category: 'Crime',
    description: 'Crime family saga and power struggles.',
    duration_minutes: 175,
    rating: 'R',
    poster_url: 'assets/images/film2.jpg',
  },
  {
    id: 3,
    title: 'The Dark Knight',
    category: 'Action',
    description: 'Superhero crime thriller.',
    duration_minutes: 152,
    rating: 'PG-13',
    poster_url: 'assets/images/film3.jpg',
  },
  {
    id: 4,
    title: 'Pulp Fiction',
    category: 'Crime',
    description: 'Interwoven crime stories.',
    duration_minutes: 154,
    rating: 'R',
    poster_url: 'assets/images/film4.jpg',
  },
  {
    id: 5,
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    category: 'Fantasy',
    description: 'Epic fantasy quest begins.',
    duration_minutes: 178,
    rating: 'PG-13',
    poster_url: 'assets/images/film5.jpg',
  },
  {
    id: 6,
    title: 'Inception',
    category: 'Sci-Fi',
    description: 'Mind-bending heist within dreams.',
    duration_minutes: 148,
    rating: 'PG-13',
    poster_url: 'assets/images/film6.jpg',
  },
  {
    id: 7,
    title: 'Forrest Gump',
    category: 'Drama',
    description: 'Life story spanning decades.',
    duration_minutes: 142,
    rating: 'PG-13',
    poster_url: 'assets/images/film7.jpg',
  },
  {
    id: 8,
    title: 'The Matrix',
    category: 'Sci-Fi',
    description: 'Reality-bending cyber-action.',
    duration_minutes: 136,
    rating: 'R',
    poster_url: 'assets/images/film8.jpg',
  },
  {
    id: 9,
    title: 'Interstellar',
    category: 'Sci-Fi',
    description: 'Space exploration and family bonds.',
    duration_minutes: 169,
    rating: 'PG-13',
    poster_url: 'assets/images/film9.jpg',
  },
  {
    id: 10,
    title: 'Parasite',
    category: 'Thriller',
    description: 'Social satire with suspense.',
    duration_minutes: 132,
    rating: 'R',
    poster_url: 'assets/images/film10.jpg',
  },
  {
    id: 11,
    title: 'Joker',
    category: 'Drama',
    description: 'Origin story of a troubled comedian.',
    duration_minutes: 122,
    rating: 'R',
    poster_url: 'assets/images/film11.jpg',
  },
  {
    id: 12,
    title: 'Spirited Away',
    category: 'Animation',
    description: 'Magical coming-of-age animated tale.',
    duration_minutes: 125,
    rating: 'PG',
    poster_url: 'assets/images/film12.jpg',
  },
  {
    id: 13,
    title: 'The Lion King',
    category: 'Animation',
    description: 'Animated family musical adventure.',
    duration_minutes: 88,
    rating: 'G',
    poster_url: 'assets/images/film13.jpg',
  },
  {
    id: 14,
    title: 'Titanic',
    category: 'Romance',
    description: 'Epic romance aboard a doomed ship.',
    duration_minutes: 195,
    rating: 'PG-13',
    poster_url: 'assets/images/film14.jpg',
  },
  {
    id: 15,
    title: 'Gladiator',
    category: 'Action',
    description: 'Historical revenge and spectacle.',
    duration_minutes: 155,
    rating: 'R',
    poster_url: 'assets/images/film15.jpg',
  },
  {
    id: 16,
    title: 'Back to the Future',
    category: 'Comedy',
    description: 'Time-traveling adventure.',
    duration_minutes: 116,
    rating: 'PG',
    poster_url: 'assets/images/film16.jpg',
  },
];




let _dbUsersSyncPromise = null;
let _dbMoviesSyncPromise = null;
let _dbSessionsSyncPromise = null;

function mapDbMovieToFrontend(m) {
  return {
    id: Number(m.id),
    title: m.title || '',
    title_uk: m.title_uk || '',
    category: m.genre ?? m.category ?? '',
    description: m.description || '',
    description_uk: m.description_uk || '',
    duration_minutes: Number(m.duration_minutes ?? m.duration_min ?? 0),
    rating: m.age_rating ?? m.rating ?? '',
    poster_url: m.poster_url || '',
  };
}

async function seedMoviesToDatabase() {

  const payload = SAMPLE_MOVIES.map(m => ({
    id: m.id,
    title: m.title,
    title_uk: MOVIE_I18N?.[m.id]?.uk?.title || '',
    description: m.description,
    description_uk: MOVIE_I18N?.[m.id]?.uk?.description || '',
    duration_min: m.duration_minutes,
    age_rating: m.rating,
    poster_url: m.poster_url,
    genre: m.category,
  }));
  const res = await fetch('../api/seed_movies.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ movies: payload }),
  });
  return res.ok;
}

async function syncMoviesFromDatabase() {
  if (_dbMoviesSyncPromise) return _dbMoviesSyncPromise;
  _dbMoviesSyncPromise = (async () => {
    try {

      try {
        const v = localStorage.getItem(SEED_KEYS.MOVIES_UK_VERSION) || '';
        if (v !== MOVIES_UK_SEED_VERSION) {
          await fetch('../api/seed_movies_uk.php', { method: 'GET' });
          localStorage.setItem(SEED_KEYS.MOVIES_UK_VERSION, MOVIES_UK_SEED_VERSION);
        }
      } catch (e) { }

      let res = await fetch('../api/db_movies.php', { method: 'GET' });
      let rows = await res.json().catch(() => null);

      if (!res.ok || !Array.isArray(rows)) {

        try { await fetch('../api/seed_movies_default.php', { method: 'GET' }); } catch (e) { }
        await seedMoviesToDatabase();
        res = await fetch('../api/db_movies.php', { method: 'GET' });
        rows = await res.json().catch(() => null);
      }

      if (res.ok && Array.isArray(rows) && rows.length < SAMPLE_MOVIES.length) {
        try { await fetch('../api/seed_movies_default.php', { method: 'GET' }); } catch (e) { }
        await seedMoviesToDatabase();
        res = await fetch('../api/db_movies.php', { method: 'GET' });
        rows = await res.json().catch(() => null);
      }

      if (!res.ok || !Array.isArray(rows)) return false;

      const movies = rows.map(mapDbMovieToFrontend);
      localStorage.setItem(LS_KEYS.MOVIES, JSON.stringify(movies));
      ensureMoviePosters();

      return true;
    } catch (e) {
      return false;
    }
  })();
  return _dbMoviesSyncPromise;
}

async function syncSessionsFromDatabase() {
  if (_dbSessionsSyncPromise) return _dbSessionsSyncPromise;
  _dbSessionsSyncPromise = (async () => {
    try {
      let res = await fetch('../api/db_sessions.php', { method: 'GET' });
      let rows = await res.json().catch(() => null);

      if (!res.ok || !Array.isArray(rows) || rows.length === 0) {
        try {
          await fetch('../api/seed_sessions.php', { method: 'GET' });
        } catch (e) { }
        res = await fetch('../api/db_sessions.php', { method: 'GET' });
        rows = await res.json().catch(() => null);
      }

      if (!res.ok || !Array.isArray(rows)) return false;

      const sessions = rows.map(r => ({
        id: Number(r.id),
        movie_id: Number(r.movie_id),
        hall: r.hall_name || '',
        start_time: r.start_time || '',
        base_price: Number(r.base_price ?? 12.5),

        total_seats: 90,
        seats_per_row: 10,
      }));

      localStorage.setItem(LS_KEYS.SESSIONS, JSON.stringify(sessions));
      return true;
    } catch (e) {
      return false;
    }
  })();
  return _dbSessionsSyncPromise;
}

async function ensureMoviesAndSessionsReady() {


  const okMovies = await syncMoviesFromDatabase();
  const okSessions = await syncSessionsFromDatabase();

  if (!okSessions) {
    localStorage.setItem(LS_KEYS.SESSIONS, JSON.stringify([]));
  }
  return okMovies && okSessions;
}

async function syncUsersFromDatabase() {
  if (_dbUsersSyncPromise) return _dbUsersSyncPromise;
  _dbUsersSyncPromise = (async () => {
    try {

      try {
        await fetch('../api/ensure_admin.php', { method: 'GET' });
      } catch (e) {

      }

      const res = await fetch('../api/db_users.php', { method: 'GET' });
      const rows = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(rows)) return false;

      const users = rows.map(r => ({
        id: Number(r.id),
        name: r.name || '',
        email: r.email || '',
        password_hash: r.pass_hash || '', // localStorage auth expects password_hash
        role: r.role || 'user',
        created_at: r.created_at || new Date().toISOString(),
      }));

      localStorage.setItem(LS_KEYS.USERS, JSON.stringify(users));

      const current = JSON.parse(localStorage.getItem(LS_KEYS.CURRENT_USER) || 'null');
      if (current && current.email) {
        const match = users.find(u => u.email.toLowerCase() === String(current.email).toLowerCase());
        if (match) {
          localStorage.setItem(
            LS_KEYS.CURRENT_USER,
            JSON.stringify({ id: match.id, name: match.name, email: match.email, role: match.role })
          );
        }
      }

      return true;
    } catch (e) {
      return false;
    }
  })();
  return _dbUsersSyncPromise;
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function ensureDemoData() {
  try {

    (async () => {
      const ok = await syncMoviesFromDatabase();
      if (!ok) {

        const existingMovies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
        if (!Array.isArray(existingMovies) || existingMovies.length === 0) {
          localStorage.setItem(LS_KEYS.MOVIES, JSON.stringify(SAMPLE_MOVIES));
          ensureMoviePosters();
        }
      }
    })();
  } catch (e) {

    localStorage.setItem(LS_KEYS.MOVIES, JSON.stringify(SAMPLE_MOVIES));
  }
  ensureMoviePosters();

  if (!localStorage.getItem(LS_KEYS.SESSIONS)) localStorage.setItem(LS_KEYS.SESSIONS, JSON.stringify([]));
  if (!localStorage.getItem(LS_KEYS.BOOKINGS)) localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify([]));

  const existingUsers = JSON.parse(localStorage.getItem(LS_KEYS.USERS) || '[]');
  if (!Array.isArray(existingUsers) || existingUsers.length === 0) {
    (async () => {
      await syncUsersFromDatabase();
    })();
  } else {

    try {
      fetch('../api/ensure_admin.php', { method: 'GET' });
    } catch (e) { }
  }


  (async () => {
    try {
      const version = localStorage.getItem(SEED_KEYS.BOOKINGS_VERSION) || '';
      if (version === BOOKINGS_SEED_VERSION) return;

      await syncUsersFromDatabase();
      await ensureMoviesAndSessionsReady();

      localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify([]));

      const users = JSON.parse(localStorage.getItem(LS_KEYS.USERS) || '[]');
      const admin = (users || []).find(u => String(u.email || '').toLowerCase() === 'admin@gmail.com');
      if (!admin) return;

      const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
      const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
      const movieIds = new Set((movies || []).map(m => Number(m.id)));
      const validSessions = (sessions || []).filter(s => s && s.id && movieIds.has(Number(s.movie_id)));
      if (validSessions.length === 0) return;

      const bookings = generateAdminBookings(admin.id, validSessions, 300);
      localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
      localStorage.setItem(SEED_KEYS.BOOKINGS_VERSION, BOOKINGS_SEED_VERSION);
    } catch (e) {
      console.error('Admin bookings seed failed:', e);
    }
  })();
}

function generateAdminBookings(adminUserId, sessions, targetCount = 300) {
  const out = [];
  const seatLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const occupiedBySession = new Map(); // session_id -> Set(seatLabel)

  const sessionsArr = Array.isArray(sessions) ? sessions : [];
  for (const s of sessionsArr) {
    occupiedBySession.set(Number(s.id), new Set());
  }

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  let attempts = 0;
  const maxAttempts = targetCount * 20;
  while (out.length < targetCount && attempts < maxAttempts) {
    attempts++;
    const s = pick(sessionsArr);
    if (!s) continue;
    const sid = Number(s.id);

    const totalSeats = Number(s.total_seats || 90);
    const seatsPerRow = Number(s.seats_per_row || 10);
    const rows = Math.ceil(totalSeats / seatsPerRow);

    const occupied = occupiedBySession.get(sid) || new Set();
    const maxToBook = Math.min(4, totalSeats);
    const bookingSize = Math.max(1, Math.floor(Math.random() * maxToBook) + 1);

    const seats = [];
    let seatAttempts = 0;
    while (seats.length < bookingSize && seatAttempts < 200) {
      seatAttempts++;
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * seatsPerRow);
      const seatIndex = r * seatsPerRow + c;
      if (seatIndex >= totalSeats) continue;
      const label = `${seatLetters[r] || 'R'}${c + 1}`;
      if (occupied.has(label) || seats.includes(label)) continue;
      seats.push(label);
    }
    if (seats.length === 0) continue;

    seats.forEach(x => occupied.add(x));
    occupiedBySession.set(sid, occupied);

    const daysAgo = Math.floor(Math.random() * 120); // last ~4 months
    const createdAt = new Date(Date.now() - daysAgo * 86400000 - Math.random() * 86400000).toISOString();
    const canceled = Math.random() < 0.03;
    const paid = !canceled && Math.random() < 0.75;
    const pricePerSeat = Number(s.base_price ?? 12.5);
    const priceTotal = parseFloat((seats.length * pricePerSeat).toFixed(2));

    out.push({
      id: generateId(),
      user_id: adminUserId,
      session_id: sid,
      seats: seats.join(','),
      created_at: createdAt,
      price_total: priceTotal,
      paid,
      paid_at: paid ? createdAt : undefined,
      canceled,
      canceled_at: canceled ? createdAt : undefined,
    });
  }

  return out;
}


function waitForDemoData(timeout = 2000, interval = 50) {
  return new Promise(resolve => {
    const start = Date.now();
    const check = () => {
      if (localStorage.getItem(LS_KEYS.USERS)) return resolve(true);
      if (Date.now() - start > timeout) return resolve(false);
      setTimeout(check, interval);
    };
    check();
  });
}

async function hashString(str) {
  const enc = new TextEncoder();
  const data = enc.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function registerUser(name, email, password) {
  if (!name || !email || !password) throw new Error('Missing fields');
  const users = JSON.parse(localStorage.getItem(LS_KEYS.USERS) || '[]');

  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }

  const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;

  const newUserId = maxId + 1;

  const password_hash = await hashString(password);
  const newUser = {
    id: newUserId,
    name,
    email,
    password_hash,
    role: 'user',
    created_at: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(LS_KEYS.USERS, JSON.stringify(users));
  localStorage.setItem(
    LS_KEYS.CURRENT_USER,
    JSON.stringify({ id: newUserId, name: newUser.name, email: newUser.email, role: newUser.role })
  );

  return newUser;
}

async function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem(LS_KEYS.USERS) || '[]');
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) throw new Error('User not found');
  const password_hash = await hashString(password);
  if (password_hash !== user.password_hash) throw new Error('Invalid password');
  localStorage.setItem(
    LS_KEYS.CURRENT_USER,
    JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role })
  );
  return user;
}

function logout() {
  localStorage.removeItem(LS_KEYS.CURRENT_USER);
  initUI();
  alert('Logged out');
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem(LS_KEYS.CURRENT_USER) || 'null');
}

function initUI() {
  ensureDemoData();
  ensureAuthModal();
  renderHeaderAuth();
  setupAuthForm('#login-form', '#register-form');
  setupAuthModalInteractions();
  applyI18n();
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    if (getCurrentUser()) {
      logoutBtn.classList.remove('hidden');
      logoutBtn.addEventListener('click', logout);
    } else {
      logoutBtn.classList.add('hidden');
    }
  }

}

function ensureAuthModal() {

  if (document.getElementById('auth-modal')) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div id="auth-modal" class="modal hidden" aria-hidden="true">
      <div class="modal-content">
        <button class="modal-close" id="modal-close" type="button">&times;</button>
        <div class="auth-tabs">
          <button id="tab-login" class="active" type="button" data-i18n="auth.login">Login</button>
          <button id="tab-register" type="button" data-i18n="auth.register">Register</button>
        </div>

        <form id="login-form" class="auth-form">
          <h2 data-i18n="auth.login">Login</h2>
          <div class="form-row">
            <label for="login-email" data-i18n="auth.email">Email</label>
            <input type="email" id="login-email" required />
          </div>
          <div class="form-row">
            <label for="login-password" data-i18n="auth.password">Password</label>
            <input type="password" id="login-password" required minlength="6" />
          </div>
          <div class="form-actions">
            <button type="submit" class="btn primary" data-i18n="auth.login">Login</button>
          </div>
        </form>

        <form id="register-form" class="auth-form hidden">
          <h2 data-i18n="auth.register">Register</h2>
          <div class="form-row">
            <label for="reg-name" data-i18n="auth.full_name">Full Name</label>
            <input type="text" id="reg-name" required />
          </div>
          <div class="form-row">
            <label for="reg-email" data-i18n="auth.email">Email</label>
            <input type="email" id="reg-email" required />
          </div>
          <div class="form-row">
            <label for="reg-password" data-i18n="auth.password">Password</label>
            <input type="password" id="reg-password" required minlength="6" />
          </div>
          <div class="form-row">
            <label for="reg-password-confirm" data-i18n="auth.confirm_password">Confirm Password</label>
            <input type="password" id="reg-password-confirm" required minlength="6" />
          </div>
          <div class="form-row">
            <label for="reg-phone" data-i18n="auth.phone">Phone Number</label>
            <div class="phone-input-container">
              <select id="country-code" class="country-code">
                <option value="+380">🇺🇦 +380</option>
                <option value="+7">🇷🇺 +7</option>
                <option value="+1">🇺🇸 +1</option>
                <option value="+44">🇬🇧 +44</option>
              </select>
              <input type="tel" id="reg-phone" name="phone" class="phone-input" placeholder="123456789" required />
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn primary" data-i18n="auth.register">Register</button>
          </div>
        </form>
      </div>
    </div>
  `.trim();
  document.body.appendChild(wrapper.firstElementChild);
}

function setupAuthModalInteractions() {

  if (document.body.dataset.authModalBound === '1') return;
  document.body.dataset.authModalBound = '1';

  const closeModal = modal => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('.modal-close');
    if (!btn) return;
    const modal = btn.closest('.modal');
    closeModal(modal);
  });

  document.addEventListener('click', e => {
    const modal = e.target.classList && e.target.classList.contains('modal') ? e.target : null;
    if (!modal) return;
    closeModal(modal);
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const openModal = document.querySelector('#auth-modal:not(.hidden)');
    closeModal(openModal);
  });
}

function renderHeaderAuth() {
  const user = getCurrentUser();
  document.querySelectorAll('.header-actions').forEach(el => {
    if (!el) return;
    const lang = getLang();
    const langSelect = `
      <select class="lang-switch" data-lang-switch aria-label="Language">
        <option value="en" ${lang === 'en' ? 'selected' : ''}>EN</option>
        <option value="uk" ${lang === 'uk' ? 'selected' : ''}>UA</option>
      </select>
    `;
    if (user) {
      el.innerHTML = `
        <div class="user-menu">
          <button class="user-menu__trigger" type="button">
            <span class="user-avatar">${escapeHtml((user.name || '?').charAt(0).toUpperCase())}</span>
            <span class="user-name">${escapeHtml(user.name.split(' ')[0] || user.name)}</span>
          </button>
          <div class="user-menu__dropdown hidden">
            <div class="user-menu__meta">${escapeHtml(user.email)}</div>
            <a class="user-menu__link" href="profile.html" data-i18n="nav.profile">Profile</a>
            <button class="btn user-menu__logout" type="button" data-i18n="auth.logout">Logout</button>
          </div>
        </div>
        ${langSelect}
      `;
      const trigger = el.querySelector('.user-menu__trigger');
      const dropdown = el.querySelector('.user-menu__dropdown');
      const logoutBtn = el.querySelector('.user-menu__logout');
      trigger &&
        trigger.addEventListener('click', e => {
          e.stopPropagation();
          dropdown && dropdown.classList.toggle('hidden');
        });
      logoutBtn && logoutBtn.addEventListener('click', logout);
      document.addEventListener('click', evt => {
        if (!el.contains(evt.target)) dropdown && dropdown.classList.add('hidden');
      });
    } else {
      el.innerHTML = `<button id="login-btn" class="btn" data-i18n="auth.login_register">Login / Register</button>${langSelect}`;
      const loginBtn = el.querySelector('#login-btn');
      if (loginBtn)
        loginBtn.addEventListener('click', () => {
          const modal = document.querySelector('#auth-modal');
          modal && (modal.classList.remove('hidden'), modal.setAttribute('aria-hidden', 'false'));
        });
    }

    const sel = el.querySelector('[data-lang-switch]');
    if (sel && sel.dataset.bound !== '1') {
      sel.dataset.bound = '1';
      sel.addEventListener('change', e => setLang(e.target.value));
    }
  });

  applyI18n();
}

function populateFilterOptions() {
  const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
  const selCategory = document.getElementById('filter-category');
  const selRating = document.getElementById('filter-rating');
  if (selCategory) {
    const prev = selCategory.value || 'all';
    const cats = Array.from(new Set(movies.map(m => m.category).filter(Boolean)));
    selCategory.innerHTML =
      '<option value="all">All</option>' +
      cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    selCategory.value = prev;
  }
  if (selRating) {
    const prevR = selRating.value || 'all';
    const rats = Array.from(new Set(movies.map(m => m.rating).filter(Boolean)));
    selRating.innerHTML =
      '<option value="all">All</option>' +
      rats.map(r => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('');
    selRating.value = prevR;
  }
}

function setupAuthForm(loginSel, registerSel) {
  const loginForm = document.querySelector(loginSel);
  const registerForm = document.querySelector(registerSel);
  if (!loginForm || !registerForm) return;

  if (loginForm.dataset.authBound === '1' || registerForm.dataset.authBound === '1') return;
  loginForm.dataset.authBound = '1';
  registerForm.dataset.authBound = '1';
  const tabLogin = loginForm.parentElement.querySelector('.auth-tabs button:first-child');
  const tabRegister = loginForm.parentElement.querySelector('.auth-tabs button:last-child');
  tabLogin &&
    tabLogin.addEventListener('click', () => {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
    });
  tabRegister &&
    tabRegister.addEventListener('click', () => {
      registerForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
    });
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const email = loginForm.querySelector('input[type="email"]').value.trim();
      const password = loginForm.querySelector('input[type="password"]').value;
      await loginUser(email, password);
      alert(t('auth.login') + ' OK');
      const modal = loginForm.closest('.modal');
      modal && (modal.classList.add('hidden'), modal.setAttribute('aria-hidden', 'true'));
      initUI();
      try {
        renderMoviesList();
      } catch (e) { }
      try {
        renderProfilePage();
      } catch (e) { }
    } catch (err) {
      alert('Login failed: ' + err.message);
    }
  });
  registerForm.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const name = registerForm.querySelector('input[type="text"]').value.trim();
      const email = registerForm.querySelector('input[type="email"]').value.trim();
      const password = registerForm.querySelectorAll('input[type="password"]')[0].value;
      const confirm = registerForm.querySelectorAll('input[type="password"]')[1].value;
      const countryCode = document.getElementById('country-code')?.value || '';
      const phoneNumber = document.getElementById('reg-phone')?.value?.trim?.() || '';
      const phone = (countryCode + phoneNumber).trim();
      if (password !== confirm) throw new Error('Passwords do not match');
      if (password.length < 6) throw new Error('Password too short');

      const res = await fetch('../api/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result?.error) {
        throw new Error(result?.error || result?.message || 'Registration failed');
      }

      try {
        await registerUser(name, email, password);
      } catch (e) {

        if (!String(e?.message || '').toLowerCase().includes('email already registered')) {
          console.warn('Local registerUser failed:', e);
        }
      }

      alert(result?.message || (t('auth.register') + ' OK'));
      const modal = registerForm.closest('.modal');
      modal && (modal.classList.add('hidden'), modal.setAttribute('aria-hidden', 'true'));
      initUI();
      try {
        renderMoviesList();
      } catch (e) { }
      try {
        renderProfilePage();
      } catch (e) { }
    } catch (err) {
      alert('Registration failed: ' + err.message);
    }
  });
}

function renderMoviesList() {
  ensureDemoData();
  const movies = ensureMoviePosters();
  const container = document.getElementById('movies-list');
  if (!container) return;

  populateFilterOptions();

  const selCategory = document.getElementById('filter-category');
  const selRating = document.getElementById('filter-rating');
  const categoryFilter = selCategory ? selCategory.value : 'all';
  const ratingFilter = selRating ? selRating.value : 'all';

  container.innerHTML = '';
  const filtered = movies.filter(m => {
    if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
    if (ratingFilter !== 'all' && m.rating !== ratingFilter) return false;
    return true;
  });

  for (let m0 of filtered) {
    const m = localizeMovie(m0);
    const card = document.createElement('article');
    card.className = 'movie-card';
    const poster = m.poster_url
      ? `<img src="${m.poster_url}" alt="${escapeHtml(m.title)} poster" class="movie-poster-img"/>`
      : `<div class="movie-poster">${m.title}</div>`;
    card.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${poster}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <h3 style="margin:0;">${escapeHtml(m.title)}</h3>
          <div style="font-size:0.85rem;color:var(--muted);">${escapeHtml(m.rating)}</div>
        </div>
        <div class="muted">${escapeHtml(m.category || '')} • ${m.duration_minutes} min</div>
        <p class="muted" style="margin-top:8px;">${escapeHtml(m.description || '')}</p>
      </div>
      <div style="margin-top:auto;display:flex;gap:8px;align-items:center;justify-content:space-between;">
        <a class="btn" href="sessions.html?movie_id=${m.id}">${escapeHtml(t('movies.sessions'))}</a>
        <button class="btn quick-book-btn" type="button" data-movie-id="${m.id}">${escapeHtml(
      t('movies.quick_book')
    )}</button>
      </div>
    `;
    container.appendChild(card);
  }

  if (selCategory) selCategory.onchange = () => renderMoviesList();
  if (selRating) selRating.onchange = () => renderMoviesList();

  container.querySelectorAll('.quick-book-btn').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', async e => {
      const movieId = Number(e.currentTarget.getAttribute('data-movie-id') || 0);
      await handleQuickBook(movieId);
    });
  });
}

function getFirstSessionIdForMovie(movieId) {
  const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
  const mid = Number(movieId);
  const s = sessions.find(ss => Number(ss.movie_id) === mid);
  return s ? Number(s.id) : 0;
}

function getOccupiedSeatCountForSession(sessionId) {
  const sid = Number(sessionId);
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const occupied = new Set();
  for (const b of bookings) {
    if (!b || Number(b.session_id) !== sid) continue;
    if (b.canceled) continue;
    if (!b.seats) continue;
    for (const s of String(b.seats).split(',').map(x => x.trim()).filter(Boolean)) {
      occupied.add(s);
    }
  }
  return occupied.size;
}

async function handleQuickBook(movieId) {
  try {
    await ensureMoviesAndSessionsReady();
    const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
    const mid = Number(movieId);
    const now = Date.now();

    const candidates = (sessions || [])
      .filter(s => Number(s.movie_id) === mid)
      .map(s => ({ ...s, _t: new Date(s.start_time).getTime() }))
      .filter(s => Number.isFinite(s._t) && s._t >= now - 60 * 60 * 1000) // allow last hour grace
      .sort((a, b) => a._t - b._t);

    for (const s of candidates) {
      const totalSeats = Number(s.total_seats || 90);
      const occupied = getOccupiedSeatCountForSession(s.id);
      const free = Math.max(0, totalSeats - occupied);
      if (free > 0) {
        location.href = `booking.html?session_id=${Number(s.id)}`;
        return;
      }
    }

    alert(t('movies.quick_book_sold_out'));
  } catch (e) {
    console.error('Quick Book error:', e);
    alert('Error');
  }
}

function ensureMoviePosters() {
  try {
    const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
    let changed = false;
    movies.forEach((m, idx) => {


      if (!m.poster_url) {
        m.poster_url = getDefaultPosterForIndex(idx, m.id);
        changed = true;
      }
    });
    if (changed) localStorage.setItem(LS_KEYS.MOVIES, JSON.stringify(movies));
    return movies;
  } catch (e) {
    return [];
  }
}

function escapeHtml(str) {
  return String(str).replace(
    /[&<>'"]/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c])
  );
}

async function initSessionsPage() {
  ensureDemoData();
  await ensureMoviesAndSessionsReady();
  const params = new URLSearchParams(location.search);
  const movieId = parseInt(params.get('movie_id') || '0', 10);
  const movies = ensureMoviePosters();
  const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
  const movieRaw = movies.find(m => Number(m.id) === Number(movieId)) || movies[0];
  const movie = localizeMovie(movieRaw);
  const movieInfo = document.getElementById('movie-info');
  if (!movieInfo) return;
  const poster = movie.poster_url
    ? `<img src="${movie.poster_url}" alt="${escapeHtml(movie.title)}" class="movie-hero-poster"/>`
    : '';
  movieInfo.innerHTML = `
    <div class="movie-hero">
      ${poster}
      <div>
        <h1>${escapeHtml(movie.title)}</h1>
        <p class="muted">${escapeHtml(movie.category || '')} • ${movie.duration_minutes} хв • ${escapeHtml(
    movie.rating || ''
  )}</p>
        <p>${escapeHtml(movie.description)}</p>
      </div>
    </div>
  `;
  const backBtn = document.getElementById('back-to-movies');
  backBtn && backBtn.addEventListener('click', () => (location.href = 'movies.html'));
  const list = document.getElementById('sessions-list');
  list.innerHTML = '';
  const movieSessions = sessions.filter(s => Number(s.movie_id) === Number(movie.id));
  for (let s of movieSessions) {
    const card = document.createElement('div');
    card.className = 'session-card';
    card.innerHTML = `<div><strong>${escapeHtml(s.hall)}</strong> — <span class="muted">${new Date(
      s.start_time
    ).toLocaleString()}</span></div><div><button class="btn select-session" data-session-id="${s.id
      }">${escapeHtml(t('booking.seat_map'))}</button></div>`;
    list.appendChild(card);
  }
  document.querySelectorAll('.select-session').forEach(btn =>
    btn.addEventListener('click', e => {
      const sid = parseInt(e.target.getAttribute('data-session-id'), 10);
      startSeatSelection(sid);
    })
  );
}

let seatSelectionState = { sessionId: null, selectedSeats: [], pricePerSeat: 12.5 };

async function startSeatSelection(sessionId) {
  ensureDemoData();
  await ensureMoviesAndSessionsReady();
  seatSelectionState.sessionId = sessionId;
  seatSelectionState.selectedSeats = [];
  const seatSection = document.getElementById('seat-selection-section') || document.getElementById('seat-selection');
  const seatMap = document.getElementById('seat-map');
  const selectedSeatsLabel = document.getElementById('selected-seats');
  const selectedTotal = document.getElementById('selected-total');
  const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
  const sid = Number(sessionId);
  const session = sessions.find(s => Number(s.id) === sid);

  seatSelectionState.pricePerSeat = session && session.base_price ? Number(session.base_price) : 12.5;
  const movies = ensureMoviePosters();
  const movie = session ? localizeMovie(movies.find(m => m.id === session.movie_id)) : null;
  const seatInfo = document.getElementById('seat-selection-info');
  if (seatInfo && movie && session) {
    seatInfo.innerHTML = `
      <div class="seat-info">
        <img src="${movie.poster_url || getDefaultPosterForIndex(0)}" alt="${escapeHtml(
      movie.title
    )}" class="movie-hero-poster" />
        <div>
          <h3 style="margin:0 0 6px 0;">${escapeHtml(movie.title)}</h3>
          <div class="muted">${escapeHtml(session.hall)} • ${new Date(session.start_time).toLocaleString()}</div>
          <div class="muted">${escapeHtml(movie.category || '')} • ${movie.duration_minutes} хв • ${escapeHtml(
      movie.rating || ''
    )}</div>
        </div>
      </div>
    `;
  }
  if (!session) {

    const msgEl = document.getElementById('booking-movie-title');
    if (msgEl) msgEl.textContent = 'Session not found';
    alert('Session not found');
    return;
  }
  const total = session.total_seats;
  const cols = session.seats_per_row;
  const rows = Math.ceil(total / cols);
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const occupied = [];
  const mine = [];
  const user = getCurrentUser();
  for (let b of bookings.filter(bb => Number(bb.session_id) === sid)) {
    if (!b.seats) continue;
    const seatsArr = b.seats.split(',');
    occupied.push(...seatsArr);
    if (user && b.user_id === user.id) mine.push(...seatsArr);
  }
  seatMap.innerHTML = '';
  seatMap.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  selectedSeatsLabel && (selectedSeatsLabel.textContent = 'none');
  selectedTotal && (selectedTotal.textContent = '0.00');
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const seatIndex = r * cols + c;
      if (seatIndex >= total) continue;
      const seatLabel = `${letters[r] || 'R'}${c + 1}`;
      const seatEl = document.createElement('div');
      seatEl.className = 'seat';
      seatEl.setAttribute('data-seat', seatLabel);
      seatEl.textContent = seatLabel;
      if (occupied.includes(seatLabel)) {
        seatEl.classList.add('occupied');
        if (mine.includes(seatLabel)) seatEl.classList.add('mine');
      } else {
        seatEl.addEventListener('click', () => {
          toggleSeatSelection(seatEl);
          selectedSeatsLabel.textContent = seatSelectionState.selectedSeats.length
            ? seatSelectionState.selectedSeats.join(', ')
            : 'none';
          selectedTotal.textContent = (
            seatSelectionState.selectedSeats.length * seatSelectionState.pricePerSeat
          ).toFixed(2);
        });
      }
      seatMap.appendChild(seatEl);
    }
  }
  seatSection.classList.remove('hidden');
  document.getElementById('confirm-booking').onclick = confirmBooking;
}

function toggleSeatSelection(el) {
  const seat = el.getAttribute('data-seat');
  if (el.classList.contains('occupied')) return;
  if (el.classList.contains('selected')) {
    el.classList.remove('selected');
    seatSelectionState.selectedSeats = seatSelectionState.selectedSeats.filter(s => s !== seat);
  } else {
    el.classList.add('selected');
    seatSelectionState.selectedSeats.push(seat);
  }
}

function confirmBooking() {
  const user = getCurrentUser();
  if (!user) {
    alert('Please login to confirm booking.');
    return;
  }
  if (!seatSelectionState.sessionId || seatSelectionState.selectedSeats.length === 0) {
    alert('No seats selected.');
    return;
  }
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const newBooking = {
    id: generateId(),
    user_id: user.id,
    session_id: seatSelectionState.sessionId,
    seats: seatSelectionState.selectedSeats.join(','),
    created_at: new Date().toISOString(),
    price_total: seatSelectionState.selectedSeats.length * seatSelectionState.pricePerSeat,
    canceled: false,
    paid: false,
  };
  bookings.push(newBooking);
  localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
  alert(t('booking.confirmed') + newBooking.seats);
  const seatSectionEl = document.getElementById('seat-selection-section') || document.getElementById('seat-selection');
  if (seatSectionEl) seatSectionEl.classList.add('hidden');
  seatSelectionState.sessionId = null;
  location.href = 'profile.html';
}

function renderProfilePage() {
  ensureDemoData();
  const user = getCurrentUser();
  const profileInfo = document.getElementById('profile-info');
  const bookingsList = document.getElementById('bookings-list');
  const adminSection = document.getElementById('admin-section');
  if (!user) {
    profileInfo.innerHTML = `<p>Please <a href="index.html">login</a> to view your profile.</p>`;
    bookingsList && (bookingsList.innerHTML = '');
    adminSection && adminSection.classList.add('hidden');
    return;
  }
  profileInfo.innerHTML = `<p><strong>${escapeHtml(user.name)}</strong><br><span class="muted">${escapeHtml(
    user.email
  )}</span></p>`;
  const allBookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
  const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
  const myBookings = allBookings.filter(b => b.user_id === user.id);
  bookingsList.innerHTML = '';
  if (myBookings.length === 0) {
    bookingsList.innerHTML = '<p>No bookings yet.</p>';
  } else {
    for (let b of myBookings) {
      const s = sessions.find(sess => sess.id === b.session_id);
      const m = localizeMovie(movies.find(mm => mm.id === (s ? s.movie_id : null)));
      const el = document.createElement('div');
      el.className = 'booking';
      let statusHtml = '';
      if (b.canceled) {
        statusHtml = '<span class="status unpaid">Скасовано</span>';
      } else if (b.paid) {
        statusHtml = '<span class="status paid">Оплачено</span>';
      } else {
        statusHtml = '<span class="status unpaid">Не оплачено</span>';
      }
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <strong>${escapeHtml(m ? m.title : 'Unknown')}</strong>
            <div class="muted">${s ? new Date(s.start_time).toLocaleString() + ' — ' + escapeHtml(s.hall) : 'Session removed'
        }</div>
            <div>Seats: ${escapeHtml(b.seats)} — Total: $${b.price_total.toFixed(2)}</div>
            <div class="muted">Booked at: ${new Date(b.created_at).toLocaleString()}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
            ${statusHtml}
            ${!b.paid && !b.canceled ? `<button class="btn pay-one" data-id="${b.id}">Оплатити</button>` : ''}
            ${!b.canceled
          ? `<button class="btn cancel-one" style="background:transparent;border:1px solid rgb(255,255,255); color: white;" data-id="${b.id}">Скасувати</button>`
          : `<button class="btn delete-one" style="background:transparent;border:1px solid rgb(255,255,255); color: white;" data-id="${b.id}">Видалити</button>`
        }
          </div>
        </div>
      `;
      bookingsList.appendChild(el);
    }

    const validBookings = myBookings.filter(b => !b.canceled);
    const total = validBookings.reduce((s, b) => s + (b.price_total || 0), 0);
    const revenue = validBookings.reduce((s, b) => s + (b.paid && !b.canceled ? b.price_total || 0 : 0), 0);
    const remaining = validBookings.reduce((s, b) => s + (b.paid || b.canceled ? 0 : b.price_total || 0), 0);
    const summaryEl = document.createElement('div');
    summaryEl.style.marginTop = '12px';
    summaryEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><div><strong>Загальна сума бронювань:</strong> $${total.toFixed(
      2
    )}</div><div></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><div><strong>Залишилось до оплати:</strong> $${remaining.toFixed(
      2
    )}</div><div><button class="btn primary" id="pay-all">Оплатити все</button></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><div><strong>Загальний дохід:</strong> $${revenue.toFixed(
      2
    )}</div><div></div></div>
      </div>
    `;
    bookingsList.appendChild(summaryEl);

    document.querySelectorAll('.pay-one').forEach(btn =>
      btn.addEventListener('click', e => {
        const id = parseInt(e.target.getAttribute('data-id'), 10);
        payBooking(id);
      })
    );

    document.querySelectorAll('[data-id]').forEach(el => {
      if (el.classList.contains('cancel-one')) {
        el.addEventListener('click', e => {
          const id = parseInt(e.target.getAttribute('data-id'), 10);
          cancelBooking(id);
        });
      }
      if (el.classList.contains('delete-one')) {
        el.addEventListener('click', e => {
          const id = parseInt(e.target.getAttribute('data-id'), 10);
          deleteBooking(id);
        });
      }
    });
    const payAllBtn = document.getElementById('pay-all');
    if (payAllBtn) payAllBtn.addEventListener('click', () => payAllBookings(user.id));
  }
  if (user.role === 'admin') {
    adminSection && adminSection.classList.remove('hidden');
    setupAdminForms();

    const goAdminBtn = document.getElementById('go-admin-btn');
    if (goAdminBtn) {
      goAdminBtn.classList.remove('hidden');
      if (goAdminBtn.dataset.bound !== '1') {
        goAdminBtn.dataset.bound = '1';
        goAdminBtn.addEventListener('click', () => {
          const el = document.getElementById('admin-section');
          el && el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    syncMoviesFromDatabase().then(() => {
      try {
        populateAdminMovieFormLists();
      } catch (e) { }
    });

    syncSessionsFromDatabase().then(() => {
      try {
        populateAdminSessionHallList();
      } catch (e) { }
    });
  } else {
    adminSection && adminSection.classList.add('hidden');
    const goAdminBtn = document.getElementById('go-admin-btn');
    goAdminBtn && goAdminBtn.classList.add('hidden');
  }
}

function populateAdminMovieFormLists() {
  const genreSel = document.getElementById('admin-movie-genre');
  if (!genreSel) return;
  const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
  const genresFromMovies = Array.from(new Set((movies || []).map(m => (m.category || '').trim()).filter(Boolean))).sort(
    (a, b) => a.localeCompare(b)
  );
  const fallback = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'Sci-Fi', 'Thriller'];
  const genres = genresFromMovies.length ? genresFromMovies : fallback;
  const prev = genreSel.value;
  genreSel.innerHTML = genres.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
  if (prev && genres.includes(prev)) genreSel.value = prev;
}

function payBooking(bookingId) {
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return alert('Booking not found');
  if (bookings[idx].canceled) return alert('Cannot pay a cancelled booking');
  if (bookings[idx].paid) return alert('Already paid');
  bookings[idx].paid = true;
  bookings[idx].paid_at = new Date().toISOString();
  localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
  alert('Оплачено');
  try {
    renderProfilePage();
  } catch (e) { }
}

function payAllBookings(userId) {
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  let changed = false;
  for (let b of bookings) {
    if (b.user_id === userId && !b.paid && !b.canceled) {
      b.paid = true;
      b.paid_at = new Date().toISOString();
      changed = true;
    }
  }
  if (!changed) return alert('Немає неоплачених бронювань');
  localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
  alert('Успішно оплачено');
  try {
    renderProfilePage();
  } catch (e) { }
}

function cancelBooking(bookingId) {
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return alert('Booking not found');
  if (bookings[idx].canceled) return alert('Already cancelled');
  bookings[idx].canceled = true;
  bookings[idx].canceled_at = new Date().toISOString();
  localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
  alert('Бронювання скасовано');
  try {
    renderProfilePage();
  } catch (e) { }
}

function deleteBooking(bookingId) {
  const user = getCurrentUser();
  if (!user) return alert('Спершу увійдіть у систему');
  const bookings = JSON.parse(localStorage.getItem(LS_KEYS.BOOKINGS) || '[]');
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return alert('Бронювання не знайдено');
  const booking = bookings[idx];

  if (booking.user_id !== user.id && user.role !== 'admin') return alert('Немає прав на видалення');
  bookings.splice(idx, 1);
  localStorage.setItem(LS_KEYS.BOOKINGS, JSON.stringify(bookings));
  alert('Бронювання видалено');
  try {
    renderProfilePage();
  } catch (e) { }
}

function populateAdminSessionHallList() {
  const hallSel = document.getElementById('admin-session-hall');
  if (!hallSel) return;
  const sessions = JSON.parse(localStorage.getItem(LS_KEYS.SESSIONS) || '[]');
  const hallsFromSessions = Array.from(
    new Set((sessions || []).map(s => String(s.hall || '').trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));
  const fallback = ['Hall A', 'Hall B', 'Hall C', 'VIP Hall', 'Family Hall'];
  const halls = hallsFromSessions.length ? hallsFromSessions : fallback;
  const prev = hallSel.value;
  hallSel.innerHTML = halls.map(h => `<option value="${escapeHtml(h)}">${escapeHtml(h)}</option>`).join('');
  if (prev && halls.includes(prev)) hallSel.value = prev;
}

function setupAdminForms() {
  const addMovieForm = document.getElementById('admin-add-movie');
  const addSessionForm = document.getElementById('admin-add-session');
  if (addMovieForm && addMovieForm.dataset.bound !== '1') {
    addMovieForm.dataset.bound = '1';
    addMovieForm.addEventListener('submit', async e => {
      e.preventDefault();
      const title = document.getElementById('admin-movie-title')?.value?.trim?.() || '';
      const titleUk = document.getElementById('admin-movie-title-uk')?.value?.trim?.() || '';
      const desc = document.getElementById('admin-movie-desc')?.value?.trim?.() || '';
      const descUk = document.getElementById('admin-movie-desc-uk')?.value?.trim?.() || '';
      const duration = parseInt(document.getElementById('admin-movie-duration')?.value || '0', 10);
      const genre = document.getElementById('admin-movie-genre')?.value?.trim?.() || '';
      const ageRating = document.getElementById('admin-movie-age-rating')?.value?.trim?.() || '';
      const posterInput = document.getElementById('admin-movie-poster');
      const posterFile = posterInput && posterInput.files ? posterInput.files[0] : null;

      if (!title || !duration || duration <= 0 || !genre || !ageRating || !posterFile) {
        alert('Заповніть всі поля та оберіть JPG постер');
        return;
      }
      if (posterFile && posterFile.type && posterFile.type !== 'image/jpeg') {
        alert('Постер має бути JPG (image/jpeg)');
        return;
      }

      try {
        const fd = new FormData();
        fd.append('title', title);
        fd.append('title_uk', titleUk);
        fd.append('description', desc);
        fd.append('description_uk', descUk);
        fd.append('duration_min', String(duration));
        fd.append('age_rating', ageRating);
        fd.append('genre', genre);
        fd.append('poster', posterFile);

        const res = await fetch('../api/add_movie.php', { method: 'POST', body: fd });
        const result = await res.json().catch(() => ({}));
        if (!res.ok || result?.error) throw new Error(result?.error || 'Не вдалося додати фільм');

        await syncMoviesFromDatabase();
        try { renderMoviesList(); } catch (e) { }

        alert(`Фільм додано. Постер: ${result.poster_url || ''}`);
        addMovieForm.reset();
        populateAdminMovieFormLists();
      } catch (err) {
        alert('Помилка: ' + (err?.message || err));
      }
    });
  }
  if (addSessionForm && addSessionForm.dataset.bound !== '1') {
    addSessionForm.dataset.bound = '1';
    addSessionForm.addEventListener('submit', async e => {
      e.preventDefault();
      const movieId = parseInt(document.getElementById('admin-session-movie')?.value || '0', 10);
      const hallName = document.getElementById('admin-session-hall')?.value?.trim?.() || '';
      const start = document.getElementById('admin-session-start')?.value || '';
      const basePrice = parseFloat(document.getElementById('admin-session-price')?.value || '0');

      if (!movieId || !hallName || !start || !Number.isFinite(basePrice) || basePrice <= 0) {
        alert('Заповніть Movie ID, Hall, Start Time та Base price');
        return;
      }

      const movies = JSON.parse(localStorage.getItem(LS_KEYS.MOVIES) || '[]');
      if (!Array.isArray(movies) || !movies.some(m => Number(m.id) === Number(movieId))) {
        alert('Фільм з таким Movie ID не знайдено');
        return;
      }

      const startTs = new Date(start).getTime();
      if (!Number.isFinite(startTs) || startTs < Date.now()) {
        alert('Дата/час початку не можуть бути в минулому');
        return;
      }

      try {
        const res = await fetch('../api/add_session.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ movie_id: movieId, hall_name: hallName, start_time: start, base_price: basePrice }),
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok || result?.error) throw new Error(result?.error || 'Не вдалося додати сесію');

        await syncSessionsFromDatabase();
        try { renderMoviesList(); } catch (e) { }

        alert(`Сесію додано (ID: ${result.id})`);
        addSessionForm.reset();
      } catch (err) {
        alert('Помилка: ' + (err?.message || err));
      }
    });
  }
}

ensureDemoData();

document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
});

function regenerateDemoBookings() {
  localStorage.removeItem(LS_KEYS.BOOKINGS);
  ensureDemoData();
  alert('Бронювання регенеровано! Перезавантажте сторінку.');
}




async function syncUsersToDatabase() {
  const users = JSON.parse(localStorage.getItem(LS_KEYS.USERS) || '[]');

  if (users.length === 0) {
    console.log('No users found in localStorage.');
    return;
  }

  try {
    const response = await fetch('../api/sync_users.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ users: users }),
    });

    const result = await response.json();
    console.log(result.message);
    alert(result.message);
  } catch (error) {
    console.error('Error syncing users:', error);
    alert('Error syncing users: ' + error.message);
  }
}

