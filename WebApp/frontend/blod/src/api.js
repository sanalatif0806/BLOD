// Trailing slashes are stripped so `${base_url}/blod/...` never becomes `//blod/...`
const stripSlash = (u) => (u || '').replace(/\/+$/, '');

export const base_url = stripSlash(process.env.REACT_APP_API_URL || '/blod-api');
export const kghb_url = 'https://kgheartbeat.di.unisa.it/kgheartbeat-api';
export const dahboard_backend_url = stripSlash(process.env.REACT_APP_DASHBOARD_BACKEND || '/blod-dashboard/api');
